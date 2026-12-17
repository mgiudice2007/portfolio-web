// BORRAR EL CARRITO CADA VEZ QUE CARGA LA PÁGINA
localStorage.removeItem('carrito');

document.addEventListener('DOMContentLoaded', () => {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

  function actualizarContador() {
    const contadorElemento = document.getElementById('contador-carrito');
    if (contadorElemento) {
      contadorElemento.innerText = carrito.length;
    }
  }

  window.agregarAlCarrito = function(nombre, precio) {
    carrito.push({ nombre, precio });
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContador();
    alert(`${nombre} fue agregado al carrito`);
  };

  actualizarContador();
});

