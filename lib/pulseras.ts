export type Pulsera = {
  slug: string
  nombre: string
  lema: string
  imagen: string
  color: string
  chakra: string
  origen: string
  descripcion: string
  propiedades: string[]
  beneficios: string[]
  afirmacion: string
}

export const pulseras: Pulsera[] = [
  {
    slug: 'amatista',
    nombre: 'Amatista',
    lema: 'Calma · Intuición · Protección',
    imagen: '/pulseras/amatista.png',
    color: 'oklch(0.65 0.15 305)',
    chakra: 'Corona y Tercer Ojo',
    origen: 'Brasil · Uruguay',
    descripcion:
      'La amatista es la piedra de la serenidad espiritual. Calma la mente, disuelve la ansiedad y potencia la intuición, creando un escudo protector alrededor de quien la porta.',
    propiedades: [
      'Equilibra la mente y las emociones',
      'Favorece el sueño profundo y reparador',
      'Eleva la conexión espiritual',
    ],
    beneficios: ['Paz mental', 'Claridad', 'Protección psíquica', 'Descanso'],
    afirmacion: 'Mi mente está en calma y mi espíritu en equilibrio.',
  },
  {
    slug: 'cuarzo-rosa',
    nombre: 'Cuarzo Rosa',
    lema: 'Amor · Ternura · Sanación',
    imagen: '/pulseras/cuarzo-rosa.png',
    color: 'oklch(0.8 0.09 15)',
    chakra: 'Corazón',
    origen: 'Madagascar · Brasil',
    descripcion:
      'Conocida como la piedra del amor incondicional, el cuarzo rosa abre el corazón, sana heridas emocionales y atrae relaciones armoniosas basadas en el respeto y la ternura.',
    propiedades: [
      'Fomenta el amor propio y la autoestima',
      'Sana penas y heridas del corazón',
      'Atrae relaciones sanas',
    ],
    beneficios: ['Amor propio', 'Compasión', 'Armonía', 'Sanación emocional'],
    afirmacion: 'Me amo y merezco recibir amor puro.',
  },
  {
    slug: 'ojo-de-tigre',
    nombre: 'Ojo de Tigre',
    lema: 'Fuerza · Valor · Enfoque',
    imagen: '/pulseras/ojo-de-tigre.png',
    color: 'oklch(0.62 0.11 65)',
    chakra: 'Plexo Solar',
    origen: 'Sudáfrica · Australia',
    descripcion:
      'El ojo de tigre otorga coraje, confianza y determinación. Es una piedra de protección que aleja las malas energías y ayuda a tomar decisiones con firmeza y claridad.',
    propiedades: [
      'Aumenta la confianza y la voluntad',
      'Protege de energías negativas',
      'Mejora la concentración y el enfoque',
    ],
    beneficios: ['Coraje', 'Protección', 'Determinación', 'Estabilidad'],
    afirmacion: 'Soy fuerte, valiente y dueño de mi camino.',
  },
  {
    slug: 'turmalina-negra',
    nombre: 'Turmalina Negra',
    lema: 'Escudo · Limpieza · Anclaje',
    imagen: '/pulseras/turmalina-negra.png',
    color: 'oklch(0.35 0.01 60)',
    chakra: 'Raíz',
    origen: 'Brasil · África',
    descripcion:
      'La gran protectora. La turmalina negra absorbe y transmuta las energías densas, crea un escudo frente a la negatividad y ancla firmemente a la tierra.',
    propiedades: [
      'Bloquea energías negativas y envidias',
      'Protege de la contaminación electromagnética',
      'Aporta seguridad y anclaje',
    ],
    beneficios: ['Protección', 'Limpieza', 'Anclaje', 'Seguridad'],
    afirmacion: 'Estoy protegido y firmemente anclado a la tierra.',
  },
  {
    slug: 'obsidiana',
    nombre: 'Obsidiana',
    lema: 'Verdad · Corte · Purificación',
    imagen: '/pulseras/obsidiana.png',
    color: 'oklch(0.28 0.005 60)',
    chakra: 'Raíz',
    origen: 'México · Islandia',
    descripcion:
      'Espejo del alma, la obsidiana revela verdades ocultas y corta ataduras energéticas. Purifica el ambiente y protege frente a la negatividad y las agresiones espirituales.',
    propiedades: [
      'Corta lazos y ataduras energéticas',
      'Revela y libera bloqueos emocionales',
      'Protege del daño psíquico',
    ],
    beneficios: ['Purificación', 'Protección', 'Claridad', 'Liberación'],
    afirmacion: 'Libero lo que ya no me pertenece y avanzo ligero.',
  },
  {
    slug: 'lapislazuli',
    nombre: 'Lapislázuli',
    lema: 'Sabiduría · Verdad · Expresión',
    imagen: '/pulseras/lapislazuli.png',
    color: 'oklch(0.45 0.15 265)',
    chakra: 'Garganta y Tercer Ojo',
    origen: 'Afganistán · Chile',
    descripcion:
      'Piedra de reyes y sabios, el lapislázuli estimula la sabiduría, la verdad interior y la comunicación auténtica. Favorece la expresión honesta y la conexión con el saber superior.',
    propiedades: [
      'Potencia la comunicación y la expresión',
      'Estimula la sabiduría y el intelecto',
      'Favorece la honestidad interior',
    ],
    beneficios: ['Sabiduría', 'Verdad', 'Expresión', 'Intuición'],
    afirmacion: 'Hablo mi verdad con claridad y sabiduría.',
  },
  {
    slug: 'agata',
    nombre: 'Ágata',
    lema: 'Equilibrio · Estabilidad · Calma',
    imagen: '/pulseras/agata.png',
    color: 'oklch(0.6 0.04 60)',
    chakra: 'Raíz y Plexo Solar',
    origen: 'Brasil · India',
    descripcion:
      'El ágata armoniza cuerpo, mente y espíritu. Aporta estabilidad emocional, disuelve tensiones internas y transforma las energías negativas en calma y confianza.',
    propiedades: [
      'Equilibra las emociones',
      'Aporta estabilidad y serenidad',
      'Fortalece la confianza personal',
    ],
    beneficios: ['Equilibrio', 'Calma', 'Estabilidad', 'Confianza'],
    afirmacion: 'Estoy centrado, sereno y en equilibrio.',
  },
  {
    slug: 'jade',
    nombre: 'Jade',
    lema: 'Prosperidad · Suerte · Armonía',
    imagen: '/pulseras/jade.png',
    color: 'oklch(0.62 0.12 155)',
    chakra: 'Corazón',
    origen: 'China · Myanmar',
    descripcion:
      'Símbolo de fortuna y pureza, el jade atrae la buena suerte, la abundancia y la longevidad. Serena el corazón y promueve la armonía en todas las áreas de la vida.',
    propiedades: [
      'Atrae prosperidad y buena fortuna',
      'Serena el corazón y las emociones',
      'Promueve la salud y la longevidad',
    ],
    beneficios: ['Prosperidad', 'Suerte', 'Armonía', 'Bienestar'],
    afirmacion: 'La abundancia y la buena fortuna fluyen hacia mí.',
  },
  {
    slug: 'citrino',
    nombre: 'Citrino',
    lema: 'Abundancia · Alegría · Éxito',
    imagen: '/pulseras/citrino.png',
    color: 'oklch(0.82 0.13 90)',
    chakra: 'Plexo Solar',
    origen: 'Brasil · Bolivia',
    descripcion:
      'La piedra del sol y la abundancia. El citrino irradia energía positiva, atrae la prosperidad y el éxito, y llena de optimismo y alegría cada nuevo día.',
    propiedades: [
      'Atrae dinero, éxito y abundancia',
      'Irradia optimismo y buen ánimo',
      'Impulsa la creatividad y la acción',
    ],
    beneficios: ['Abundancia', 'Alegría', 'Éxito', 'Vitalidad'],
    afirmacion: 'Soy un imán para la prosperidad y la alegría.',
  },
  {
    slug: 'aventurina',
    nombre: 'Aventurina',
    lema: 'Oportunidad · Suerte · Calma',
    imagen: '/pulseras/aventurina.png',
    color: 'oklch(0.68 0.1 150)',
    chakra: 'Corazón',
    origen: 'India · Brasil',
    descripcion:
      'Llamada la piedra de la oportunidad, la aventurina atrae la suerte, favorece nuevos comienzos y calma la mente para tomar decisiones desde la serenidad.',
    propiedades: [
      'Atrae oportunidades y buena suerte',
      'Calma la mente y las emociones',
      'Favorece la prosperidad y el bienestar',
    ],
    beneficios: ['Suerte', 'Oportunidad', 'Calma', 'Optimismo'],
    afirmacion: 'Estoy abierto a nuevas y afortunadas oportunidades.',
  },
  {
    slug: 'pirita',
    nombre: 'Pirita',
    lema: 'Riqueza · Voluntad · Escudo',
    imagen: '/pulseras/pirita.png',
    color: 'oklch(0.78 0.09 85)',
    chakra: 'Plexo Solar',
    origen: 'España · Perú',
    descripcion:
      'El oro de los sabios. La pirita atrae la abundancia material, potencia la fuerza de voluntad y actúa como un escudo energético que protege del entorno negativo.',
    propiedades: [
      'Atrae riqueza y prosperidad',
      'Refuerza la voluntad y la acción',
      'Escudo protector de energías densas',
    ],
    beneficios: ['Riqueza', 'Voluntad', 'Protección', 'Poder'],
    afirmacion: 'Manifiesto abundancia con determinación y confianza.',
  },
  {
    slug: 'cuarzo-cristal',
    nombre: 'Cuarzo Cristal',
    lema: 'Claridad · Amplificación · Energía',
    imagen: '/pulseras/cuarzo-cristal.png',
    color: 'oklch(0.9 0.01 90)',
    chakra: 'Todos los chakras',
    origen: 'Brasil · Madagascar',
    descripcion:
      'El maestro sanador. El cuarzo cristal amplifica la energía y la intención, limpia el aura y armoniza todos los chakras. Potencia el efecto de las demás piedras.',
    propiedades: [
      'Amplifica energía e intenciones',
      'Limpia y equilibra el aura',
      'Aporta claridad mental y foco',
    ],
    beneficios: ['Claridad', 'Energía', 'Equilibrio', 'Amplificación'],
    afirmacion: 'Mi energía es clara, pura y radiante.',
  },
]
