const INDICE_SEO_PASTAZA = [
  {
    keys: ["camin","sender","ruta","recorrid","ubicacion","salida","llegada","km","gps","rio","puyo","cascada","bosque","selva","turismo","paso"],
    titulo: "Rutas de Caminata, Senderismo y Registro GPS en Pastaza",
    resumen: "Opciones recomendadas hoy en Puyo: 1) Paseo Turístico del Río Puyo (2.5 km planos). 2) Parque Etnobotánico Omaere (1.2 km sendero). 3) Malecón Boayaku (1 km seguro). 4) Cascada Hola Vida (Pomona).",
    consejo: "Para registrar salida, recorrido y llegada sin internet, usa nuestra Suite GPS Offline de Pastaza.",
    producto: "Suite GPS Offline & Registro Territorial Pastaza"
  },
  {
    keys: ["agro","finca","cacao","platano","papa","china","ganado","agricult","cultiv","suelo","lluvia","produccion","cosecha","agropay"],
    titulo: "Gestión Agrícola y Comercio Offline Pastaza",
    resumen: "Optimización para fincas en Puyo, Mera, Santa Clara y Arajuno. Cálculo de rendimiento por hectárea y cobros sin señal celular.",
    consejo: "Registra lotes y pesos sin internet y sincroniza al volver a zona con señal.",
    producto: "Paquete AgroPay & Gestión de Finca Amazónica"
  },
  {
    keys: ["radio","antena","vhf","uhf","lora","frecuencia","alcance","repetidora","telecom","senal","cobertura","mapa"],
    titulo: "Cálculo de Enlaces Radio VHF/UHF y Cobertura",
    resumen: "Análisis de línea de vista y cobertura de repetidoras en relieve amazónico (Mera - Shell - Puyo).",
    consejo: "En selva densa considera atenuación extra en bandas UHF y 915 MHz LoRa.",
    producto: "Suite Ingeniería Radio RF & Mapas"
  },
  {
    keys: ["recomiend","ayuda","hacer","hoy","ia","inteligencia","estudio","aprender","negocio","ventas","inventario","caja","factura","sistema","programa","pastaza"],
    titulo: "Recomendación Productiva • Núcleo IA Pastaza",
    resumen: "Sugerencias para aprovechar el día en Pastaza: 1) Activa el temporizador de 25 min sin distracciones. 2) Registra tu caminata o actividad productiva en campo. 3) Explora nuestras herramientas offline para agro, comercio y radio.",
    consejo: "Escribe temas específicos (ej. 'caminata río Puyo', 'finca cacao', 'antena VHF') para afinar el resultado.",
    producto: "Pack Completo Productividad & IA Pastaza"
  }
];

function buscarSEONativo(consulta) {
  const palabras = consulta.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\W+/).filter(w => w.length > 2);
  if (!palabras.length) return "";
  const wa = "https://wa." + "me/593996348376?text=";
  let resultados = INDICE_SEO_PASTAZA.map(item => {
    let puntos = 0;
    palabras.forEach(p => { if (item.keys.some(k => p.includes(k) || k.includes(p))) puntos += (p.length > 4 ? 2 : 1); });
    return { ...item, puntos };
  }).filter(x => x.puntos > 0).sort((a, b) => b.puntos - a.puntos);
  if (!resultados.length) resultados = [{ ...INDICE_SEO_PASTAZA[3], puntos: 1 }];
  return resultados.map((r, idx) => `<div style="background:#0b0f17;border:1px solid ${idx===0?'#00ff88':'#2d3748'};border-radius:10px;padding:10px;margin-bottom:8px;text-align:left"><div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="color:#00ff88;font-weight:bold;font-size:13px">${idx===0?'★ ':''}${r.titulo}</span><span style="background:#1e293b;color:#38bdf8;padding:2px 6px;border-radius:8px;font-size:10px">${r.puntos} pts</span></div><p style="margin:0 0 6px;font-size:12px;color:#e2e8f0;line-height:1.4">${r.resumen}</p><div style="font-size:11px;color:#94a3b8;margin-bottom:8px">🧭 ${r.consejo}</div><div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><small style="color:#fbbf24;font-size:11px">🔒 ${r.producto}</small><a href="${wa}${encodeURIComponent('Hola, deseo llave para: ' + r.producto)}" style="background:#00ff88;color:#000;padding:5px 10px;border-radius:6px;text-decoration:none;font-weight:bold;font-size:11px;white-space:nowrap">Adquirir Llave</a></div></div>`).join("");
}
