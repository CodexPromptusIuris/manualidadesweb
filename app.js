const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

let carrito = [];
const productosDiv = document.getElementById("productos");
const carritoDiv = document.getElementById("carrito");

db.collection("productos").onSnapshot(snapshot => {
  productosDiv.innerHTML = "";
  snapshot.forEach(doc => {
    const p = doc.data();
    productosDiv.innerHTML += `
      <div class="card">
        <img src="${p.imagen}">
        <h3>${p.nombre}</h3>
        <p>$${p.precio}</p>
        <button onclick="agregar('${p.nombre}', ${p.precio})">Agregar</button>
      </div>
    `;
  });
});

function agregar(nombre, precio) {
  carrito.push({ nombre, precio });
  renderCarrito();
}

function renderCarrito() {
  carritoDiv.innerHTML = "";
  carrito.forEach(p => {
    carritoDiv.innerHTML += `<p>${p.nombre} - $${p.precio}</p>`;
  });
}

function pagar() {
  fetch("/crearPreferencia", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ carrito })
  })
  .then(res => res.json())
  .then(data => window.location.href = data.init_point);
}