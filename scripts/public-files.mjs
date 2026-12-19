export const headers={
 'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' blob:; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
 'X-Frame-Options':'DENY',
 'X-Content-Type-Options':'nosniff',
 'Referrer-Policy':'no-referrer',
 'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
 'Cross-Origin-Resource-Policy':'same-origin',
 'Cross-Origin-Opener-Policy':'same-origin',
 'Cache-Control':'no-cache'
};
export function publicFile(name){
 if(name==='index.html')return true;
 if(name.toLowerCase()==='assets/shipments/shipment_tree.png')return false;
 return /^(?:src\/[\w-]+\.js|src\/locales\/(?:it|en|ru)\.yaml|data\/[\w-]+\.json|assets\/(?:[\w-]+\/)*[\w.-]+\.(?:png|webp|jpg|svg|css))$/.test(name);
}
