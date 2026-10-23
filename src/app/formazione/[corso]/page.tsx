import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import WhatsAppButton from '@/components/WhatsAppButton';
import { courses, corsoDaSlug, slugCorso, type Level } from '@/data/corsi';

// Una pagina per ogni corso istruttore, con i tre livelli scritti per intero
// (niente contenuti che compaiono solo al clic: Google e le AI li leggono dal
// sorgente). Il testo viene solo da src/data/corsi.ts, lo stesso della pagina
// Formazione: nessuna informazione nuova.

const SITE_URL = 'https://iktaworld.com';
const WHATSAPP = '+393341989193';
// .section > .container centra ogni h2/h3: dentro le schede dei livelli si torna a sinistra.
const SINISTRA = { textAlign: 'left' as const };
// Il nome della disciplina non si spezza a fine riga ("Kick / Boxing").
const unito = (t: string) => t.replace(/ /g, '\u00A0');

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ corso: slugCorso(c.discipline) }));
}

type Props = { params: Promise<{ corso: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { corso } = await params;
  const c = corsoDaSlug(corso);
  if (!c) return {};
  const url = `/formazione/${corso}`;
  const description = `Corso istruttore di ${c.discipline} IKTA in FAD online: tre livelli (Allenatore, Istruttore, Maestro), programma completo, diplomi e iscrizione all'albo federale.`;
  return {
    alternates: { canonical: url },
    title: `Corso Istruttore ${c.discipline} online`,
    description,
    openGraph: { title: `Corso Istruttore ${c.discipline} | IKTA`, description, url: SITE_URL + url, type: 'website', locale: 'it_IT' },
  };
}

function Livello({ level, color }: { level: Level; color: string }) {
  return (
    <article style={{ borderLeft: `4px solid ${color}` }} className="bg-white rounded-xl shadow-md border border-gray-200 p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900" style={SINISTRA}>{level.name}</h2>
        <span className="text-xl font-bold" style={{ color }}>&euro;{level.price}</span>
      </div>
      <p className="text-gray-600 leading-relaxed mb-8">{level.description}</p>

      <h3 className="font-semibold text-gray-800 mb-3" style={SINISTRA}>Didattica</h3>
      <ul className="space-y-2 mb-8">
        {level.didattica.map((item, i) => (
          <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: color }} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <h3 className="font-semibold text-gray-800 mb-3" style={SINISTRA}>Percorso Formativo ({level.modules.length} Moduli)</h3>
      <div className="space-y-3 mb-8">
        {level.modules.map((mod, i) => (
          <details key={i} className="bg-gray-50 rounded-lg overflow-hidden group">
            <summary className="cursor-pointer text-sm font-medium text-gray-800 hover:bg-gray-100 transition-colors" style={{ padding: '12px 16px' }}>
              {mod.title}
            </summary>
            <ul className="space-y-2" style={{ padding: '0 16px 12px' }}>
              {mod.topics.map((topic, j) => (
                <li key={j} className="text-sm text-gray-600 flex items-baseline gap-2">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 relative top-[-1px]" style={{ backgroundColor: color }} aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>

      <h3 className="font-semibold text-gray-800 mb-3" style={SINISTRA}>Competenze Acquisite</h3>
      <ul className="space-y-2 mb-8">
        {level.competenze.map((item, i) => (
          <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
            <svg className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color }} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
            {item}
          </li>
        ))}
      </ul>

      <h3 className="font-semibold text-gray-800 mb-3" style={SINISTRA}>Diplomi e Certificazioni</h3>
      <ul className="space-y-2 mb-8">
        {level.diplomi.map((item, i) => (
          <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: color }} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      {level.collaborazioni.length > 0 && (
        <>
          <h3 className="font-semibold text-gray-800 mb-3" style={SINISTRA}>Collaborazioni</h3>
          <ul className="space-y-2 mb-8">
            {level.collaborazioni.map((item, i) => (
              <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: color }} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}

export default async function CorsoPage({ params }: Props) {
  const { corso } = await params;
  const c = corsoDaSlug(corso);
  if (!c) notFound();
  const url = `${SITE_URL}/formazione/${corso}`;
  const messaggio = `Salve, volevo chiedere delle informazioni sul corso istruttore di ${c.discipline}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...c.levels.map((lvl) => ({
        '@type': 'Course',
        name: `Corso Istruttore ${c.discipline} - ${lvl.name}`,
        description: lvl.description,
        url,
        provider: { '@type': 'SportsOrganization', name: 'IKTA - Intercontinental Kick Thai Boxing Association', url: SITE_URL },
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online' },
        offers: { '@type': 'Offer', price: lvl.price, priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url },
        educationalCredentialAwarded: lvl.diplomi.join('; '),
      })),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Formazione', item: `${SITE_URL}/formazione` },
          { '@type': 'ListItem', position: 3, name: `Corso Istruttore ${c.discipline}`, item: url },
        ],
      },
    ],
  };

  const altri = courses.filter((x) => x.discipline !== c.discipline);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="section pt-28 md:pt-32">
        <div className="container mx-auto px-4">
          <nav aria-label="Percorso" className="max-w-4xl mx-auto mb-8 text-sm text-gray-500">
            <Link href="/formazione" className="hover:underline">Formazione</Link>
            <span aria-hidden="true"> / </span>
            <span>Corso Istruttore {c.discipline}</span>
          </nav>

          <div className="text-center mb-12">
            <span className="eyebrow">Formazione certificata</span>
            <h1 className="mt-2" style={{ textWrap: 'balance' }}>Corso Istruttore {unito(c.discipline)}</h1>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mt-4">
              Tre livelli (Allenatore, Istruttore, Maestro), formato FAD online disponibile 24/7. Diploma riconosciuto e iscrizione all&apos;albo&nbsp;federale.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP.replace('+', '')}?text=${encodeURIComponent(messaggio)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8 inline-flex"
            >
              Vorrei informazioni
            </a>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {c.levels.map((lvl) => (
              <Livello key={lvl.name} level={lvl} color={c.color} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span className="eyebrow">Formazione</span>
            <h2 className="mt-2">Gli altri corsi istruttore</h2>
          </div>
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
            {altri.map((x) => (
              <Link
                key={x.discipline}
                href={`/formazione/${slugCorso(x.discipline)}`}
                className="rounded-2xl text-white transition-all duration-300 hover:scale-[1.01]"
                style={{ background: x.gradient, padding: '20px 24px' }}
              >
                <span className="text-xs font-semibold uppercase tracking-widest opacity-70">Corso Istruttore</span>
                <span className="block text-xl font-bold mt-1">{x.discipline}</span>
                <span className="block text-white/70 text-sm mt-1">{x.levels.length} livelli formativi · FAD Online</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppButton phone={WHATSAPP} message={messaggio} />
    </>
  );
}
