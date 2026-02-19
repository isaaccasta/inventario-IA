/* ===============================
   INICIALIZAR STORAGE
=================================*/
if (!localStorage.getItem("inventoryData")) {
  localStorage.setItem("inventoryData", JSON.stringify({
    categories: [],
    products: [],
    movements: []
  }));
}

/* ===============================
   FUNCIONES BASE
=================================*/
function load() {
  return JSON.parse(localStorage.getItem("inventoryData"));
}

function save(data) {
  localStorage.setItem("inventoryData", JSON.stringify(data));
}

/* ===============================
   PRODUCTOS
=================================*/
function addProduct(product) {
  const data = load();
  product.id = Date.now();
  data.products.push(product);
  save(data);
}

function updateProduct(id, updates) {
  const data = load();
  id = Number(id); // 🔥 FIX
  const product = data.products.find(p => p.id === id);
  if (!product) return;
  Object.assign(product, updates);
  save(data);
}

function deleteProduct(id) {
  const data = load();
  id = Number(id); // 🔥 FIX
  data.products = data.products.filter(p => p.id !== id);
  save(data);
}

function getProductById(id) {
  const data = load();
  id = Number(id); // 🔥 FIX
  return data.products.find(p => p.id === id);
}

/* ===============================
   MOVIMIENTOS
=================================*/
function addMovement(productId, tipo, cantidad) {
  const data = load();
  data.movements.push({
    id: Date.now(),
    productId: Number(productId),
    tipo,
    cantidad,
    fecha: new Date().toLocaleString()
  });
  save(data);
}

function entradaProducto(id, cantidad) {
  const data = load();
  id = Number(id); // 🔥 FIX
  const product = data.products.find(p => p.id === id);
  if (!product) return;

  product.stock = Number(product.stock) + Number(cantidad);

  data.movements.push({
    id: Date.now(),
    productId: id,
    tipo: "entrada",
    cantidad,
    fecha: new Date().toLocaleString()
  });

  save(data);
}

function salidaProducto(id, cantidad) {
  const data = load();
  id = Number(id); // 🔥 FIX
  const product = data.products.find(p => p.id === id);
  if (!product) return false;
  if (product.stock < cantidad) return false;

  product.stock = Number(product.stock) - Number(cantidad);

  data.movements.push({
    id: Date.now(),
    productId: id,
    tipo: "salida",
    cantidad,
    fecha: new Date().toLocaleString()
  });

  save(data);
  return true;
}

/* ===============================
   CATEGORÍAS
=================================*/
function addCategory(nombre) {
  const data = load();
  data.categories.push({
    id: Date.now(),
    nombre
  });
  save(data);
}

window.inv = {
  load,
  save,
  addProduct,
  updateProduct,
  deleteProduct,
  entradaProducto,
  salidaProducto,
  addCategory,
  getProductById
};
