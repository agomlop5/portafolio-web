import type { Detalle, Figura } from '../projects'

const base = '/img/proyectos/batalla-de-flors'

const fig = (
  archivo: string,
  ancho: number,
  alto: number,
  alt: string,
  pie?: string,
): Figura => ({ src: `${base}/${archivo}.webp`, ancho, alto, alt, pie })

export const detalleBatallaDeFlors: Detalle = {
  descripcion: [
    'Propuesta de cartel para la Batalla de Flors, uno de los actos tradicionales de la Gran Fira de València, que en 2026 se celebra el 29 de julio.',
    'Abandoné la figuración realista para centrarme en un grafismo geométrico y vibrante: una flor abstracta de líneas naranjas que se entrelazan con ritmo sobre un fondo púrpura de alto contraste.',
    'La tipografía robusta y de gran escala domina la parte superior y da al cartel la fuerza de un evento popular, visto desde una óptica moderna.',
  ],
  datos: [
    { clave: 'Asignatura', valor: 'Elementos del Diseño · curso 2025-2026' },
    { clave: 'Tipo', valor: 'Propuesta de cartel · proyecto académico' },
    { clave: 'Entregables', valor: 'Cartel vertical' },
  ],
  secciones: [
    {
      titulo: 'Contexto',
      texto: [
        'La Batalla de Flors es una de las citas más tradicionales de la Gran Fira de València. La propuesta busca una imagen que transmita su energía festiva desde una mirada contemporánea.',
      ],
    },
    {
      titulo: 'Concepto',
      texto: [
        'El cartel simplifica la iconografía floral hasta convertirla en un símbolo dinámico: una flor abstracta de líneas naranjas que se entrelazan rítmicamente. Sin fotografía ni dibujo realista, la imagen funciona como una marca gráfica reconocible y fácil de reproducir en distintos soportes.',
      ],
      filas: [
        [
          fig(
            '01-cartel',
            558,
            792,
            'Cartel de la Batalla de Flors con el título en blanco y una flor geométrica de líneas naranjas sobre fondo púrpura',
            'Propuesta de cartel',
          ),
        ],
      ],
    },
    {
      titulo: 'Color',
      texto: [
        'Un contraste de colores casi complementarios: naranja sobre púrpura, con el blanco reservado para la tipografía. La paleta transmite alegría y celebración y hace que el cartel destaque a distancia.',
      ],
      colores: [
        { nombre: 'Púrpura', hex: '#6C4088', rol: 'principal' },
        { nombre: 'Naranja', hex: '#FF9A00', rol: 'principal' },
        { nombre: 'Blanco', hex: '#FFFFFF', rol: 'principal' },
      ],
    },
    {
      titulo: 'Tipografía y jerarquía',
      texto: [
        'El título, en una tipografía robusta y de gran escala, ocupa la parte superior y es lo primero que se lee. Después, la fecha y el lugar en un tamaño mucho menor y, al pie, la web y los logotipos del Ajuntament de València y de Festes de València.',
      ],
    },
  ],
}