/* ===== SESIÓN: ingresar, registrarse y salir ===== */
const U=()=>D.Usuarios.find(u=>String(u.Usuario)===sessionStorage.mm_u&&u.Estado==='Activo');
function login(){const u=D.Usuarios.find(x=>String(x.Usuario)===$('#lu').value.trim()&&String(x.Clave)===$('#lp').value);
 if(!u)return msg='Usuario o clave incorrectos.',render();if(u.Estado!=='Activo')return msg='Tu registro está pendiente de aprobación por el administrador.',render();
 sessionStorage.mm_u=u.Usuario;msg='';view='inicio';render()}
function reg(){const v=i=>$('#'+i).value.trim();if(!v('rn')||!v('ru')||!v('rp')||!v('rv'))return msg='Completa todos los campos.',render();
 if(D.Usuarios.some(u=>String(u.Usuario)===v('ru')))return msg='Ese usuario ya existe. Elige otro.',render();
 D.Usuarios.push({Usuario:v('ru'),Clave:v('rp'),Rol:v('rr'),Nombre:v('rn'),Estado:'Pendiente',Vinculo:v('rv')});save();mode='in';msg='Solicitud enviada. Cuando el administrador la apruebe podrás ingresar.';render()}
function out(){delete sessionStorage.mm_u;user=null;render()}
