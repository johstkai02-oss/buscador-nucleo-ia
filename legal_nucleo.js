const LEGALES = {
  aviso: { t: "Aviso Legal", c: "Plataforma tecnológica operada desde Puyo, Pastaza, Ecuador. Las 159 herramientas se proveen 'tal cual' para fines educativos, técnicos y productivos bajo la legislación de la República del Ecuador." },
  terminos: { t: "Términos y Condiciones", c: "El usuario es responsable del uso lícito de las aplicaciones de Agro, Fintech, IA y Radio. Queda prohibida la ingeniería inversa no autorizada o el uso con fines ilícitos." },
  cookies: { t: "Política de Cookies y Datos (LOPDP)", c: "Este sitio utiliza almacenamiento local (localStorage y Service Worker) para funcionamiento offline y rotación de anuncios, además de cookies de terceros (Google AdSense) conforme a la Ley Orgánica de Protección de Datos Personales de Ecuador." },
  pi: { t: "Propiedad Intelectual (COESC+i)", c: "© 2026 Núcleo IA Tech - Pastaza, Ecuador. Todos los códigos fuente, arquitecturas, interfaces y marcas están protegidos por el Código Orgánico de la Economía Social de los Conocimientos (Código Ingenios) y tratados internacionales de derechos de autor." },
  geo: { t: "Geopolítica y Soberanía Digital", c: "Infraestructura descentralizada diseñada para resiliencia rural y amazónica. El procesamiento local (Edge/Offline) prioriza la autonomía tecnológica y la soberanía de datos en la región amazónica ecuatoriana." },
  arcotel: { t: "Aviso Técnico ARCOTEL (Radio/RF)", c: "Las herramientas de cálculo de antenas, monitoreo VHF/UHF, ADS-B y LoRa son únicamente simuladores y receptores pasivos. Cualquier transmisión radioeléctrica requiere título habilitante vigente emitido por ARCOTEL Ecuador." }
};
document.addEventListener("DOMContentLoaded", () => {
  const f = document.createElement("footer");
  f.style.cssText = "max-width:600px;margin:20px auto 40px;padding:16px 12px;border-top:1px solid #1f2937;text-align:center;font-size:12px;color:#94a3b8;line-height:1.8";
  f.innerHTML = `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-bottom:10px">
    <a href="#" onclick="verLegal('aviso');return false" style="color:#00ff88;text-decoration:none">Aviso Legal</a> •
    <a href="#" onclick="verLegal('terminos');return false" style="color:#00ff88;text-decoration:none">Términos</a> •
    <a href="#" onclick="verLegal('cookies');return false" style="color:#00ff88;text-decoration:none">Cookies y Privacidad</a> •
    <a href="#" onclick="verLegal('pi');return false" style="color:#00ff88;text-decoration:none">Propiedad Intelectual</a> •
    <a href="#" onclick="verLegal('geo');return false" style="color:#00ff88;text-decoration:none">Geopolítica</a> •
    <a href="#" onclick="verLegal('arcotel');return false" style="color:#00ff88;text-decoration:none">Normativa ARCOTEL</a>
  </div>
  <div>© 2026 <b>NÚCLEO IA TECH</b> • Puyo, Pastaza, Ecuador.<br><small>Protegido bajo Código Ingenios (COESC+i) • Todos los derechos reservados.</small></div>
  <div id="modal-legal" onclick="if(event.target===this)this.style.display='none'" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:999;align-items:center;justify-content:center;padding:16px">
    <div style="background:#161e2e;border:1px solid #00ff88;border-radius:12px;max-width:500px;width:100%;padding:20px;text-align:left;color:#fff">
      <h3 id="ml-t" style="margin:0 0 10px;color:#00ff88;font-size:18px"></h3>
      <p id="ml-c" style="margin:0 0 16px;font-size:14px;color:#cbd5e1;line-height:1.5"></p>
      <button onclick="document.getElementById('modal-legal').style.display='none'" style="width:100%;padding:10px;background:#00ff88;color:#000;border:none;border-radius:8px;font-weight:bold">Entendido</button>
    </div>
  </div>`;
  document.body.appendChild(f);
});
function verLegal(k){
  document.getElementById("ml-t").textContent = LEGALES[k].t;
  document.getElementById("ml-c").textContent = LEGALES[k].c;
  document.getElementById("modal-legal").style.display = "flex";
}
