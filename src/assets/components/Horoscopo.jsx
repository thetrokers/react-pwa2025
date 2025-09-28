import React, { useState } from "react";
import "../../../src/App.css";

const signoImages = {
  Acuario: "https://rsc.lavanguardia.com/img/horoscopo/ico-acuario.png",
  Piscis: "https://rsc.lavanguardia.com/img/horoscopo/ico-piscis.png",
  Aries: "https://rsc.lavanguardia.com/img/horoscopo/ico-aries.png",
  Tauro: "https://rsc.lavanguardia.com/img/horoscopo/ico-tauro.png",
  Géminis: "https://rsc.lavanguardia.com/img/horoscopo/ico-geminis.png",
  Cáncer: "https://rsc.lavanguardia.com/img/horoscopo/ico-cancer.png",
  Leo: "https://rsc.lavanguardia.com/img/horoscopo/ico-leo.png",
  Virgo: "https://rsc.lavanguardia.com/img/horoscopo/ico-virgo.png",
  Libra: "https://rsc.lavanguardia.com/img/horoscopo/ico-libra.png",
  Escorpio: "https://rsc.lavanguardia.com/img/horoscopo/ico-escorpio.png",
  Sagitario: "https://rsc.lavanguardia.com/img/horoscopo/ico-sagitario.png",
  Capricornio: "https://rsc.lavanguardia.com/img/horoscopo/ico-capricornio.png",
};

const Horoscopo = () => {
  //estados que se crean para guardar los datos del usuario
  const [nombre, setNombre] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [horoscopoData, setHoroscopoData] = useState(null);
  // si no hay fecha de nacimiento, se muestra una alerta, solo cuando se da click en el boton horoscopo
  //funcion para calcular el signo zodiacal basado en la fecha de nacimiento
  const calcularSigno = () => {
    if (!fechaNacimiento) {
      alert("ingresa fecha de nacimiento");
      return;
    }
    //se obtiene el dia y mes de la fecha de nacimiento
    const fecha = new Date(fechaNacimiento);
    const dia = fecha.getDate();
    const mes = fecha.getMonth() + 1;

    // se establece el signo zodiacal y el mensaje inventado
    let nombreSigno = "";
    let resultadoMensaje = "";

    if ((mes === 1 && dia >= 20) || (mes === 2 && dia <= 18)) {
      nombreSigno = "Acuario";
      resultadoMensaje =
        "Signo de aire, esto hace que seas muy sociable y te den ganas de ayudar a los demas, invitar caguamas a los demas y asi";
    } else if ((mes === 2 && dia >= 19) || (mes === 3 && dia <= 20)) {
      nombreSigno = "Piscis";
      resultadoMensaje =
        "Signo de agua, tu eres muy sensible y empatico, siempre estas al pendiente de los demas.";
    } else if ((mes === 3 && dia >= 21) || (mes === 4 && dia <= 19)) {
      nombreSigno = "Aries";
      resultadoMensaje =
        "Signo de fuego, estas que ardes bb, eres muy apasionado y lleno de energia.";
    } else if ((mes === 4 && dia >= 20) || (mes === 5 && dia <= 20)) {
      nombreSigno = "Tauro";
      resultadoMensaje =
        "Signo de tierra, te gusta comer tierra, pero sigues siendo estable y confiable.";
    } else if ((mes === 5 && dia >= 21) || (mes === 6 && dia <= 20)) {
      nombreSigno = "Géminis";
      resultadoMensaje =
        "Signo de azabache, creo que es verde, pero bueno, eres muy versatil y comunicativo.";
    } else if ((mes === 6 && dia >= 21) || (mes === 7 && dia <= 22)) {
      nombreSigno = "Cáncer";
      resultadoMensaje =
        "Signo de... la fortuna, sueles ser muy protector y emocional.";
    } else if ((mes === 7 && dia >= 23) || (mes === 8 && dia <= 22)) {
      nombreSigno = "Leo";
      resultadoMensaje =
        "Signo de poder, el mas chido de todos, eres muy valiente y generoso, lo cual te hace mejor a los demas";
    } else if ((mes === 8 && dia >= 23) || (mes === 9 && dia <= 22)) {
      nombreSigno = "Virgo";
      resultadoMensaje =
        "Signo de la apuesta, apuestas a todo, eres muy analitico y detallista.";
    } else if ((mes === 9 && dia >= 23) || (mes === 10 && dia <= 22)) {
      nombreSigno = "Libra";
      resultadoMensaje = "Signo de la justicia,  eres muy equilibrado y justo.";
    } else if ((mes === 10 && dia >= 23) || (mes === 11 && dia <= 21)) {
      nombreSigno = "Escorpio";
      resultadoMensaje =
        "Signo de veneno,  te gusta el drama, eres muy apasionado y determinado.";
    } else if ((mes === 11 && dia >= 22) || (mes === 12 && dia <= 21)) {
      nombreSigno = "Sagitario";
      resultadoMensaje =
        "Signo de arco, a todo lo que le apuntas, le das, eres muy optimista y aventurero.";
    } else if ((mes === 12 && dia >= 22) || (mes === 1 && dia <= 19)) {
      nombreSigno = "Capricornio";
      resultadoMensaje =
        "Signo del cabrito, te gustan las cabritas, eres muy disciplinado y responsable.";
    }

    const imagenUrl = signoImages[nombreSigno];

    setHoroscopoData({
      nombre: nombre,
      signo: resultadoMensaje,
      mensaje: `Hola ${nombre}, tu signo zodiacal es ${nombreSigno}`,
      imagenUrl: imagenUrl,
    });
  };

  return (
    <div className="horoscopo-container">
      <div className="input-container">
        <h2>Horóscopo</h2>
        <div className="form-group">
          <label htmlFor="nombre">Nombre:</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Escribe tu nombre"
          />
        </div>
        <div className="form-group">
          <label htmlFor="fecha">Fecha de Nacimiento:</label>
          <input
            type="date"
            id="fecha"
            value={fechaNacimiento}
            onChange={(e) => setFechaNacimiento(e.target.value)}
          />
        </div>
        <button onClick={calcularSigno}>Horoscopo</button>
      </div>

      <div className="result-container">
        {horoscopoData ? (
          <>
            <img
              src={horoscopoData.imagenUrl}
              alt="Signo Zodiacal"
              className="signo-image"
            />
            <p className="agradecimiento-text">{horoscopoData.mensaje}</p>
            <br></br>
            <p className="horoscopo-text">{horoscopoData.signo}</p>
          </>
        ) : (
          <p>Ingresa datos para ver tu horóscopo.</p>
        )}
      </div>
    </div>
  );
};

export default Horoscopo;
