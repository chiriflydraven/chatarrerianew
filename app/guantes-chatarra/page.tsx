import { TrackedLink } from '@/components/TrackedLink'
import { amazonSearchUrl, blogPosts } from '@/data/blog'
import { JsonLd } from '@/components/JsonLd'
import { site } from '@/data/site'

const post = blogPosts.find((item) => item.slug === 'mejores-guantes-para-manipular-chatarra')!
const gloves = [
  { id: 'ansell-hyflex-11-561', name: 'Ansell HyFlex 11-561', rating: '4X42C', use: 'Una opción ligera para clasificar piezas pequeñas y buscar un buen equilibrio entre tacto y resistencia al corte.', source: 'https://www.ansell.com/es/es/products/hyflex-11-561' },
  { id: 'atg-maxicut-ultra-44-3745', name: 'ATG MaxiCut Ultra 44-3745', rating: 'Nivel C', use: 'Otra opción de nivel C para manipular piezas en seco. Compárala con la anterior por ajuste, agarre y talla, no solo por la letra.', source: 'https://www.atg-glovesolutions.com/es/products/maxicut/maxicut-ultra/44-3745' },
  { id: 'ansell-hyflex-11-542', name: 'Ansell HyFlex 11-542', rating: '4X32F', use: 'Si la tarea requiere mayor resistencia al corte, este modelo tiene nivel F. Eso no lo hace inmune a pinchazos ni sustituye una evaluación del riesgo.', source: 'https://www.ansell.com/es/es/products/hyflex-11-542' },
]
const title = 'Guantes anticorte para chatarra: 3 modelos y cómo elegir'
const description = 'Compara tres modelos por resistencia al corte EN 388, agarre y talla. Aprende qué comprobar antes de manipular piezas metálicas.'
export const metadata = { title, description, alternates: { canonical: '/guantes-chatarra' } }

export default function Page() {
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, datePublished: post.date, author: { '@type': 'Organization', name: site.name }, publisher: { '@type': 'Organization', name: site.name, url: site.url }, mainEntityOfPage: site.url + '/guantes-chatarra' }
  return <main>
    <JsonLd data={schema} />
    <section className="hero blog-hero"><div className="container article"><p className="eyebrow">{post.category}</p><h1>{title}</h1><p className="lead">{description}</p></div></section>
    <section><article className="container article">
      <h2>Qué mirar antes de comprar</h2>
      <p>Busca el marcado EN 388 y lee la ficha de la referencia exacta. La letra de la prueba de corte ISO va de A a F; no equivale por sí sola a protección contra perforaciones. «Nivel 5» sin indicar qué prueba se usó no basta para comparar dos guantes.</p>
      <p>Comprueba la talla y el agarre para el entorno en que vas a trabajar. Si hay aristas que no puedes manipular con seguridad, residuos desconocidos o piezas demasiado pesadas, no intentes moverlas.</p>
      <h2>Tres modelos para comparar</h2>
      <p>Selección basada en las fichas de los fabricantes, no en pruebas propias. Los botones abren una búsqueda del modelo exacto; revisa referencia y talla en la ficha que elijas.</p>
      <div className="cards affiliate-grid">{gloves.map((product) => <article className="card" key={product.id}>
        <h3>{product.name}</h3><p><strong>EN 388: {product.rating}</strong></p><p>{product.use}</p><p><a href={product.source}>Ficha del fabricante</a></p>
        <p className="muted" id={'affiliate-' + product.id}><strong>Publicidad:</strong> podemos recibir una comisión si compras desde este enlace.</p>
        <TrackedLink className="btn btn-ghost" aria-describedby={'affiliate-' + product.id} href={amazonSearchUrl(product.name)} target="_blank" rel="sponsored nofollow noopener noreferrer" eventName="click_affiliate" eventParams={{ affiliate: 'amazon', product_id: product.id, location: 'glove_guide' }}>Ver en Amazon</TrackedLink>
      </article>)}</div>
      <h2>¿Necesitas retirar la chatarra?</h2>
      <p>Si el material es pesado, voluminoso o difícil de mover, cuéntanos qué hay y dónde está para valorar la recogida.</p>
      <div className="cta-row">
        <TrackedLink className="btn btn-primary" href={'tel:' + site.phoneHref} eventName="click_call" eventParams={{ location: 'glove_guide' }}>Llamar al {site.phoneDisplay}</TrackedLink>
        <TrackedLink className="btn btn-ghost" href={'https://wa.me/' + site.whatsapp} target="_blank" rel="noopener noreferrer" eventName="click_whatsapp" eventParams={{ location: 'glove_guide' }}>Pedir valoración por WhatsApp</TrackedLink>
      </div>
    </article></section>
  </main>
}
