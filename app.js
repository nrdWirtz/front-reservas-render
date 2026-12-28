"use strict";
const status = document.getElementById("status");
const grid = document.getElementById("actividades");
const instance = document.getElementById("instance");
async function refresh(){
  grid.replaceChildren();
  status.className="status";
  status.textContent="Conectando con el servidor…";
  instance.textContent="";
  try {
    const base=window.API_BASE_URL.replace(/\/$/,"");
    const a=await fetch(base+"/api/actividades");
    if(!a.ok) throw new Error("HTTP "+a.status);
    const data=await a.json();
    for(const item of data){
      const card=document.createElement("article");card.className="activity";
      const title=document.createElement("h2");title.textContent=item.nombre;
      const count=document.createElement("p");const strong=document.createElement("strong");
      strong.textContent=item.plazas;count.append(strong," plazas disponibles");
      card.append(title,count);grid.append(card);
    }
    status.textContent="API conectada correctamente.";
    const r=await fetch(base+"/api/info");
    if(r.ok){const info=await r.json();instance.textContent="Versión "+info.version+" · Instancia "+info.instancia;}
  } catch(e) {
    status.className="status error";
    status.textContent="No se puede consultar la API. Revisa la URL, el estado del servicio y la consola del navegador.";
    console.error(e);
  }
}
document.getElementById("reload").addEventListener("click",refresh);
refresh();
