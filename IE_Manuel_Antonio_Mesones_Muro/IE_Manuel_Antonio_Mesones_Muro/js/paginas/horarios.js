/* ===== PÁGINA: Horarios (cuadrícula, mi horario y consulta general) ===== */
function grid(t,s){const R=D.Horarios.filter(h=>(t==='Docente'?h.Docente===s:h.Tipo===t&&h.Sujeto===s)),m={};
 R.forEach(h=>{(m[h.Dia+'|'+h.Hora]=m[h.Dia+'|'+h.Hora]||[]).push(h)});
 if(!R.length)return'<p>No hay horario registrado para <b>'+esc(s)+'</b>. Agrégalo en la hoja “Horarios” del Excel.</p>';
 return'<div class="tw"><table><tr><th>Hora</th>'+DAYS.map(d=>'<th>'+d+'</th>').join('')+'</tr>'+SL.map(h=>h==='RECREO'?'<tr class="rec"><td>10:00-10:15</td><td colspan="5">RECREO</td></tr>':'<tr><td class="hr">'+h+'</td>'+DAYS.map(d=>'<td>'+((m[d+'|'+h]||[]).map(x=>esc(x.Actividad)+'<small>'+esc(t==='Docente'?x.Sujeto:t==='Grado'?x.Docente:'')+'</small>').join('')||'—')+'</td>').join('')+'</tr>').join('')+'</table></div>'}
function sched(t,s){return'<div class="card"><h3 style="margin-top:0">'+esc(s)+' · Turno mañana (07:45 a 13:15)</h3>'+grid(t,s)+'</div>'}
function pHor(){const o={Grado:[...new Set(D.Horarios.filter(h=>h.Tipo==='Grado').map(h=>h.Sujeto))],Docente:D.Docentes.map(d=>d.Nombre),Administrativo:D.Administrativos.map(d=>d.Nombre)};if(!o[hs.t].includes(hs.s))hs.s=o[hs.t][0]||'';
 return'<div class="card"><div class="row"><div><label>Ver horario de</label><select onchange="hs.t=this.value;hs.s=\'\';render()">'+['Grado','Docente','Administrativo'].map(t=>'<option'+(t===hs.t?' selected':'')+'>'+t+'</option>').join('')+'</select></div><div style="flex:2"><label>Selecciona</label><select onchange="hs.s=this.value;render()">'+o[hs.t].map(s=>'<option'+(s===hs.s?' selected':'')+'>'+esc(s)+'</option>').join('')+'</select></div></div></div>'+sched(hs.t,hs.s)}
function pMih(){const t={Estudiante:'Grado',Docente:'Docente'}[user.Rol]||'Administrativo';return sched(t,String(user.Vinculo))}
