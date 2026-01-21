const ap1 = Vue.createApp({
  data() {
    return {
      // Bienvenida
      nombre: '',
      iniciado: false,

      // Test
      preguntaActual: 0,
      respuestaSeleccionada: null,
      puntaje: 0,
      finalizado: false,

      preguntas: [
        {
          texto: '¿Qué prefieres hacer en tu tiempo libre?',
          opciones: [
            { texto: 'Leer', imagen: 'imagenes/leer.png', puntos: 1 },
            { texto: 'Salir a un bar', imagen: 'imagenes/bar.png', puntos: 3 },
            { texto: 'Ver Peliculas', imagen: 'imagenes/peliculas.webp', puntos: 1 },
            { texto: 'Salir a la calle con amigos', imagen: 'imagenes/calle.webp', puntos: 3 }
          ]
        },
        {
          texto: '¿Qué ambiente prefieres?',
          opciones: [
            { texto: 'Tranquilo', imagen: 'imagenes/tranquilo.jpg', puntos: 1 },
            { texto: 'Andar de chapulin', imagen: 'imagenes/chapulin.jpg', puntos: 3 },
            { texto: 'Al aire libre', imagen: 'imagenes/aire libre.webp', puntos: 1 },
            { texto: 'Platicar con vari@s', imagen: 'imagenes/platicar.jpg', puntos: 3 }
          ]
        },
         {
          texto: '¿Qué haces en una fiesta?',
          opciones: [
            { texto: 'Solo comer', imagen: 'imagenes/comer.jpg', puntos: 1 },
            { texto: 'Pedir numeros a divorciadas', imagen: 'imagenes/pedir.jpg', puntos: 3 },
            { texto: 'Ver como bailan', imagen: 'imagenes/bailar.jpg', puntos: 1 },
            { texto: 'Sacar a bailar a la novia de tu amigo', imagen: 'imagenes/bailar1.jpg', puntos: 3 }

          ]
        }
      ]
    }
  },

  methods: {
    iniciar() {
      this.iniciado = true;
    },

    siguiente() {
      this.puntaje += this.respuestaSeleccionada;
      this.respuestaSeleccionada = null;

      if (this.preguntaActual < this.preguntas.length - 1) {
        this.preguntaActual++;
      } else {
        this.finalizado = true;
      }
    }
  }
});
