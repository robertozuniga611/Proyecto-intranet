/* ===== PÁGINA: Ingreso y registro ===== */
function pLogin(){
  const pestana=(id,txt)=>'<button class="'+(mode===id?'on':'')+'" onclick="mode=\''+id+'\';msg=\'\';render()">'+txt+'</button>';
  const formIngreso='<label>Usuario</label><input id="lu" autocomplete="username">'
    +'<label>Clave</label><input id="lp" type="password" onkeydown="if(event.key===\'Enter\')login()"><br><br>'
    +'<button class="btn" onclick="login()">Ingresar</button>'
    +'<div class="demo"><b>Usuarios de prueba:</b><br>admin / admin123 (Administrador)<br>docente / doc123 (Docente)<br>estudiante / est123 (Estudiante)</div>';
  const formRegistro='<label>Nombres y apellidos</label><input id="rn">'
    +'<label>Rol</label><select id="rr"><option>Estudiante</option><option>Docente</option><option>Administrativo</option></select>'
    +'<label>Grado y sección (ej. 3° A) o tu nombre completo si eres personal</label><input id="rv">'
    +'<label>Usuario</label><input id="ru"><label>Clave</label><input id="rp" type="password"><br><br>'
    +'<button class="btn" onclick="reg()">Enviar solicitud</button>';
  return '<div class="login"><div class="box">'
    +'<img class="logo" src="img/escudo.png" alt="Escudo de la '+COLEGIO+'">'
    +'<h1>'+COLEGIO+'</h1><p>Intranet · Nivel secundaria · Turno mañana</p>'
    +'<div class="tabs">'+pestana('in','Ingresar')+pestana('rg','Registrarse')+'</div>'
    +(mode==='in'?formIngreso:formRegistro)
    +'<div class="err">'+msg+'</div></div></div>';
}
