import type { PortfolioObject } from '../../types/portfolio'

interface LibraryPreviewProps {
  objects: PortfolioObject[]
}

export function LibraryPreview({ objects }: LibraryPreviewProps) {
  return (
    <section className="library-preview" aria-labelledby="library-title">
      <div className="section-heading">
        <p className="eyebrow">amostra da coleção / 01—03</p>
        <h2 id="library-title">Peças em circulação</h2>
      </div>
      <div className="object-list">
        {objects.map((object) => (
          <article className="object-row" key={object.id}>
            <span className="object-mark" aria-hidden="true">{object.mark}</span>
            <div>
              <h3>{object.title}</h3>
              <p>{object.category}</p>
            </div>
            <span className="object-status">{object.status}</span>
          </article>
        ))}
      </div>
    </section>
  )
}