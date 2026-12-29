function pintarCorte(){
  const hoy = new Date().toDateString();
  const ventasHoy = ventas.filter(v => new Date(v.fecha).toDateString() === hoy);
  const total = ventasHoy.reduce((s, v) => s + v.total, 0);
  const efectivo = ventasHoy.filter(v => v.tipo === 'Efectivo').reduce((s, v) => s + Math.min(v.pago, v.total), 0);
  const transferencia = ventasHoy.filter(v => v.tipo === 'Transferencia').reduce((s, v) => s + Math.min(v.pago, v.total), 0);
  const fiado = ventasHoy.filter(v => v.tipo === 'Fiado').reduce((s, v) => s + v.total, 0);
  const porCobrar = clientes.reduce((s, c) => s + Number(c.saldo || 0), 0);
  document.getElementById('resumen-corte').innerHTML = `
    <div class="item"><div class="fila"><span>Ventas de hoy</span><b>${ventasHoy.length}</b></div></div>
    <div class="item"><div class="fila"><span>Total vendido</span><b>${dinero(total)}</b></div></div>
    <div class="item"><div class="fila"><span>Efectivo</span><b>${dinero(efectivo)}</b></div></div>
    <div class="item"><div class="fila"><span>Transferencia</span><b>${dinero(transferencia)}</b></div></div>
    <div class="item"><div class="fila"><span>Fiado de hoy</span><b>${dinero(fiado)}</b></div></div>
    <div class="item"><div class="fila"><span>Total por cobrar</span><b>${dinero(porCobrar)}</b></div></div>`;
}

function exportarRespaldo(){
  const datos = {clientes: clientes, productos: productos, ventas: ventas};
  const archivo = new Blob([JSON.stringify(datos, null, 2)], {type: 'application/json'});
  const enlace = document.createElement('a');
  enlace.href = URL.createObjectURL(archivo);
  enlace.download = 'respaldo-rutapos.json';
  enlace.click();
}

function importarRespaldo(evento){
  const archivo = evento.target.files[0];
  if(!archivo) return;
  const lector = new FileReader();
  lector.onload = function(){
    try{
      const datos = JSON.parse(lector.result);
      clientes = datos.clientes || [];
      productos = datos.productos || [];
      ventas = datos.ventas || [];
      guardarTodo();
      pintarClientes();
      pintarProductos();
      pintarSelects();
      pintarCorte();
      alert('Respaldo importado');
    }catch(e){
      alert('Ese archivo no es un respaldo válido');
    }
  };
  lector.readAsText(archivo);
}