export const siteOrigin='https://robrunwiki.pages.dev';

export function wikiPath(lang,route=''){
 return lang==='en'&&!route?'/':'/'+lang+'/'+(route?route+'/':'');
}

// Le viste storiche sulla radice conservano gli URL relativi già in uso.
export function assetURL(path){
 return (!globalThis.location||location.pathname==='/')?path:'/'+path;
}
