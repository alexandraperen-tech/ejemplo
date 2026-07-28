    document.addEventListener("DOMContentLoaded", function() {
      
      const fleetDatabase = {
        hiace_2019: {
          badge: "Inversión Segura",
          title: "Toyota Hiace Commuter 2019",
          price: "Q4,930.00 / mes (Plazo 72 meses)",
          desc: "Un pilar de eficiencia comercial en el transporte nacional. Este modelo se destaca por su alta rentabilidad operativa y su extraordinario valor de reventa en el mercado local. Cuenta con un diseño aerodinámico y amplio espacio interior que, sumado a la suite tecnológica Detektor Elit Plus, provee apagado remoto de motor y control logístico permanente en todos los departamentos.",
          imgMain: "img/toyota_exterior.png",
          imgSkeleton: "img/toyota_chasis.png", 
          imgInterior: "img/toyota_detektor.png",
          specs: [
            { v: "Q347,000", l: "Precio de Lista" }, { v: "Q69,400", l: "Enganche (20%)" },
            { v: "72 Meses", l: "Financiado con BI" }, { v: "Detektor GPS", l: "Monitoreo Activo" }
          ],
          colors: [
            { name: "Gris Oxford", hex: "#4A5056", file: "img/toyota_1.png" },
            { name: "Blanco Mineral", hex: "#E5E5E5", file: "img/toyota_2.png" }
          ]
        },
        urvan_2020: {
          badge: "Potencia Adaptable",
          title: "Nissan Urvan NV350 2020",
          price: "Q4,048.00 / mes (Plazo 72 meses)",
          desc: "Diseñada rigurosamente para superar las demandas de las rutas interurbanas sin comprometer el presupuesto corporativo. Su motorización de alto torque optimiza el consumo de combustible por kilómetro recorrido. Viene equipada de fábrica con la tecnología Detektor Smart Track para el análisis de velocidad en tiempo real y asistencia permanente en carretera.",
          imgMain: "img/nissan_exterior.png", 
          imgSkeleton: "img/nissan_chasis.png", 
          imgInterior: "img/nissan_detektor.jpg",
          specs: [
            { v: "Q284,900", l: "Precio de Lista" }, { v: "Q56,980", l: "Enganche (20%)" },
            { v: "72 Meses", l: "Financiado con BI" }, { v: "Smart Track", l: "Telemetría Satelital" }
          ],
          colors: [
            { name: "Gris Carbón", hex: "#5B5D5F", file: "img/nissan_1.png" },
            { name: "Blanco Cremoso", hex: "#FDF6E2", file: "img/nissan_2.png" }
          ]
        },
        h350_2021: {
          badge: "Confort VIP",
          title: "Hyundai H350 Solati 2021",
          price: "Q4,190.00 / mes (Plazo 72 meses)",
          desc: "La solución premium que redefine el transporte de personal y turismo ejecutivo. Con un motor diésel de última generación, maximiza el rendimiento energético en viajes largos. Su chasis estructural cuenta con un esquema de absorción de impactos reforzado e incorpora un botón de pánico físico en cabina enlazado de manera directa al centro de control prioritario de Detektor.",
          imgMain: "img/hyundai_exterior.png", 
          imgSkeleton: "img/hyundai_chasis.avif",
          imgInterior: "img/hyundai_detektor.webp",
          specs: [
            { v: "Q294,900", l: "Precio de Lista" }, { v: "Q58,980", l: "Enganche (20%)" },
            { v: "72 Meses", l: "Financiado con BI" }, { v: "Botón Pánico", l: "Enlace Directo" }
          ],
          colors: [
            { name: "Blanco Mineral", hex: "#F2F2F4", file: "img/hyundai_1.png" },
            { name: "Plata Mercurio", hex: "#C5C7C9", file: "img/hyundai_2.png" }
          ]
        }
      };

      const fadeContainer = document.getElementById('data-fade-container');
      const lblBadge = document.getElementById('lbl-badge');
      const lblTitle = document.getElementById('lbl-title');
      const lblPrice = document.getElementById('lbl-price');
      const lblDesc = document.getElementById('lbl-desc');
      const colorListContainer = document.getElementById('color-dynamic-list');
      const colorStageImg = document.getElementById('color-stage-img');

      const xrayCarcorss = document.getElementById('xray-img-carcorss');
      const xraySkeleton = document.getElementById('xray-img-skeleton');
      const xrayInterior = document.getElementById('xray-img-interior');
      const xrayRange = document.getElementById('xray-range');

      const carouselEl = document.getElementById('carouselExample');
      const bootstrapCarousel = new bootstrap.Carousel(carouselEl, {
        ride: false,
        interval: false
      });

      function syncDataStage(key) {
        fadeContainer.classList.add('smooth-fade-hidden');

        setTimeout(() => {
          const data = fleetDatabase[key];
          if(!data) return;

          lblBadge.innerText = data.badge;
          lblTitle.innerText = data.title;
          lblPrice.innerText = data.price;
          lblDesc.innerText = data.desc;

          data.specs.forEach((spec, index) => {
            const valEl = document.getElementById(`m${index+1}-val`);
            const lblEl = document.getElementById(`m${index+1}-lbl`);
            if(valEl) valEl.innerText = spec.v;
            if(lblEl) lblEl.innerText = spec.l;
          });

          colorListContainer.innerHTML = "";
          data.colors.forEach((col, idx) => {
            const btn = document.createElement('button');
            btn.type = "button"; 
            btn.className = `color-list-item-btn ${idx === 0 ? 'active' : ''}`;
            btn.style.backgroundColor = col.hex; 
            btn.title = col.name; 
            
            btn.addEventListener('click', function(e) {
              e.preventDefault(); 
              colorListContainer.querySelectorAll('.color-list-item-btn').forEach(b => b.classList.remove('active'));
              this.classList.add('active');
              
              colorStageImg.style.opacity = "0.3";
              colorStageImg.style.filter = "blur(4px)";
              setTimeout(() => {
                colorStageImg.src = col.file;
                colorStageImg.style.opacity = "1";
                colorStageImg.style.filter = "none";
              }, 250);
            });
            colorListContainer.appendChild(btn);
          });
          colorStageImg.src = data.colors[0].file;

          xrayCarcorss.src = data.imgMain;
          xraySkeleton.src = data.imgSkeleton;
          xrayInterior.src = data.imgInterior;
          xrayRange.value = 0;
          applyXrayEngine(0);

          fadeContainer.classList.remove('smooth-fade-hidden');
        }, 300);
      }

      const carouselButtons = document.querySelectorAll('[data-bs-target="#carouselExample"]');
      carouselButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
          const slideTo = this.getAttribute('data-bs-slide-to');
          if (slideTo !== null) {
            bootstrapCarousel.to(parseInt(slideTo));
          }
        });
      });

      carouselEl.addEventListener('slid.bs.carousel', function (event) {
        const activeItem = event.relatedTarget;
        const targetKey = activeItem.getAttribute('data-model-key');
        syncDataStage(targetKey);
      });

      function applyXrayEngine(val) {
        let opacityCarcorss = 0;
        let opacitySkeleton = 0;
        let opacityInterior = 0;

        if (val <= 50) {
          opacityCarcorss = (50 - val) / 50;
          opacitySkeleton = val / 50;
          opacityInterior = 0;
          
          document.getElementById('label-mode-0').className = val < 25 ? 'active-mode' : '';
          document.getElementById('label-mode-1').className = val >= 25 ? 'active-mode' : '';
          document.getElementById('label-mode-2').className = '';
        } else {
          opacityCarcorss = 0;
          opacitySkeleton = (100 - val) / 50;
          opacityInterior = (val - 50) / 50;

          document.getElementById('label-mode-0').className = '';
          document.getElementById('label-mode-1').className = val < 75 ? 'active-mode' : '';
          document.getElementById('label-mode-2').className = val >= 75 ? 'active-mode' : '';
        }

        xrayCarcorss.style.opacity = opacityCarcorss;
        xraySkeleton.style.opacity = opacitySkeleton;
        xrayInterior.style.opacity = opacityInterior;
      }

      xrayRange.addEventListener('input', function() {
        applyXrayEngine(parseInt(this.value));
      });

      const initialActiveItem = carouselEl.querySelector('.carousel-item.active');
      if(initialActiveItem) {
        const initialKey = initialActiveItem.getAttribute('data-model-key');
        syncDataStage(initialKey);
      }

    });