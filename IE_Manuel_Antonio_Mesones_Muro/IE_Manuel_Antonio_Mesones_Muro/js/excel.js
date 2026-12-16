/* ===== EXCEL: leer, guardar, vincular y descargar el archivo de datos ===== */
function parse(w){D={};H={};w.SheetNames.forEach(n=>{D[n]=XLSX.utils.sheet_to_json(w.Sheets[n],{defval:''});H[n]=XLSX.utils.sheet_to_json(w.Sheets[n],{header:1})[0]||[]})}
function toWb(){const w=XLSX.utils.book_new();for(const n in D){const s=XLSX.utils.json_to_sheet(D[n],{header:H[n]});s['!cols']=H[n].map(()=>({wch:26}));XLSX.utils.book_append_sheet(w,s,n)}return w}
async function save(){localStorage.setItem('mm_datos',XLSX.write(toWb(),{type:'base64',bookType:'xlsx'}));
 if(handle){try{if(await handle.requestPermission({mode:'readwrite'})!=='granted')throw 0;const w=await handle.createWritable();await w.write(XLSX.write(toWb(),{type:'array',bookType:'xlsx'}));await w.close();last=(await handle.getFile()).lastModified;toast('Cambio guardado en tu Excel')}catch(e){toast('No se pudo escribir en el Excel. Ciérralo en Excel o usa "Descargar Excel".',1)}}
 else toast('Guardado en este navegador. Usa "Vincular Excel" para guardar en tu archivo.')}
async function pull(f){if(!handle)return;try{const fl=await handle.getFile();if(f||fl.lastModified!==last){last=fl.lastModified;parse(XLSX.read(await fl.arrayBuffer()));render();if(!f)toast('Excel modificado: cambios aplicados en la página')}}catch(e){}}
async function link(){if(!window.showOpenFilePicker)return $('#fi').click();try{[handle]=await showOpenFilePicker({types:[{accept:{'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':['.xlsx']}}]});await pull(1);clearInterval(timer);timer=setInterval(pull,1500)}catch(e){}}
$('#fi').onchange=async e=>{const f=e.target.files[0];if(f){parse(XLSX.read(await f.arrayBuffer()));render();toast('Excel cargado. Este navegador no permite vínculo automático: usa Chrome o Edge.',1)}};
function dl(){XLSX.writeFile(toWb(),'datos_IE_Mesones_Muro.xlsx')}
