const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
window.addEventListener("load",()=>document.querySelector(".loader")?.remove());

const menu=$("#menu"), nav=$("#nav");
menu?.addEventListener("click",()=>nav.classList.toggle("open"));
$$("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
$$(".reveal").forEach(e=>observer.observe(e));

const toast=$("#toast");
function showToast(msg){toast.textContent=msg;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2800)}

$$("[data-service]").forEach(btn=>btn.addEventListener("click",()=>{
  $("#service").value=btn.dataset.service;
  $("#booking").scrollIntoView({behavior:"smooth"});
  showToast(`${btn.dataset.service} selected`);
}));

const date=$("#date");
const today=new Date(); today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
date.min=today.toISOString().split("T")[0];

const modal=$("#modal"), confirmation=$("#confirmation"), reference=$("#reference");
$("#bookingForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=$("#name").value.trim(), service=$("#service").value, d=new Date($("#date").value+"T00:00:00");
 const nice=d.toLocaleDateString(undefined,{month:"long",day:"numeric",year:"numeric"});
 const ref="STH-"+Math.random().toString(36).slice(2,7).toUpperCase();
 confirmation.innerHTML=`Thanks, <b>${name}</b>. Your <b>${service}</b> request is reserved for <b>${nice}</b> at <b>${$("#time").value}</b>.`;
 reference.textContent=ref;
 modal.classList.add("show");
});
function closeModal(){modal.classList.remove("show")}
$("#close").onclick=closeModal; $("#done").onclick=()=>{closeModal();$("#bookingForm").reset()};
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});