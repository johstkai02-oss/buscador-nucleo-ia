const MOTOR_UTF8 = {
  marcadores: { bom: "\uFEFF", xml: '<?xml version="1.0" encoding="UTF-8"?>', meta: "UTF-8" },
  reparar(txt) {
    if (!txt) return "";
    let limpio = txt.normalize("NFC");
    const mapa = {"Ã¡":"á","Ã©":"é","Ã­":"í","Ã³":"ó","Ãº":"ú","Ã±":"ñ","Ã‘":"Ñ","Ã¼":"ü","Â¡":"¡","Â¿":"¿"};
    for (const [mal, bien] of Object.entries(mapa)) limpio = limpio.split(mal).join(bien);
    return limpio;
  },
  exportarTexto(nombre, contenido) {
    const seguro = this.marcadores.bom + this.reparar(contenido);
    const blob = new Blob([seguro], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nombre;
    a.click();
  },
  async vigilarIntegridad() {
    const objetivo = document.querySelector(".acta") || document.body;
    const h1 = await this.hash(objetivo.innerText);
    const obs = new MutationObserver(async () => {
      const h2 = await this.hash(objetivo.innerText);
      if (h1 !== h2 && !objetivo.dataset.autorizado) console.warn("🛡️ Alteración detectada en nodo DOM.");
    });
    obs.observe(objetivo, { childList: true, subtree: true, characterData: true });
  },
  async hash(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(this.reparar(str)));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
  }
};
window.addEventListener("DOMContentLoaded", () => MOTOR_UTF8.vigilarIntegridad());
