import type { Metadata } from 'next'
import Link from 'next/link'
import { TrackedLink } from '@/components/TrackedLink'
import { amazonSearchUrl, blogPosts } from '@/data/blog'

export const metadata: Metadata = {
  title: 'Amazon: herramientas, embalaje y material para vaciados',
  description: 'Material para mudanzas y trasteros, y una guía de guantes anticorte. Compara qué te sirve antes de comprar.',
  alternates: { canonical: '/amazon' },
}

export default function AmazonPage() {
  const guides = blogPosts.filter((post) => 'guide' in post && post.guide)
  return <main>
    <section className="hero blog-hero"><div className="container article">
      <p className="eyebrow">Catálogo Amazon Afiliados</p>
      <h1>Herramientas y material para mudanzas y vaciados</h1>
      <p className="lead">Elige qué necesitas según la tarea: preparar cajas, mover objetos por un suelo llano o protegerte al clasificar piezas. No hace falta comprarlo todo.</p>
      <div className="cta-row">
        <a className="btn btn-ghost" href="#mudanzas">Embalaje y mudanzas</a>
        <a className="btn btn-ghost" href="#trasteros">Trasteros y transporte</a>
        <Link className="btn btn-ghost" href="/guantes-chatarra">Guantes y protección</Link>
      </div>
    </div></section>
    <section><div className="container">
      <h2>Comprar por tarea</h2>
      <p>Cada botón busca el modelo indicado en Amazon España. Comprueba la referencia y la variante antes de comprar.</p>
    </div></section>
    {guides.map((post) => <section key={post.slug} id={post.slug === 'que-comprar-para-una-mudanza' ? 'mudanzas' : post.slug === 'carretilla-plegable-o-vaciado-trastero' ? 'trasteros' : post.slug}>
      <div className="container">
        <h2>{post.category}</h2><p>{post.description}</p>
        <p><Link href={'/blog/' + post.slug}>Leer la guía: {post.title}</Link></p>
        <div className="cards affiliate-grid">{post.products.map((product) => {
          if (!('id' in product) || !('use' in product) || typeof product.id !== 'string' || typeof product.use !== 'string') return null
          const disclosureId = 'catalogue-' + post.slug + '-' + product.id
          return <article className="card" key={product.id}>
            <h3>{product.label}</h3><p>{product.use}</p>
            <p className="muted" id={disclosureId}><strong>Publicidad:</strong> podemos recibir una comisión si compras desde este enlace.</p>
            <TrackedLink className="btn btn-ghost" href={amazonSearchUrl(product.query)} target="_blank" rel="sponsored nofollow noopener noreferrer" aria-describedby={disclosureId} eventName="click_affiliate" eventParams={{ affiliate: 'amazon', product_id: product.id, location: 'amazon_catalogue' }}>Ver en Amazon</TrackedLink>
          </article>
        })}</div>
      </div>
    </section>)}
    <section><div className="container"><h2>Guantes y protección</h2><p>Tres modelos de guantes anticorte y cómo interpretar el marcado EN 388 antes de manipular metal.</p><Link className="btn btn-ghost" href="/guantes-chatarra">Ver la comparativa de guantes</Link></div></section>
    <section><div className="container"><h2>¿Buscas que retiremos el material?</h2><p>Si necesitas que nos ocupemos del trabajo, consulta el servicio de retirada a domicilio en Madrid.</p><Link className="btn btn-primary" href="/recogida-chatarra-madrid">Ver servicio de recogida</Link></div></section>
  </main>
}
