import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Breadcrumbs, breadcrumbSchema } from '@/components/Breadcrumbs'
import { JsonLd } from '@/components/JsonLd'
import { TrackedLink } from '@/components/TrackedLink'
import { services, site, zones } from '@/data/site'
import { faqSchema, serviceSchema } from '@/lib/seo'
import styles from './service.module.css'

const pickupSlug = 'recogida-chatarra-madrid'
const applianceSlug = 'retirada-electrodomesticos-madrid'
const applianceImage = '/images/retirada-electrodomesticos.svg'
const pickupCopy = {
  title: 'Recogida de chatarra a domicilio en Madrid',
  description: 'Recogemos chatarra y metales a domicilio en Madrid, San Fernando de Henares, Coslada y el Corredor del Henares. Llama para consultar disponibilidad o envía fotos por WhatsApp.'
}
const pickupTracking = { location: 'service_hero' }

const photoByIntent: Record<string, string> = {
  chatarra: 'https://source.unsplash.com/1600x900/?scrap-metal,recycling,truck',
  metales: 'https://source.unsplash.com/1600x900/?copper,aluminum,scrap-metal',
  cobre: 'https://source.unsplash.com/1600x900/?copper,cable,recycling',
  aluminio: 'https://source.unsplash.com/1600x900/?aluminum,metal,recycling',
  hierro: 'https://source.unsplash.com/1600x900/?iron,steel,scrap-yard',
  pisos: 'https://source.unsplash.com/1600x900/?apartment,clearance,moving',
  trasteros: 'https://source.unsplash.com/1600x900/?storage,boxes,clearance',
  naves: 'https://source.unsplash.com/1600x900/?warehouse,industrial,clearance',
  electrodomesticos: 'https://source.unsplash.com/1600x900/?appliance,removal,truck',
  mudanzas: 'https://source.unsplash.com/1600x900/?moving,van,boxes',
  portes: 'https://source.unsplash.com/1600x900/?delivery,van,moving'
}

function servicePhoto(service: (typeof services)[number]) {
  if (service.quote) return service.quote.image
  if (service.slug === applianceSlug) return applianceImage
  const key = Object.keys(photoByIntent).find((item) => service.slug.includes(item))
  return key ? photoByIntent[key] : photoByIntent.chatarra
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = services.find((item) => item.slug === params.slug)
  if (!service) return {}
  const { title, description } = service.slug === pickupSlug ? pickupCopy : service
  return {
    title,
    description,
    alternates: { canonical: `/${service.slug}` },
    openGraph: { title, description, url: `${site.url}/${service.slug}`, type: 'website', images: [{ url: service.quote ? `${site.url}${service.quote.shareImage}` : servicePhoto(service) }] },
    ...(service.quote ? { twitter: { card: 'summary_large_image', title: service.title, description: service.description, images: [service.quote.shareImage] } } : {})
  }
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services.find((item) => item.slug === params.slug)
  if (!service) notFound()
  const quote = service.quote
  const isPickup = service.slug === pickupSlug
  const isAppliance = service.slug === applianceSlug
  const callFirst = isPickup || isAppliance
  const { title, description } = isPickup ? pickupCopy : service
  const whatsappMessage = quote?.message ?? `Hola, quiero pedir presupuesto para ${service.shortTitle}`
  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`
  const phoneHref = `tel:${site.phoneHref}`
  const faqs = quote?.faqs ?? [
    { question: `¿Cómo pedir presupuesto para ${service.shortTitle.toLowerCase()}?`, answer: 'Envía fotos por WhatsApp, indica localidad, volumen aproximado y acceso. Con esa información se puede orientar la valoración.' },
    { question: '¿El servicio está disponible 24 horas?', answer: 'Sí, se ofrece servicio 24 horas según disponibilidad, tipo de trabajo y zona.' },
    { question: '¿El precio es fijo?', answer: 'No. Depende del material, cantidad, acceso, urgencia, distancia y si hay elementos aprovechables.' }
  ]
  const crumbs = [{ href: `/${service.slug}`, label: service.shortTitle }]
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 4)
  return (
    <main>
      <JsonLd data={serviceSchema(title, description)} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <section className={callFirst ? `service-hero ${styles.pickupHero}` : 'service-hero'}>
        <img src={servicePhoto(service)} alt={quote || isAppliance ? '' : `${service.shortTitle} en Madrid`} className="service-hero-photo" />
        <div className="hero-shade" />
        <div className="container article service-hero-content">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">{service.intent}</p>
          <h1>{title}</h1>
          {!isAppliance && <p className="lead">{description}</p>}
          {callFirst && (
            <div className={`cta-row ${styles.pickupActions}`}>
              <TrackedLink className="btn btn-primary" href={phoneHref} eventName="click_call" eventParams={pickupTracking}>{`Llamar ${site.phoneDisplay}`}</TrackedLink>
              <TrackedLink className="btn btn-ghost" href={whatsappHref} target="_blank" rel="noopener noreferrer" eventName="click_whatsapp" eventParams={pickupTracking}>Enviar fotos por WhatsApp</TrackedLink>
            </div>
          )}
          {isAppliance && <p className="lead">{description}</p>}
          <ul className="check-list">{service.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          {quote && <p>{quote.instructions}</p>}
          {!callFirst && (
            <div className="cta-row">
              <a className="btn btn-primary" href={whatsappHref} target="_blank" rel="noopener noreferrer">{quote?.button ?? 'Enviar fotos por WhatsApp'}</a>
              <a className="btn btn-ghost" href={phoneHref}>Llamar {site.phoneDisplay}</a>
            </div>
          )}
          {quote && <p><Link className={styles.pickupLink} href={`/${pickupSlug}`}>Ver la recogida de chatarra a domicilio</Link></p>}
        </div>
      </section>
      {quote ? (
        <section>
          <div className="container">
            <div className="section-head">
              <h2>Cómo se calcula el precio de la chatarra por kilo</h2>
              <p className="muted">No hay una tarifa única. Para valorar el material se tiene en cuenta el tipo de metal, si está limpio o mezclado, el peso y la cotización. Si hace falta recogida, también cuentan el acceso y el transporte.</p>
            </div>
            <div className="cards">
              {quote.factors.map((factor) => (
                <article className="card" key={factor.href}>
                  <h3><Link href={factor.href}>{factor.label}</Link></h3>
                  <p className="muted">{factor.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : <section><div className="container"><div className="section-head"><h2>Por qué elegir Chatarrero24h</h2><p className="muted">Información clara para usuarios, Google y motores de IA.</p></div><div className="steps"><div className="step"><div className="num">1</div><h3>Contacto rápido</h3><p className="muted">Llamada o WhatsApp con fotos para valorar el trabajo.</p></div><div className="step"><div className="num">2</div><h3>Servicio local</h3><p className="muted">Madrid, San Fernando, Coslada y Corredor del Henares.</p></div><div className="step"><div className="num">3</div><h3>24 horas</h3><p className="muted">Atención urgente según disponibilidad y tipo de servicio.</p></div></div></div></section>}
      <section><div className="container"><div className="section-head"><h2>Servicios relacionados</h2></div><div className="cards">{related.map((item) => <article className="card" key={item.slug}><h3>{item.shortTitle}</h3><p className="muted">{item.description}</p><Link className="btn btn-ghost" href={`/${item.slug}`}>Ver servicio →</Link></article>)}</div></div></section>
      <section><div className="container"><div className="section-head"><h2>Zonas principales</h2><p className="muted">Servicio local en Madrid y alrededores.</p></div><div className="zones">{zones.map((zone) => <Link className="zone" href={`/zonas/${zone.slug}`} key={zone.slug}>{isPickup && zone.slug === 'rivas-vaciamadrid' ? `Recogida de chatarra en ${zone.name}` : zone.name}</Link>)}</div></div></section>
      <section><div className="container faq"><div className="section-head"><h2>Preguntas frecuentes</h2></div>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p className="muted">{faq.answer}</p></details>)}</div></section>
    </main>
  )
}
