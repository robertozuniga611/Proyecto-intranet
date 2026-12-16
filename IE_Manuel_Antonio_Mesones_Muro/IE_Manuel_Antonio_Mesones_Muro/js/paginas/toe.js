/* ===== PÁGINA: Coordinación TOE ===== */
function pToe(){return'<div class="card tw"><table><tr><th>Área</th><th>Responsable</th><th>Detalle</th><th>Horario de atención</th></tr>'+D.TOE.map(r=>'<tr><td><b>'+esc(r.Area)+'</b></td><td>'+esc(r.Responsable)+'</td><td>'+esc(r.Detalle)+'</td><td>'+esc(r['Horario de atencion'])+'</td></tr>').join('')+'</table></div>'}
