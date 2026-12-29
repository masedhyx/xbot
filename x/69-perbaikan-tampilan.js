(()=>{try{
if(window.__xRapi)return;window.__xRapi=1;
// 1) Gelembung pertanyaan lebih kecil; ukuran dan jenis huruf tidak diubah
const s=document.createElement('style');
s.textContent='#ms>.um{padding:6px 12px!important;border-radius:18px!important;margin-top:8px!important;margin-bottom:8px!important}'
+'html[data-chat="titik"] #ms>.um::before{top:calc(6px + .8em)!important}';
document.head.appendChild(s);
// 2) Pil: teks "mengingat kejadian" hanya bila pertanyaannya memang soal yang sudah lewat
const LALU=/\b(kemarin|tadi|dulu|ingat(kah|an)?|waktu itu|yang lalu|kapan|terakhir|sebelumnya|riwayat|pernah)\b/i;
const f=window.__xFlash;
if(typeof f==='function')window.__xFlash=function(label,ms){
if(label==='dari memori web')return f.apply(this,arguments);
const u=document.querySelectorAll('#ms>.um');
const q=u.length?u[u.length-1].textContent:'';
return LALU.test(q)?f.apply(this,arguments):false;
};
}catch(e){console.warn('Perbaikan tampilan tidak aktif:',e)}})();
