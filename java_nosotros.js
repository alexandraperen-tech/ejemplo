  document.addEventListener("DOMContentLoaded", function() {
      const elementoCarrusel = document.getElementById('appleTimelineCarousel');
      if (elementoCarrusel) {
        new bootstrap.Carousel(elementoCarrusel, {
          interval: 3500, 
          ride: 'carousel',
          pause: false,   
          wrap: true      
        });
      }

      // PRINCIPIO DE FUNCIONAMIENTO INFINITO TRASLADADO DEL VIDEO / INDEX.HTML
      let prev = document.querySelector('.prev');
      let next = document.querySelector('.next');
      let box = document.querySelector('.box');

      if (next && box) {
          next.addEventListener('click', function() {
              let items = document.querySelectorAll('.box .item');
              box.appendChild(items[0]);
          });
      }

      if (prev && box) {
          prev.addEventListener('click', function() {
              let items = document.querySelectorAll('.box .item');
              box.prepend(items[items.length - 1]);
          });
      }
  });