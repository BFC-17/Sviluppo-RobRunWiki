export const scrollBehavior=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';

// Interpola la traslazione in pixel, così durante lo zoom il punto scelto
// si avvicina al centro senza uscire prima dalla visuale.
export function interpolateCamera(from,to,progress){
  if(progress===1)return to;
  const scale=from[2]+(to[2]-from[2])*progress;
  const weight=to[2]*progress/scale;
  return [from[0]+(to[0]-from[0])*weight,from[1]+(to[1]-from[1])*weight,scale];
}

// Ogni vista possiede una sola transizione, interrompibile da un nuovo gesto.
export function cameraMotion(){
  let frame;
  function cancel(){
    if(frame==null)return false;
    cancelAnimationFrame(frame);
    frame=null;
    return true;
  }
  function start(paint){
    cancel();
    if(scrollBehavior()==='instant'){paint(1);return}
    let previous,elapsed=0;
    function step(now){
      // Un fotogramma lento durante il caricamento non deve saltare l'intero tragitto.
      elapsed+=Math.max(0,Math.min(80,now-(previous??now)));
      previous=now;
      const fraction=Math.min(1,elapsed/420);
      paint(fraction*fraction*(3-2*fraction));
      frame=fraction<1?requestAnimationFrame(step):null;
    }
    paint(0);
    frame=requestAnimationFrame(step);
  }
  return {start,cancel,get active(){return frame!=null}};
}
