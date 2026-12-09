MATRIZ_OS.abrirVentanaInterna = function(url, titulo) {
  let modal = document.getElementById("matriz-visor-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "matriz-visor-modal";
    modal.style.cssText = "position:fixed;inset:0;background:rgba(4,12,8,.96);z-index:9999;display:flex;flex-direction:column;padding:12px";
    modal.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:#0e2219;border:1px solid #d4af37;border-radius:10px 10px 0 0;color:#ffd700;font-weight:700"><span id="matriz-titulo">🎄 Bóveda Triple Blindaje</span><button onclick="document.getElementById('matriz-visor-modal').remove()" style="background:#e11d48;color:#fff;border:none;border-radius:6px;padding:4px 10px;font-weight:800">✕ Cerrar</button></div><iframe id="matriz-frame" style="flex:1;width:100%;border:1px solid #d4af37;border-top:none;border-radius:0 0 10px 10px;background:#07130e"></iframe>`;
    document.body.appendChild(modal);
  }
  document.getElementById("matriz-titulo").textContent = "🛡️ " + titulo;
  document.getElementById("matriz-frame").src = url;
};

MATRIZ_OS.verificarAccesoAdmin = function() {
  const inp = document.querySelector("input");
  const btn = Array.from(document.querySelectorAll("button")).find(b => b.textContent.includes("Acceder"));
  if (!inp || !btn) return;
  btn.addEventListener("click", e => {
    if ((inp.value || "").trim().toUpperCase() === "MATRIZ2026" || (inp.value || "").trim().toUpperCase() === "MATRIZ.OS" || (inp.value || "").trim().toUpperCase() === "MATRIZ.OS") {
      e.stopImmediatePropagation();
      this.abrirVentanaInterna("boveda_navidad.html?admin=1", "Súper Admin • Matriz OS 2026");
    }
  }, true);
};
window.addEventListener("DOMContentLoaded", () => MATRIZ_OS.iniciar());
