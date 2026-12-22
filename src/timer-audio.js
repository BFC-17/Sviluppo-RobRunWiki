import {state,form,save,esc,option,notify} from './ui.js';
import {t} from './i18n.js';

const tones={
  bell:[[660,0,.35],[988,.16,.55]],
  double:[[880,0,.12],[880,.21,.12]],
  soft:[[440,0,.6]],
  chime:[[523,0,.7],[659,.28,.8],[784,.56,.9],[1047,.84,1.3]],
  pulse:[[740,0,.22],[740,.32,.22],[988,.64,.36],[740,1.45,.22],[740,1.77,.22],[988,2.09,.45]],
  melody:[[392,0,.65],[494,.4,.65],[587,.8,.65],[784,1.2,.9],[587,1.75,.8],[784,2.3,1.2]]
};
function preferences(){
  const {sound,tone,volume}=form('timers');
  return {
    enabled:sound===true,
    tone:Object.hasOwn(tones,tone)?tone:'bell',
    volume:Number.isInteger(volume)&&volume>=1&&volume<=100?volume:45
  };
}
export function alertControls(){
  const {enabled,tone,volume}=preferences();
  const options=Object.keys(tones).map(id=>option(id,t('audio.'+id),tone)).join('');
  return `<section class="panel timer-audio">
    <label><input type="checkbox" data-alert="sound" ${enabled?'checked':''} aria-controls="sound-options">${esc(t('audio.enable'))}</label>
    <small>${esc(t('audio.hint'))}</small>
    <div class="fields" id="sound-options" ${enabled?'':'hidden'}>
      <label>${esc(t('audio.tone'))}<select data-alert="tone">${options}</select></label>
      <label>${esc(t('audio.volume'))}<span class="volume-control"><input type="range" min="1" max="100" value="${volume}" data-alert="volume"><output>${volume}%</output></span></label>
      <button type="button" data-preview-alert>▶ ${esc(t('audio.preview'))}</button>
    </div>
    <small role="status" data-audio-status hidden></small>
  </section>`;
}
let context,release,owner=false;
const scheduled=new Map();
function schedule(at,{tone,volume}){
  const nodes=[];
  for(const [hz,offset,length] of tones[tone]){
    const wave=context.createOscillator(),gain=context.createGain();
    const start=at+offset;
    wave.frequency.value=hz;
    gain.gain.setValueAtTime(0,start);
    gain.gain.linearRampToValueAtTime(.22*volume/100,start+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,start+length);
    wave.connect(gain).connect(context.destination);
    wave.start(start);
    wave.stop(start+length+.01);
    nodes.push(wave);
  }
  return ()=>nodes.forEach(node=>node.stop());
}
export function enableAudio(){
  if(!preferences().enabled||context?.state==='running')return;
  try{
    if(!context){
      context=new AudioContext();
      context.onstatechange=syncAlerts;
    }
    context.resume().then(syncAlerts,()=>notify('audio.blocked'));
  }catch{notify('audio.blocked')}
}
let stopPreview;
export function previewAlert(){
  enableAudio();
  if(!context)return;
  stopPreview?.();
  stopPreview=schedule(context.currentTime+.02,preferences());
}
export function changeAlert(input){
  const key=input.dataset.alert;
  const settings=state.forms.timers??={};
  settings[key]=key==='sound'?input.checked:key==='volume'?input.valueAsNumber:input.value;
  save();
  document.querySelector('#sound-options').hidden=!preferences().enabled;
  stopPreview?.();
  enableAudio();
  syncAlerts();
}

// L'orologio audio continua a programmare le scadenze anche quando il browser
// rallenta gli intervalli JS di una scheda in secondo piano.
function reconcile(){
  const now=Date.now(),prefs=preferences();
  const ends=new Set(state.timers.map(timer=>timer.end).filter(end=>end>now));
  const signature=prefs.tone+':'+prefs.volume;
  for(const [end,entry] of scheduled){
    if(end<=now){scheduled.delete(end);continue}
    if(!owner||!ends.has(end)||signature!==entry.signature){
      entry.stop();
      scheduled.delete(end);
    }
  }
  if(!owner)return;
  for(const end of ends){
    if(scheduled.has(end))continue;
    const at=context.currentTime+(end-now)/1000;
    scheduled.set(end,{signature,stop:schedule(at,prefs)});
  }
}
export function syncAlerts(){
  const enabled=preferences().enabled;
  const ready=context?.state==='running';
  const status=document.querySelector('[data-audio-status]');
  if(status){
    status.hidden=!enabled||ready;
    if(!status.hidden)status.textContent=t('audio.blocked');
  }
  if(!enabled||!ready||!state.timers.some(timer=>timer.end>Date.now())){
    release?.();
    owner=false;
    reconcile();
    return;
  }
  // Una sola scheda programma i suoni. Alla chiusura subentra la successiva.
  if(!navigator.locks){owner=true;reconcile();return}
  if(release){if(owner)reconcile();return}
  const controller=new AbortController();
  release=()=>{controller.abort();release=null};
  navigator.locks.request('rob-run-atlante.timer-audio',{signal:controller.signal},()=>{
    owner=true;
    reconcile();
    return new Promise(resolve=>{release=()=>{release=null;resolve()}});
  }).catch(error=>{if(error.name!=='AbortError'){release=null;notify('audio.blocked')}});
}
window.addEventListener('pagehide',()=>{
  release?.();
  owner=false;
  reconcile();
});
