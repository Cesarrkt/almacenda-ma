let carrito=[];

fetch("data/productos.json")
.then(res=>res.json())
.then(data=>{
let html="";
data.forEach(p=>{
html+=`
<div class="card">
<img src="${p.img}">
<h3>${p.nombre}</h3>
<p>$${p.precio}</p>
<button onclick="add('${p.nombre}',${p.precio})">Agregar</button>
</div>`;
});
document.getElementById("productos").innerHTML=html;
});

function add(nombre,precio){
let prod=carrito.find(p=>p.nombre===nombre);
if(prod){prod.cant++;}
else{carrito.push({nombre,precio,cant:1});}
render();
}

function renderCarrito() {
  const contenedor = document.getElementById("items-carrito");
  contenedor.innerHTML = "";

  carrito.forEach((item, index) => {
    const div = document.createElement("div");

    div.innerHTML = `
      <span>${item.nombre}</span>
      <div class="controles">
        <button onclick="restar(${index})">−</button>
        <span>${item.cantidad}</span>
        <button onclick="sumar(${index})">+</button>
      </div>
    `;

    contenedor_toggle(div);
    contenedor.appendChild(div);
  });
}
function sumar(index){
  carrito[index].cantidad++;
  renderCarrito();
}

function restar(index){
  if(carrito[index].cantidad > 1){
    carrito[index].cantidad--;
  } else {
    carrito.splice(index,1);
  }
  renderCarrito();
}


document.getElementById("cart-items").innerHTML=items;
document.getElementById("total").innerText=total;
document.getElementById("count").innerText=carrito.length;


function enviarWhats(){
let msg="Hola, quiero pedir:%0A";
carrito.forEach(p=>{
msg+=`${p.nombre} x${p.cant}%0A`;
});
window.open(`https://wa.me/5491158376007?text=${msg}`);
}