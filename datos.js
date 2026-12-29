let clientes = JSON.parse(localStorage.getItem('rutapos_clientes') || '[]');
let productos = JSON.parse(localStorage.getItem('rutapos_productos') || '[]');
let ventas = JSON.parse(localStorage.getItem('rutapos_ventas') || '[]');
let carrito = [];

function guardarTodo(){
  localStorage.setItem('rutapos_clientes', JSON.stringify(clientes));
  localStorage.setItem('rutapos_productos', JSON.stringify(productos));
  localStorage.setItem('rutapos_ventas', JSON.stringify(ventas));
}

function dinero(n){
  return '$' + Number(n || 0).toFixed(2);
}

function mostrar(id){
  document.querySelectorAll('section').forEach(s => s.classList.remove('activa'));
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('activo'));
  document.getElementById(id).classList.add('activa');
  document.getElementById('btn-' + id).classList.add('activo');
  if(id === 'corte') pintarCorte();
}

function guardarCliente(){
  const nombre = document.getElementById('cliente-nombre').value.trim();
  if(!nombre) return alert('Escribe el nombre del cliente');
  clientes.push({
    id: Date.now(),
    nombre: nombre,
    telefono: document.getElementById('cliente-telefono').value.trim(),
    direccion: document.getElementById('cliente-direccion').value.trim(),
    saldo: 0
  });
  guardarTodo();
  document.getElementById('cliente-nombre').value = '';
  document.getElementById('cliente-telefono').value = '';
  document.getElementById('cliente-direccion').value = '';
  pintarClientes();
  pintarSelects();
  alert('Cliente guardado');
}

function pintarClientes(){
  const buscar = (document.getElementById('buscar-cliente').value || '').toLowerCase();
  const lista = document.getElementById('lista-clientes');
  lista.innerHTML = clientes
    .filter(c => c.nombre.toLowerCase().includes(buscar))
    .map(c => `<div class="item"><div class="fila"><b>${c.nombre}</b><span>${dinero(c.saldo)}</span></div><small>${c.telefono || ''} ${c.direccion || ''}</small></div>`)
    .join('') || '<p>No hay clientes todavía.</p>';
}

function pintarSelects(){
  document.getElementById('venta-cliente').innerHTML =
    clientes.map(c => `<option value="${c.id}">${c.nombre}</option>`).join('');
  document.getElementById('venta-producto').innerHTML =
    productos.map(p => `<option value="${p.id}">${p.nombre} - ${dinero(p.precio)} (stock ${p.stock})</option>`).join('');
}

window.addEventListener('load', () => {
  pintarClientes();
  pintarSelects();
  pintarProductos();
  pintarCarrito();
});