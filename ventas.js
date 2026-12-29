function agregarCarrito(){
  const productoId = Number(document.getElementById('venta-producto').value);
  const cantidad = Number(document.getElementById('venta-cantidad').value);
  const producto = productos.find(p => p.id === productoId);
  if(!producto) return alert('Primero agrega un producto en Almacén');
  if(cantidad <= 0) return alert('Cantidad no válida');
  if(cantidad > producto.stock) return alert('No hay suficiente stock');
  carrito.push({id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: cantidad});
  pintarCarrito();
}

function pintarCarrito(){
  const caja = document.getElementById('carrito');
  if(!caja) return;
  caja.innerHTML = carrito.map((item, i) =>
    `<div class="item"><div class="fila"><span>${item.cantidad} x ${item.nombre}</span><b>${dinero(item.cantidad * item.precio)}</b></div><button onclick="quitarCarrito(${i})">Quitar</button></div>`
  ).join('') || '<p>Carrito vacío.</p>';
  document.getElementById('total-venta').textContent = dinero(totalCarrito());
}

function quitarCarrito(i){
  carrito.splice(i, 1);
  pintarCarrito();
}

function totalCarrito(){
  return carrito.reduce((suma, item) => suma + item.cantidad * item.precio, 0);
}

function registrarVenta(){
  const clienteId = Number(document.getElementById('venta-cliente').value);
  const cliente = clientes.find(c => c.id === clienteId);
  if(!cliente) { alert('Primero agrega un cliente'); return null; }
  if(carrito.length === 0) { alert('El carrito está vacío'); return null; }
  const total = totalCarrito();
  const pago = Number(document.getElementById('venta-pago').value || 0);
  const tipo = document.getElementById('venta-tipo').value;
  carrito.forEach(item => {
    const producto = productos.find(p => p.id === item.id);
    if(producto) producto.stock -= item.cantidad;
  });
  if(tipo === 'Fiado') cliente.saldo += total;
  else if(pago < total) cliente.saldo += total - pago;
  const venta = {
    id: Date.now(),
    fecha: new Date().toISOString(),
    cliente: cliente.nombre,
    telefono: cliente.telefono,
    items: [...carrito],
    total: total,
    pago: pago,
    tipo: tipo,
    saldo: cliente.saldo
  };
  ventas.push(venta);
  guardarTodo();
  return venta;
}

function textoTicket(venta){
  let texto = 'RutaPOS\n' + new Date(venta.fecha).toLocaleString() + '\nCliente: ' + venta.cliente + '\n----------------\n';
  venta.items.forEach(item => {
    texto += item.cantidad + ' x ' + item.nombre + ' ' + dinero(item.cantidad * item.precio) + '\n';
  });
  texto += '----------------\nTOTAL: ' + dinero(venta.total) + '\nPago: ' + dinero(venta.pago) + ' (' + venta.tipo + ')\nSaldo: ' + dinero(venta.saldo) + '\nGracias por su compra';
  return texto;
}

function terminarVenta(){
  carrito = [];
  document.getElementById('venta-pago').value = '';
  pintarCarrito();
  pintarClientes();
  pintarProductos();
  pintarSelects();
}

function cobrar(){
  const venta = registrarVenta();
  if(!venta) return;
  document.getElementById('ticket').innerText = textoTicket(venta);
  terminarVenta();
  window.print();
}

function cobrarWhatsApp(){
  const venta = registrarVenta();
  if(!venta) return;
  const telefono = (venta.telefono || '').replace(/\D/g, '');
  terminarVenta();
  if(!telefono) return alert('Venta guardada. El cliente no tiene WhatsApp.');
  window.open('https://wa.me/52' + telefono + '?text=' + encodeURIComponent(textoTicket(venta)), '_blank');
}