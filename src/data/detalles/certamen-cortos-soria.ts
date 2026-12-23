import type { Detalle, Figura } from '../projects'

const base = '/img/proyectos/certamen-cortos-soria'

const fig = (
  archivo: string,
  ancho: number,
  alto: number,
  alt: string,
  pie?: string,
): Figura => ({ src: `${base}/${archivo}.webp`, ancho, alto, alt, pie })

export const detalleCertamenCortosSoria: Detalle = {
  descripcion: [
    'Propuesta de cartel para el XXVIII Certamen Internacional de Cortos «Ciudad de Soria» (del 7 al 22 de noviembre de 2026), presentada al concurso convocado para elegir su imagen.',
    'Dos personajes ilustrados, un tucán y una jaguar, bailan bajo el cono de luz de un proyector sobre un fondo naranja. El dobladillo del vestido de ella imita una tira de película, un guiño al cine que da nombre al certamen.',
    'Con colores cálidos y un tono festivo, la propuesta busca acercar el cine a todos los públicos.', // revisa
  ],
  datos: [
    {
      clave: 'Asignatura',
      valor: 'Procesos, Técnicas y Recursos en Ilustración y Diseño Gráfico',
    },
    { clave: 'Estado', valor: 'Presentado a concurso' },
    { clave: 'Entregables', valor: 'Cartel vertical ilustrado' },
  ],
  secciones: [
    {
      titulo: 'Contexto',
      texto: [
        'Cartel pensado para la 28.ª edición del certamen, con el nombre, las fechas y los logotipos de las instituciones organizadoras (Soria 2030, Junta de Castilla y León y Ayuntamiento de Soria).',
      ],
    },
    {
      titulo: 'Concepto e ilustración',
      texto: [
        'Los personajes antropomorfos dan al cartel un aire cercano, humorístico y festivo. El tucán, con la camisa abierta, y la jaguar, con vestido de volantes y una flor en el pelo, posan como si bailaran en el centro de un escenario. El cono de luz recuerda al haz de un proyector y dirige la mirada hacia ellos.', // revisa
      ],
      filas: [
        [
          fig(
            '01-cartel',
            595,
            841,
            'Cartel naranja con un tucán y una jaguar vestidos de gala bailando bajo un cono de luz',
            'Propuesta de cartel',
          ),
        ],
      ],
    },
    {
      titulo: 'Color y composición',
      texto: [
        'Un fondo naranja cálido, un cono de luz crema y toques de amarillo, rojo y azul marino. La paleta limitada da unidad a la ilustración y hace que los personajes destaquen. La composición es simétrica y centrada, con los personajes en el punto de mayor luz.',
      ],
      colores: [
        { nombre: 'Naranja', hex: '#D6692F', rol: 'principal' },
        { nombre: 'Crema', hex: '#F4E7C4', rol: 'principal' },
        { nombre: 'Azul marino', hex: '#303958', rol: 'principal' },
        { nombre: 'Amarillo', hex: '#F7C516', rol: 'secundario' },
        { nombre: 'Rojo', hex: '#C62B3B', rol: 'secundario' },
      ],
    },
    {
      titulo: 'Tipografía y jerarquía',
      texto: [
        'El título, en mayúsculas crema de gran tamaño, ocupa la parte superior. Debajo, el nombre del certamen y las fechas en azul marino, separados por una línea vertical. Los logotipos institucionales se alinean en una franja inferior.',
      ],
    },
  ],
}