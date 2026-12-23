/**
 * CALENDARIO DE EVENTOS
 * =====================
 * Única lista que hay que editar para agregar, quitar o actualizar un evento.
 * La página los ordena sola por fecha.
 *
 * - `inicio` / `fin`: fechas AAAA-MM-DD, solo cuando el organizador ya las
 *   informó. Con ellas el evento aparece en la lista principal.
 * - `estimado`: si aún no hay fecha, el período tentativo. El evento aparece
 *   en «Fecha por definir».
 * - `enlaces` (opcional): inscripción, boletín, reglamento, etc. Los archivos de
 *   Drive deben estar compartidos como «cualquier persona con el enlace».
 * - `club`: `id` del club organizador en ./clubes.ts. Sin club, organiza HEMA Chile.
 */
interface Texto {
  es: string
  en: string
}

interface EventoBase {
  nombre: string
  detalle?: Texto
  lugar?: string
  /** Horario, p. ej. «10:00–19:00». */
  horario?: string
  club?: string
  /** Enlaces del evento: inscripción (destacado), bases, reglamento, etc. */
  enlaces?: { texto: Texto; url: string; destacado?: boolean }[]
}

export interface EventoConFecha extends EventoBase {
  inicio: string
  fin: string
}

export interface EventoPorDefinir extends EventoBase {
  estimado: Texto
}

export const ANIO_CALENDARIO = 2027

export const EVENTOS: EventoConFecha[] = [
  {
    nombre: 'Südlicher FechtsChile',
    detalle: { es: 'Torneo abierto', en: 'Open tournament' },
    inicio: '2027-01-09',
    fin: '2027-01-10',
    lugar: 'Puerto Montt',
    club: 'puertomontt',
    enlaces: [
      {
        texto: { es: 'Inscripción hasta el 31 de diciembre', en: 'Registration until 31 December' },
        url: 'https://docs.google.com/forms/d/e/1FAIpQLSekqUrmrdaL-UIsgd6SlgmmdztYRJLYNddeR9VUDdN3T1AjKw/viewform',
        destacado: true,
      },
      {
        texto: { es: 'Boletín informativo', en: 'Information bulletin' },
        url: 'https://drive.google.com/file/d/19OW8I5dG0_07aeoqJBjVAKftVtoMnzZv/view',
      },
      {
        texto: { es: 'Reglamento', en: 'Rules' },
        url: 'https://drive.google.com/file/d/10Y2I5sxDVwJDGN2kLNPIgJkD8rWO15hM/view',
      },
    ],
  },
  {
    nombre: 'Summer Fechten',
    detalle: {
      es: 'Talleres, charlas y juegos de armas',
      en: 'Workshops, talks and weapon games',
    },
    inicio: '2027-02-27',
    fin: '2027-02-28',
    horario: '10:00–19:00',
    lugar: 'Mercado Puerto, Valparaíso',
    club: 'virtus',
  },
  {
    nombre: 'FechtsChile',
    detalle: { es: 'Torneo abierto', en: 'Open tournament' },
    inicio: '2027-06-26',
    fin: '2027-06-27',
    lugar: 'Santiago',
    club: 'aehch',
  },
  {
    nombre: 'Dunas en Duelo',
    detalle: { es: 'Torneo abierto', en: 'Open tournament' },
    inicio: '2027-10-09',
    fin: '2027-10-10',
    lugar: 'Copiapó',
    club: 'atacama',
  },
  {
    nombre: 'Blitz und Schatten',
    detalle: { es: 'Torneo abierto', en: 'Open tournament' },
    inicio: '2027-11-06',
    fin: '2027-11-07',
    lugar: 'Valdivia',
    club: 'valdivia',
  },
].sort((a, b) => a.inicio.localeCompare(b.inicio))

export const EVENTOS_POR_DEFINIR: EventoPorDefinir[] = [
  {
    nombre: 'Torneo de Novatos',
    estimado: { es: 'Marzo o abril', en: 'March or April' },
    lugar: 'Copiapó',
    club: 'atacama',
  },
  {
    nombre: 'CAMO',
    detalle: { es: '10 años de HEMA Chile', en: '10 years of HEMA Chile' },
    estimado: { es: 'Mayo o agosto', en: 'May or August' },
    lugar: 'Valparaíso',
  },
]
