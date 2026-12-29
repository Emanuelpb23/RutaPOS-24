function guardarProducto(){
  const nombre = document.getElementById('producto-nombre').value.trim();
  const precio = Number(document.getElementById('producto-precio').value);
  const stock = Number(document.getElementById('producto-stock').value);
  if(!nombre || precio <= 0) return alert('Escribe nombre y precio válido');
  productos.push({id: Date.now(), nombre: nombre, precio: precio, stock: stock || 0});
  guardarTodo();
  document.getElementById('producto-nombre').value = '';
  document.getElementById('producto-precio').value = '';
  document.getElementById('producto-stock').value = '';
  pintarProductos();
  pintarSelects();
  alert('Producto guardado');
}

function pintarProductos(){
  const lista = document.getElementById('lista-productos');
  if(!lista) return;
  lista.innerHTML = productos.map(p =>
    `<div class="item"><div class="fila"><b>${p.nombre}</b><span>${dinero(p.precio)}</span></div><small>Stock: ${p.stock}</small><br><button onclick="sumarStock(${p.id})">+1 stock</button> <button onclick="borrarProducto(${p.id})">Borrar</button></div>`
  ).join('') || '<p>No hay productos todavía.</p>';
}

function sumarStock(id){
  const producto = productos.find(p => p.id === id);
  if(producto) producto.stock++;
  guardarTodo();
  pintarProductos();
  pintarSelects();
}

function borrarProducto(id){
  if(!confirm('¿Borrar este producto?')) return;
  productos = productos.filter(p => p.id !== id);
  guardarTodo();
  pintarProductos();
  pintarSelects();
}