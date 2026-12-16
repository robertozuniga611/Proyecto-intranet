/* ===== NAVEGACIÓN: cambiar de sección y dibujar la página ===== */
function go(v,t,s){view=v;if(t){hs={t,s:decodeURIComponent(s)}}q='';render()}

function pMenu(){
  const items=NAV.filter(n=>n[3].includes(user.Rol)).map(n=>'<button class="nav'+(n[0]===view?' on':'')+'" onclick="go(\''+n[0]+'\')">'+n[1]+' '+n[2]+'</button>').join('');
  const estado=handle?'<span class="vinc">● Excel vinculado</span>':'<span class="novinc">● Excel sin vincular</span>';
  return '<nav class="side">'
    +'<div class="marca"><img class="logo-mini" src="img/escudo.png" alt="Escudo"><div><h2>'+COLEGIO+'</h2><small>Intranet · Secundaria · Turno mañana</small></div></div>'
    +items
    +'<div class="sx"><div>'+estado+'</div><button class="btn" onclick="link()">Vincular Excel</button><button class="btn" onclick="dl()">Descargar Excel</button></div></nav>';
}

function pTop(nv){
  return '<div class="top"><div class="crumb">Estás en: '+COLEGIO+' › <b>'+nv[2]+'</b></div>'
    +'<div><span class="badge">'+esc(user.Rol)+'</span> '+esc(user.Nombre)+' <button class="btn sec sm" onclick="out()">Salir</button></div></div>';
}

function render(keep){
  const a=$('#app');
  if(!user)user=D.Usuarios&&sessionStorage.mm_u?U():null;
  if(!user){a.innerHTML=pLogin();return}
  if(!NAV.some(n=>n[0]===view&&n[3].includes(user.Rol)))view='inicio';
  const nv=NAV.find(n=>n[0]===view);
  const P={inicio:pIni,mih:pMih,est:pEst,doc:pDoc,adm:pAdm,hor:pHor,toe:pToe,sol:pSol};
  a.innerHTML='<div class="shell">'+pMenu()
    +'<div class="main">'+pTop(nv)
    +'<div class="page"><h1>'+nv[1]+' '+nv[2]+'</h1><p class="lead">'+DESC[view]+'</p>'+P[view]()+'</div></div></div>';
  if(keep){const i=$('#qs');if(i){i.focus();i.setSelectionRange(99,99)}}
}
