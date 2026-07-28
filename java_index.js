    const sucursalesData = {
      central: {
        titulo: "Sede Central - Ciudad de Guatemala",
        desc: "Principal centro operativo y de distribución del país. Cuenta con inventario completo de microbuses.",
        embedUrl: "https://momento360.com/e/u/46135747cd6740f8b20db85a0ad0122f?utm_campaign=embed&utm_source=other&utm_medium=embed&heading=1.77&pitch=14.7&field-of-view=87&size=medium&display-plan=true"
      },
      occidente: {
        titulo: "Sede Occidente - Quetzaltenango",
        desc: "Unidades reforzadas optimizadas para el torque y ascensos continuos del Altiplano.",
        embedUrl: "https://momento360.com/e/u/cc056d5ba90644d7b38cf2cec14dd9a4?utm_campaign=embed&utm_source=other&utm_medium=embed&heading=6.03&pitch=5.43&field-of-view=100&size=medium&display-plan=true"
      },
      costasur: {
        titulo: "Sede Costa Sur - Escuintla",
        desc: "Distribuidor estratégico enfocado en el transporte masivo de personal y carga.",
        embedUrl: "https://momento360.com/e/u/d76a6734a49e451898f47ef0856ad38d?utm_campaign=embed&utm_source=other&utm_medium=embed&heading=6.8&pitch=-7.81&field-of-view=98&size=medium&display-plan=true"
      },
      atlantico: {
        titulo: "Sede Atlántico - Puerto Barrios",
        desc: "Conexión directa con las operaciones portuarias y las flotas mercantes del Caribe.",
        embedUrl: "https://momento360.com/e/u/0668c74af79946f096e7b2da9398d70b?utm_campaign=embed&utm_source=other&utm_medium=embed&heading=1&pitch=-21.12&field-of-view=91&size=medium&display-plan=true"
      },
      norte: {
        titulo: "Sede Norte - Flores, Petén",
        desc: "Flotas acondicionadas específicamente para rutas largas y turismo de alta demanda.",
        embedUrl: "https://momento360.com/e/u/5db519976e134aa09ad86b5dbf983ab7?utm_campaign=embed&utm_source=other&utm_medium=embed&heading=-0.94&pitch=5.25&field-of-view=100&size=medium&display-plan=true"
      }
    };

    // Si el video pasa del segundo 60, lo regresa al 45
    const videoCinema = document.getElementById('videoCinema');
    if (videoCinema) {
      videoCinema.currentTime = 45;
      videoCinema.addEventListener('timeupdate', function() {
        if (videoCinema.currentTime >= 60) {
          videoCinema.currentTime = 45;
          videoCinema.play();
        }
      });
    }

    function cargarVisor360(idSede) {
      const card = document.getElementById('popup-sucursal');
      const iframeVR = document.getElementById('visor-vr-iframe');
      const sede = sucursalesData[idSede];

      if (sede) {
        document.getElementById('card-titulo').textContent = sede.titulo;
        document.getElementById('card-descripcion').textContent = sede.desc;
        iframeVR.src = sede.embedUrl;
        card.classList.add('show');
      }
    }

    function cerrarPopUp() {
      document.getElementById('popup-sucursal').classList.remove('show');
      document.getElementById('visor-vr-iframe').src = ""; 
    }

    document.getElementById('pin-quetzaltenango').addEventListener('click', () => cargarVisor360('occidente'));
    document.getElementById('pin-peten').addEventListener('click', () => cargarVisor360('norte'));
    document.getElementById('pin-guatemala').addEventListener('click', () => cargarVisor360('central'));
    document.getElementById('pin-barrios').addEventListener('click', () => cargarVisor360('atlantico'));
    document.getElementById('pin-escuintla').addEventListener('click', () => cargarVisor360('costasur'));