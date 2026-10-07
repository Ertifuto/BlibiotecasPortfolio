import { useState } from 'react'
import { GameCube } from './components/GameCube/GameCube'
import { LibraryPreview } from './components/LibraryPreview/LibraryPreview'
import { cubeFaces, portfolioObjects } from './data/portfolioObjects'
import type { CubeFaceId } from './types/portfolio'

export function App() {
  const [activeFace, setActiveFace] = useState<CubeFaceId>('portfolio')
  const currentFace = cubeFaces.find((face) => face.id === activeFace) ?? cubeFaces[0]

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Bibliotecas Portfolio, início">
          <span className="brand-mark">BP</span>
          <span>Bibliotecas<br />Portfolio</span>
        </a>
        <span className="status"><i /> fase 01 · fundamentos</span>
      </header>

      <section className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Portfólio interativo / 2026</p>
          <h1>Um arquivo<br /><em>em movimento.</em></h1>
          <p className="hero-description">Explore uma biblioteca de objetos 3D, projetos e experimentos através de um espaço feito para ser descoberto.</p>
          <div className="active-area">
            <span className="active-area-label">área selecionada</span>
            <strong><span>{currentFace.eyebrow}</span>{currentFace.label}</strong>
            <p>{currentFace.description}</p>
          </div>
        </div>
        <GameCube faces={cubeFaces} activeFace={activeFace} onSelect={setActiveFace} />
      </section>

      <LibraryPreview objects={portfolioObjects} />

      <footer className="footer">
        <span>Bibliotecas Portfolio</span>
        <span>Um laboratório de formas digitais</span>
      </footer>
    </main>
  )
}
