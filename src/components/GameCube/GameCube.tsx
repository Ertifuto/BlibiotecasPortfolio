import type { CubeFace, CubeFaceId } from '../../types/portfolio'

interface GameCubeProps {
  faces: CubeFace[]
  activeFace: CubeFaceId
  onSelect: (face: CubeFaceId) => void
}

export function GameCube({ faces, activeFace, onSelect }: GameCubeProps) {
  const activeIndex = faces.findIndex((face) => face.id === activeFace)

  function moveSelection(direction: 1 | -1) {
    const nextIndex = (activeIndex + direction + faces.length) % faces.length
    onSelect(faces[nextIndex].id)
  }

  return (
    <div className="cube-shell">
      <div className="cube-stage" aria-label="Navegação principal">
        <div className="cube-orbit" aria-hidden="true" />
        <div
          className="cube-3d"
          role="tablist"
          aria-label="Áreas do portfólio"
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
              event.preventDefault()
              moveSelection(1)
            }
            if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
              event.preventDefault()
              moveSelection(-1)
            }
          }}
        >
        {faces.map((face, index) => (
          <button
            className={`cube-face cube-face-${index + 1} ${face.id === activeFace ? 'is-active' : ''}`}
            key={face.id}
            onClick={() => onSelect(face.id)}
            role="tab"
            aria-selected={face.id === activeFace}
            tabIndex={face.id === activeFace ? 0 : -1}
          >
            <span className="cube-face-index">0{index + 1}</span>
            <span className="cube-face-label">{face.label}</span>
          </button>
        ))}
        </div>
      </div>
      <div className="cube-caption"><span>arraste mentalmente</span><span>use as setas para navegar</span></div>
    </div>
  )
}
