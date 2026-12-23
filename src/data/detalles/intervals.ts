import type { Detalle, Figura } from '../projects'

const base = '/img/proyectos/intervals'

const fig = (
  archivo: string,
  ancho: number,
  alto: number,
  alt: string,
  pie?: string,
): Figura => ({ src: `${base}/${archivo}.webp`, ancho, alto, alt, pie })

export const detalleIntervals: Detalle = {
  descripcion: [
    'Dos carteles para Intervals 2025, en el Centre del Carme Cultura Contemporània (València): uno para un festival de danza contemporánea y otro para una muestra de arte digital en la pinacoteca, del 23 de abril al 15 de mayo.',
    'El reto era que dos propuestas muy distintas se reconocieran como parte del mismo festival. Para lograrlo mantuve el mismo sistema tipográfico y la misma jerarquía en los dos carteles y dejé que fuera la imagen la que cambiara el mensaje.',
    'El primero habla de pausa, silencio y cuerpo en reposo; el segundo, del diálogo entre la tradición pictórica y las nuevas tecnologías.',
  ],
  datos: [
    { clave: 'Asignatura', valor: 'Elementos del Diseño · curso 2025-2026' },
    { clave: 'Tipo', valor: 'Proyecto académico' },
    { clave: 'Entregables', valor: 'Dos carteles verticales' },
    // { clave: 'Imágenes', valor: 'Añade aquí la procedencia de la fotografía y de la pintura' },
  ],
  secciones: [
    {
      titulo: 'Contexto',
      texto: [
        'El ejercicio planteaba dos carteles para Intervals 2025, con dos programas diferentes: un festival de danza contemporánea y una propuesta de arte digital dentro de la pinacoteca del centro. Ambos debían reconocerse como parte de un mismo festival y, a la vez, transmitir su propia personalidad.',
      ],
    },
    {
      titulo: 'Un mismo sistema, dos mensajes',
      texto: [
        'Los dos carteles comparten estructura: el título «Intervals 2025» arriba, el subtítulo del programa, el nombre del centro, las fechas y, en la parte inferior, la dirección, la web y los logotipos institucionales. La misma tipografía sans serif y la misma jerarquía los unen.',
        'Lo que cambia es la imagen, y con ella todo el tono. Una fotografía tratada en blanco y negro con mucho espacio vacío transmite calma y contemplación; una pintura clásica sobre fondo oscuro transmite solemnidad y misterio. Con el mismo sistema, la elección de la imagen decide qué siente quien mira el cartel.',
      ],
      filas: [
        [
          fig(
            '01-cartel-danza',
            843,
            1192,
            'Cartel gris de Intervals 2025 con una bailarina tumbada en el suelo y mucho espacio vacío',
            'Cartel 1 · Festival de danza contemporánea',
          ),
          fig(
            '02-cartel-pinacoteca',
            842,
            1192,
            'Cartel oscuro de Intervals 2025 con una pintura clásica de un cordero dormido',
            'Cartel 2 · Arte digital en la pinacoteca',
          ),
        ],
      ],
    },
    {
      titulo: 'Cartel 1 · Danza contemporánea',
      texto: [
        'Una estética minimalista y reflexiva, centrada en la pausa más que en el movimiento. La composición equilibrada y el uso del espacio negativo sitúan al cuerpo en reposo como el verdadero protagonista del «intervalo».',
        'La sobriedad de la tipografía y la gama de grises transmiten serenidad, modernidad y sensibilidad artística. El texto se agrupa a la izquierda y los logotipos en una columna lateral para dejar libre el centro del cartel.',
      ],
    },
    {
      titulo: 'Cartel 2 · Arte digital en la pinacoteca',
      texto: [
        'Un contraste visual deliberado: una imagen clásica y pictórica, que remite a la tradición de los grandes maestros, anuncia arte digital dentro de una pinacoteca. Se crea así un diálogo entre el pasado y las nuevas tecnologías y se subraya la idea de que el arte es un continuo en constante evolución.',
        'La tipografía moderna y la composición limpia rompen la solemnidad del lienzo tradicional e invitan a una experiencia híbrida. El título y los datos se reparten arriba y abajo para dejar todo el protagonismo a la pintura.',
      ],
    },
  ],
}