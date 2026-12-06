import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { amazonSearchUrl, blogPosts } from '@/data/blog'
import { site } from '@/data/site'
import { TrackedLink } from '@/components/TrackedLink'
import { JsonLd } from '@/components/JsonLd'

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = blogPosts.find((item) => item.slug === params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.description, url: `${site.url}/blog/${post.slug}`, type: 'article' }
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((item) => item.slug === params.slug)
  if (!post) notFound()
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`
  }
  const guide = 'guide' in post ? post.guide : undefined
  if (guide) return <main>
    <JsonLd data={articleSchema} />
    <section className="hero blog-hero"><div className="container article"><p className="eyebrow">{post.category}</p><h1>{post.title}</h1><p className="lead">{post.description}</p></div></section>
    <section><article className="container article">
      <h2>{guide.heading}</h2>
      {guide.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {post.slug === 'carretilla-plegable-o-vaciado-trastero' && (
        <p>Si hay muebles pesados, escaleras o demasiados bultos para hacerlo por tu cuenta, consulta nuestro <Link href="/vaciado-pisos-madrid">servicio de vaciado y retirada de muebles en Madrid</Link> para pedir presupuesto.</p>
      )}
      <h2>Qué merece la pena comprar</h2>
      <p>Selección basada en las fichas del fabricante. Cada botón busca la referencia indicada en Amazon España: comprueba que el resultado coincide con el modelo.</p>
      <div className="cards affiliate-grid">{post.products.map((product) => {
        if (!('id' in product) || !('use' in product) || !('source' in product) || typeof product.id !== 'string' || typeof product.use !== 'string' || typeof product.source !== 'string') return null
        return <article className="card" key={product.id}>
          <h3>{product.label}</h3><p>{product.use}</p>
          <p><a href={product.source}>Ficha del fabricante</a></p>
          <p className="muted" id={'affiliate-' + product.id}><strong>Publicidad:</strong> podemos recibir una comisión si compras desde este enlace.</p>
          <TrackedLink className="btn btn-ghost" href={amazonSearchUrl(product.query)} target="_blank" rel="sponsored nofollow noopener noreferrer" aria-describedby={'affiliate-' + product.id} eventName="click_affiliate" eventParams={{ affiliate: 'amazon', product_id: product.id, location: post.slug }}>Ver en Amazon</TrackedLink>
        </article>
      })}</div>
      <h2>¿Prefieres ayuda con el vaciado?</h2>
      <p>Envía una foto general, el municipio y si hay ascensor para que Daniel pueda valorar el trabajo.</p>
      <div className="cta-row">
        <TrackedLink className="btn btn-primary" href={'tel:' + site.phoneHref} eventName="click_call" eventParams={{ location: post.slug }}>Llamar al {site.phoneDisplay}</TrackedLink>
        <TrackedLink className="btn btn-ghost" href={'https://wa.me/' + site.whatsapp} target="_blank" rel="noopener noreferrer" eventName="click_whatsapp" eventParams={{ location: post.slug }}>Pedir valoración por WhatsApp</TrackedLink>
      </div>
      <p><Link href={'/blog/' + guide.related}>{guide.relatedLabel}</Link></p>
    </article></section>
  </main>
  if (post.slug === 'cuanto-vale-el-cobre-usado-en-madrid') return <main>
    <JsonLd data={articleSchema} />
    <section className="hero"><div className="container article">
      <p className="eyebrow">{post.category}</p><h1>{post.title}</h1>
      <p className="lead">No hay un precio único por kilo. Para valorar tu cobre hace falta saber qué tipo de material tienes, cuánto pesa aproximadamente y si necesitas recogida.</p>
      <div className="cta-row">
        <TrackedLink className="btn btn-primary" href={'tel:' + site.phoneHref} eventName="click_call" eventParams={{ location: 'copper_guide' }}>Llamar al {site.phoneDisplay}</TrackedLink>
        <TrackedLink className="btn btn-ghost" href={'https://wa.me/' + site.whatsapp} target="_blank" rel="noopener noreferrer" eventName="click_whatsapp" eventParams={{ location: 'copper_guide' }}>Pedir valoración por WhatsApp</TrackedLink>
      </div>
    </div></section>
    <section><article className="container article">
      <h2>Qué cambia el precio del cobre usado</h2>
      <ul>
        <li><strong>Cobre limpio:</strong> identifica si son tubos, pletinas o cable desnudo. Indica si hay pintura, soldaduras o restos de otros materiales.</li>
        <li><strong>Cable con aislamiento:</strong> el peso incluye plástico. El grosor del cable y la proporción de cobre recuperable cambian la valoración.</li>
        <li><strong>Piezas mixtas:</strong> un radiador, un motor o una bobina pueden contener acero, aluminio o plástico. Describe la pieza en lugar de dar por hecho que todo su peso es cobre.</li>
        <li><strong>Cantidad, cotización y recogida:</strong> importan el peso estimado, la cotización del momento y el acceso si el material está en un domicilio o local.</li>
      </ul>
      <h2>Qué enviar para recibir una valoración</h2>
      <p>Manda una foto general y otra del detalle, el peso aproximado o número de piezas, tu municipio y si necesitas recogida. Si no puedes pesar el material, indica sus dimensiones. No hace falta quemar ni pelar cable para pedir una primera valoración.</p>
      <p><Link href="/precios-chatarra">Consultar cómo se valoran otros metales</Link> · <Link href="/recogida-chatarra-madrid">Ver recogida a domicilio en Madrid</Link></p>
      <p>Si vas a separar piezas pequeñas y puedes hacerlo con seguridad, consulta nuestra <Link href="/guantes-chatarra">guía de guantes anticorte</Link>.</p>
    </article></section>
  </main>
  return <main><JsonLd data={articleSchema} /><section className="hero"><div className="container article"><p className="eyebrow">{post.category}</p><h1>{post.title}</h1><p className="lead">{post.description}</p><p className="muted">Aviso: esta guía puede incluir enlaces de afiliado de Amazon. Si compras desde esos enlaces, la web puede recibir una comisión sin coste adicional para ti.</p></div></section><section><article className="container article"><h2>Resumen rápido</h2><p>Para manipular chatarra, muebles, cajas, electrodomésticos o materiales metálicos conviene priorizar seguridad, agarre, resistencia y comodidad. La elección depende del tipo de trabajo: no es lo mismo mover cajas que manipular hierro, cable, cobre, aluminio o piezas con aristas.</p><h2>Qué revisar antes de comprar</h2><ul><li>Resistencia al corte y a la abrasión.</li><li>Buen agarre en seco y con polvo.</li><li>Talla adecuada para no perder movilidad.</li><li>Material reforzado en palma y dedos.</li><li>Uso previsto: metal, mudanza, trastero, jardín o taller.</li></ul><h2>Herramientas recomendadas</h2><div className="cards affiliate-grid">{post.products.map((product) => <article className="card" key={product.query}><h3>{product.label}</h3><p className="muted">Búsqueda recomendada en Amazon España con el tag de afiliado configurado.</p><a className="btn btn-primary" href={amazonSearchUrl(product.query)} target="_blank" rel="nofollow sponsored noopener noreferrer">Ver en Amazon (enlace de afiliado)</a></article>)}</div><h2>Cuándo llamar a un profesional</h2><p>Si hay gran volumen, electrodomésticos, muebles pesados, acceso complicado o metales acumulados, lo más seguro es pedir valoración profesional. En Chatarrero24h puedes enviar fotos por WhatsApp para recibir una orientación rápida.</p><div className="cta-row"><a className="btn btn-primary" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Pedir valoración por WhatsApp</a><Link className="btn btn-ghost" href="/recogida-chatarra-madrid">Ver recogida de chatarra</Link></div></article></section></main>
}
