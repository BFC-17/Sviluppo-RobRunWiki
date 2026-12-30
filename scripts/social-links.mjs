const profiles=[
 {name:'TikTok',url:'https://www.tiktok.com/@robrun_wiki',symbol:'<path fill="currentColor" d="M16.6 2h-3.3v13.6a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6.04.9.14V9.5a6.2 6.2 0 1 0 5.3 6.1V8.7a8.6 8.6 0 0 0 5 1.6V7a5 5 0 0 1-5-5Z"/>'},
 {name:'Instagram',url:'https://www.instagram.com/robrunwiki/',symbol:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>'},
 {name:'YouTube',url:'https://www.youtube.com/@robrunwiki',symbol:'<path fill="currentColor" fill-rule="evenodd" d="M21.6 6.4a2.8 2.8 0 0 0-2-2C17.9 4 12 4 12 4s-5.9 0-7.6.4a2.8 2.8 0 0 0-2 2A28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 5.6 2.8 2.8 0 0 0 2 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.8 2.8 0 0 0 2-2A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-5.6ZM10 15.5v-7l6 3.5-6 3.5Z"/>'}
];
const labels={it:'Profili social della wiki',en:'Wiki social profiles',ru:'Профили вики в соцсетях'};

export function socialLinks(lang,{compact=false}={}){
 const links=profiles.map(({name,url,symbol})=>
   '<a class="social-link" href="'+url+'" rel="noreferrer"'+(compact?' aria-label="'+name+'" title="'+name+'"':'')+'>'+
   '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+symbol+'</svg>'+
   (compact?'':'<span>'+name+'</span>')+'</a>').join('');
 return '<nav class="social-links'+(compact?' social-links--compact':'')+'" aria-label="'+labels[lang]+'" translate="no">'+links+'</nav>';
}
