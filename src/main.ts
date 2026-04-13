import "./style.css";
let turno = 0;

/* CREAR VARIABLE: llamando a los elementos del HTML: */
//const numeroTurno = document.getElementById("numero-turno");
const botonSiguiente = document.getElementById("siguiente");

//Botón SIGUIENTE:
if (botonSiguiente !== null && botonSiguiente !== undefined && botonSiguiente instanceof HTMLButtonElement) {
  botonSiguiente.addEventListener('click', () => {
    turno = turno + 1;

    const elementoNumeroTurno = document.querySelector('#numero-turno');

    if (elementoNumeroTurno !== null && elementoNumeroTurno !== undefined && elementoNumeroTurno instanceof HTMLHeadingElement) {
      elementoNumeroTurno.textContent = `${turno}`.padStart(2, "0");
      //elementoNumeroTurno.textContent = turno.toString().padStart(2, '0');
    }
  })
}

//Botón ANTERIOR:
const botonAnterior = document.getElementById('anterior');

if (botonAnterior !== null && botonAnterior !== undefined && botonAnterior instanceof HTMLButtonElement) {
  botonAnterior.addEventListener('click', () => {
    if ( turno > 0) {
      turno = turno - 1;
    }

    const elementoNumeroTurno = document.querySelector('#numero-turno');

    if (elementoNumeroTurno !== null && elementoNumeroTurno !== undefined) {
      elementoNumeroTurno.textContent = `${turno}`.padStart(2, "0"); //elementoNumeroTurno.textContent = turno.toString().padStart(2, '0');
    }
  })
}


//Botón RESETEAR:
const botonResetear = document.getElementById('resetear');

if (botonResetear !== null && botonResetear !== undefined && botonResetear instanceof HTMLButtonElement) {
  botonResetear.addEventListener('click', () => {
    turno = 0;

    const elementoNumeroTurno = document.querySelector('#numero-turno');

    if (elementoNumeroTurno !== null && elementoNumeroTurno !== undefined) {
      elementoNumeroTurno.textContent = `${turno}`.padStart(2, "0");
      //elementoNumeroTurno.textContent = turno.toString().padStart(2, '0'); es igual a `${turno}`.padStart(2, '0');
    }
  })
}


/* Avanzado: Caja de Texto y Botón. Cambiar el turno a un valor que ponga el operario. */
const botonConfirmar = document.getElementById('confirmar');

if (botonConfirmar !== null && botonConfirmar !== undefined && botonConfirmar instanceof HTMLButtonElement) {
    botonConfirmar.addEventListener('click', () => {

    //Accedo a los elementos del HTML:
    const cajaTexto = document.getElementById('cajaTexto');
    if (cajaTexto !== null && cajaTexto !== undefined && cajaTexto instanceof HTMLInputElement) {

      const displayTurno = document.getElementById('numero-turno');
      if (displayTurno !== null && displayTurno !== undefined && displayTurno instanceof HTMLHeadingElement) {

        const valorInputUsuario = cajaTexto.value;  // Obtengo el valor del input.
        turno = Number(valorInputUsuario); // Convierto el string a número.
        
        //Si el input está vacío:
        if (valorInputUsuario === "") {
          alert("Introduce un número");
          return;
        }
  
        // el número del turno se cambia con el textContent y es igual al numero del usuario que marca en el input:
        displayTurno.textContent = turno.toString().padStart(2, "0"); // Muestro el valor que ha escrito el usuario en el <h1> del html(en la pantalla).
        console.log(turno);
        
      }
  
      //Crear el evento para que lea el valor del input.
      
  
        
    }
    });
}