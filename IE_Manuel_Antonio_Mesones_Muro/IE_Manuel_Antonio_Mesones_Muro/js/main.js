/* ===== ARRANQUE: carga los datos guardados (o la semilla) y dibuja la página ===== */
(function(){const b=localStorage.mm_datos||SEED;parse(XLSX.read(b,{type:'base64'}));render()})();
