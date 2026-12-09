const HABITOS_PASTAZA = [
  "Activa el modo avión o sin conexión al trabajar en finca o campo para ahorrar batería y evitar distracciones.",
  "Aprende una herramienta local al día: domina el cálculo agrícola, comercio offline o monitoreo ambiental.",
  "Usa bloques de 25 minutos de trabajo profundo antes de revisar mensajes o redes sociales.",
  "Nuestra provincia Pastaza crece cuando usamos la tecnología para producir, educar y cuidar la Amazonía."
];
let seg = 1500, intv = null;
document.addEventListener("DOMContentLoaded", () => {
  const ref = document.querySelector(".cats");
  if (!ref) return;
  const box = document.createElement("div");
  box.style.cssText = "max-width:576px;margin:10px auto;padding:12px;background:#111827;border:1px solid #38bdf855;border-radius:10px;text-align:left";
  const tip = HABITOS_PASTAZA[new Date().getDate() % HABITOS_PASTAZA.length];
  box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
    <small style="color:#38bdf8;font-weight:bold">MODO ENFOQUE • CONSULTOR PASTAZA</small>
    <div><span id="reloj-enf" style="font-family:monospace;font-size:15px;color:#00ff88;margin-right:8px">25:00</span>
    <button onclick="toggleEnfoque()" id="btn-enf" style="background:#38bdf8;color:#000;border:none;padding:4px 10px;border-radius:6px;font-weight:bold;font-size:12px">Iniciar</button></div>
  </div>
  <div style="display:flex;gap:6px;margin-bottom:8px">
    <input id="q-enf" onkeydown="if(event.key==='Enter')consultarEnfoque()" placeholder="Consulta aquí (ej. qué me recomiendas, caminar 1 km)..." style="box-sizing:border-box;width:100%;padding:9px 12px;border-radius:8px;border:1px solid #1f2937;background:#0b0f17;color:#fff;font-size:13px">
    <button onclick="consultarEnfoque()" style="background:#38bdf8;color:#000;border:none;padding:0 14px;border-radius:8px;font-size:17px">🧭</button>
  </div>
  <div id="res-enfoque"></div>
  <div style="font-size:12px;color:#94a3b8;line-height:1.4">💡 <b>Hábito del día:</b> ${tip}</div>`;
  ref.insertAdjacentElement("afterend", box);
});
function consultarEnfoque() {
  const txt = document.getElementById("q-enf").value.trim();
  const out = document.getElementById("res-enfoque");
  if (!txt) { out.innerHTML = ""; return; }
  out.innerHTML = typeof buscarSEONativo === "function" ? buscarSEONativo(txt) : "";
}
function toggleEnfoque() {
  const b = document.getElementById("btn-enf");
  if (intv) { clearInterval(intv); intv = null; b.textContent = "Reanudar"; return; }
  b.textContent = "Pausar";
  intv = setInterval(() => {
    if (seg <= 0) { clearInterval(intv); intv = null; b.textContent = "Listo"; alert("¡Bloque de 25 min completado!"); seg = 1500; return; }
    seg--;
    const m = String(Math.floor(seg / 60)).padStart(2, "0"), s = String(seg % 60).padStart(2, "0");
    document.getElementById("reloj-enf").textContent = `${m}:${s}`;
  }, 1000);
}
