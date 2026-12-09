const PUB_JWK_2026 = {"crv":"P-256","ext":true,"key_ops":["verify"],"kty":"EC","x":"UJUVGpqQWvBa-SoEqvE4wxf85QODeiyNltAqkCYRO1Q","y":"Se3r_DMVob47Z_nrFMLKSbOYyTECYlqvJP9ml6YkWJo"}; // <-- Aquí pegaremos tu Clave Pública ECDSA
const b64ToBuf = s => Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0));
const bufToB64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');

async function validarLlaveHibrida(token){
  try{
    const partes = (token||'').trim().split('.');
    if(partes.length !== 5) return false;
    const [pal, hrs, expStr, hmacRec, sigRec] = partes;
    const exp = parseInt(expStr);
    if(!exp || Math.floor(Date.now()/1000) > exp){ alert("⏳ Esta llave ya expiró."); return true; }
    const payload = `${pal}.${hrs}.${expStr}`;
    const hKey = await crypto.subtle.importKey("raw",new TextEncoder().encode("NUCLEO_PASTAZA_2026_"+pal),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
    const hmacCalc = bufToB64(await crypto.subtle.sign("HMAC",hKey,new TextEncoder().encode(payload))).slice(0,12);
    if(hmacCalc !== hmacRec){ alert("🛡️ Firma HMAC inválida."); return true; }
    if(PUB_JWK_2026){
      const pub = await crypto.subtle.importKey("jwk",PUB_JWK_2026,{name:"ECDSA",namedCurve:"P-256"},false,["verify"]);
      const ok = await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},pub,b64ToBuf(sigRec),new TextEncoder().encode(payload+"."+hmacRec));
      if(!ok){ alert("🛡️ Firma ECDSA no autorizada."); return true; }
    }
    localStorage.setItem('nucleo_licencia_2026', JSON.stringify({pal, hrs, exp}));
    location.href = 'boveda_navidad.html';
    return true;
  }catch(e){ return false; }
}
window.addEventListener('DOMContentLoaded', async ()=>{
  const banner = document.createElement('div');
  banner.style.cssText = 'background:linear-gradient(90deg,#991b1b,#b45309,#15803d);color:#fff;text-align:center;padding:6px;font-size:.78rem;font-weight:700;border-bottom:1px solid #ffd700';
  banner.textContent = '🎄 EDICIÓN ESPECIAL NAVIDAD & FIN DE AÑO 2026 • BLINDAJE ECDSA + HMAC ✨';
  document.body.prepend(banner);

  const urlKey = new URLSearchParams(location.search).get('llave');
  if(urlKey) await validarLlaveHibrida(urlKey);

  const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Acceder'));
  const inp = document.querySelector('input');
  if(btn && inp){
    btn.addEventListener('click', async (e)=>{
      if((inp.value||'').split('.').length === 5){
        e.stopImmediatePropagation();
        await validarLlaveHibrida(inp.value);
      }
    }, true);
  }
});
