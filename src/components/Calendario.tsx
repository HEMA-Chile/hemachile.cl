import { Clock, MapPin, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { CLUBES } from '../data/clubes'
import {
  ANIO_CALENDARIO,
  EVENTOS,
  EVENTOS_POR_DEFINIR,
  type EventoConFecha,
  type EventoPorDefinir,
} from '../data/eventos'
import { Enlace, rutaClub } from '../router'
import { LogoClub } from './LogoClub'

const tarjeta =
  'rounded-2xl bg-white/90 shadow-md backdrop-blur-sm dark:bg-black/80 dark:shadow-gray-300/20'

type Idioma = 'es' | 'en'

/** Mes y día sin depender de la zona horaria del visitante. */
function mes(fecha: string, idioma: Idioma) {
  return new Intl.DateTimeFormat(idioma, { month: 'short', timeZone: 'UTC' })
    .format(new Date(`${fecha}T00:00:00Z`))
    .replace('.', '')
}
const dia = (fecha: string) => Number(fecha.slice(8))

function Datos({ evento, idioma }: { evento: EventoConFecha | EventoPorDefinir; idioma: Idioma }) {
  const { t } = useTranslation()
  const club = CLUBES.find((c) => c.id === evento.club)
  return (
    <div className="min-w-0 flex-1">
      <h3 className="text-xl font-bold">{evento.nombre}</h3>
      {evento.detalle && <p>{evento.detalle[idioma]}</p>}
      <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
        {evento.lugar && (
          <li className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden />
            {evento.lugar}
          </li>
        )}
        {evento.horario && (
          <li className="flex items-start gap-2">
            <Clock size={16} className="mt-0.5 shrink-0" aria-hidden />
            {evento.horario}
          </li>
        )}
        <li className="flex items-start gap-2">
          <Users size={16} className="mt-0.5 shrink-0" aria-hidden />
          <span>
            <span className="sr-only">{t('calendario.organiza')}: </span>
            {club ? (
              <Enlace to={rutaClub(club.id)} className="underline underline-offset-2 hover:text-[#cc2b31]">
                {club.nombre}
              </Enlace>
            ) : (
              'HEMA Chile'
            )}
          </span>
        </li>
      </ul>
      {evento.enlaces && (
        <ul className="mt-3 flex flex-wrap gap-2 text-sm">
          {evento.enlaces.map((e) => (
            <li key={e.url}>
              <a
                href={e.url}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  'inline-block rounded-xl border px-3 py-1.5 font-bold transition-colors ' +
                  (e.destacado
                    ? 'border-[#cc2b31] bg-[#cc2b31] text-white hover:bg-[#a82228]'
                    : 'border-gray-300 hover:bg-black/5 dark:border-gray-700 dark:hover:bg-white/10')
                }
              >
                {e.texto[idioma]}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Logo({ id }: { id?: string }) {
  const club = CLUBES.find((c) => c.id === id)
  return club ? (
    <LogoClub club={club} className="hidden h-20 w-20 shrink-0 object-contain sm:block" />
  ) : null
}

export function Calendario() {
  const { t, i18n } = useTranslation()
  const idioma: Idioma = i18n.language === 'en' ? 'en' : 'es'

  return (
    <main className="panel-oscuro px-6 py-8 ancho:px-12">
      <article className="mx-auto flex max-w-3xl flex-col gap-6">
        <header className="flex flex-col gap-3">
          <h1 className="text-3xl font-bold">
            {t('calendario.titulo', { anio: ANIO_CALENDARIO })}
          </h1>
          <p className="text-lg">{t('calendario.intro')}</p>
        </header>

        <ol className="flex flex-col gap-4">
          {EVENTOS.map((e) => (
            <li key={e.nombre} className={`${tarjeta} flex items-center gap-5 p-5`}>
              <time
                dateTime={e.inicio}
                className="flex w-24 shrink-0 flex-col items-center overflow-hidden rounded-xl border border-gray-300 text-center dark:border-gray-700"
              >
                <span className="w-full bg-[#cc2b31] py-1 text-sm font-bold text-white uppercase">
                  {mes(e.inicio, idioma)}
                </span>
                <span className="py-3 text-2xl font-bold whitespace-nowrap">
                  {dia(e.inicio)}–{dia(e.fin)}
                </span>
              </time>
              <Datos evento={e} idioma={idioma} />
              <Logo id={e.club} />
            </li>
          ))}
        </ol>

        <section>
          <h2 className="mb-4 text-2xl font-bold">{t('calendario.porDefinir')}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {EVENTOS_POR_DEFINIR.map((e) => (
              <li key={e.nombre} className={`${tarjeta} p-5`}>
                <p className="mb-1 text-sm font-bold text-[#cc2b31] uppercase">
                  {e.estimado[idioma]}
                </p>
                <Datos evento={e} idioma={idioma} />
              </li>
            ))}
          </ul>
        </section>

        <p className="text-sm text-gray-600 italic dark:text-gray-400">{t('calendario.nota')}</p>
      </article>
    </main>
  )
}
