function buscarSEONativo(consulta) {
  const palabras = consulta.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\W+/).filter(w => w.length > 2);
  if (!palabras.length) return "";
  const wa = "https://wa." + "me/593996348376?text=";
  const resultados = INDICE_SEO_PASTAZA.map(item => {
    let puntos = 0;
    palabras.forEach(p => { if (item.keys.some(k => k.includes(p) || p.includes(k))) puntos += (p.length > 4 ? 2 : 1); });
    return { ...item, puntos };
  }).filter(x => x.puntos > 0).sort((a, b) => b.puntos - a.puntos);
  if (!resultados.length) return `<div class="card-no">🔍 <b>Consulta:</b> "${consulta}"<br><small style="color:#94a3b8">Requiere Llave SHA-256 privada:</small><br><a href="${wa}${encodeURIComponent('Hola, busco llave sobre: ' + consulta)}" style="display:inline-block;margin-top:8px;background:#00ff88;color:#000;padding:7px 14px;border-radius:8px;text-decoration:none;font-weight:bold">Consultar por WhatsApp</a></div>`;
  return resultados.map((r, idx) => `<div style="background:#131b2e;border:1px solid ${idx===0?'#00ff88':'#2d3748'};border-radius:12px;padding:12px;margin-bottom:8px;text-align:left"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><span style="color:#00ff88;font-weight:bold;font-size:14px">${idx===0?'★ ':''}${r.titulo}</span><span style="background:#1e293b;color:#38bdf8;padding:2px 8px;border-radius:10px;font-size:11px">${r.puntos} pts</span></div><p style="margin:0 0 8px;font-size:13px;color:#e2e8f0">${r.resumen}</p><div style="font-size:12px;color:#94a3b8;background:#0b0f17;padding:8px;border-radius:8px;margin-bottom:8px">🧭 ${r.consejo}</div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><small style="color:#fbbf24">🔒 ${r.producto}</small><a href="${wa}${encodeURIComponent('Hola, deseo llave para: ' + r.producto)}" style="background:#00ff88;color:#000;padding:6px 12px;border-radius:8px;text-decoration:none;font-weight:bold;font-size:12px;white-space:nowrap">Adquirir Llave</a></div></div>`).join("");
}
