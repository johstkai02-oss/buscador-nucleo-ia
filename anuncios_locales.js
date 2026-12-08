const ANUNCIOS_PUYO = [
  { id: "ad1", negocio: "AgroPay & Kiosco Pastaza", oferta: "Cobra y vende sin internet en tu finca o local", wa: "https://wa.me" },
  { id: "ad2", negocio: "Vivero Amazónico Puyo", oferta: "Plantas nativas, cacao fino y asesoría técnica", wa: "https://wa.me" },
  { id: "ad3", negocio: "Espacio Disponible - Tu Negocio Aquí", oferta: "Anúnciate en Puyo por $20/mes ante miles de usuarios", wa: "https://wa.me" }
];
localStorage.setItem("cache_anuncios_local", JSON.stringify(ANUNCIOS_PUYO));
let idxAd = parseInt(localStorage.getItem("idx_ad") || "0");
function rotarAnuncio() {
  const lista = JSON.parse(localStorage.getItem("cache_anuncios_local") || "[]");
  if (!lista.length) return;
  const ad = lista[idxAd % lista.length];
  idxAd++; localStorage.setItem("idx_ad", idxAd);
  const caja = document.getElementById("banner-local");
  if (caja) caja.innerHTML = `<small style="color:#00ff88">PATROCINADOR LOCAL • PUYO</small><br><b>${ad.negocio}</b><br><span style="font-size:13px;color:#ccc">${ad.oferta}</span><br><a href="${ad.wa}" target="_blank" style="display:inline-block;margin-top:6px;padding:5px 12px;background:#00ff88;color:#000;font-weight:bold;border-radius:6px;text-decoration:none;font-size:12px">Contactar</a>`;
}
window.addEventListener("load", () => { rotarAnuncio(); setInterval(rotarAnuncio, 6000); });
