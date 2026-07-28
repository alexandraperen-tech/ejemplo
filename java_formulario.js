// 3. ENVÍO DEL FORMULARIO CON POP-UP DE CONFIRMACIÓN
  form.addEventListener("submit", (e) => {
    let formularioValido = true;
    let primerCampoConError = null;

    // Validar que todos los campos requeridos cumplan con las reglas
    inputsTodos.forEach((input) => {
      if (input.hasAttribute("required")) {
        const esValido = validarCampo(input);
        if (!esValido) {
          formularioValido = false;
          
          input.classList.add("shake-error");
          setTimeout(() => input.classList.remove("shake-error"), 400);

          if (!primerCampoConError) {
            primerCampoConError = input;
          }
        }
      }
    });

    if (!formularioValido) {
      e.preventDefault(); // Detener si hay errores de validación
      if (primerCampoConError) primerCampoConError.focus();
    } else {
      // POP-UP DE CONFIRMACIÓN (Basado en el tutorial)
      const respuesta = confirm("¿Estás seguro de que deseas enviar esta información para la cotización de tu vehículo?");
      
      if (!respuesta) {
        e.preventDefault(); // Si el usuario presiona "Cancelar", cancelamos el envío
      }
    }
  });