import { useState, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import { projectShots, type Project } from '@/data/projects'

const arrowClass =
  'absolute top-1/2 z-1 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-card/85 text-foreground backdrop-blur transition-colors hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none'

/** Carrossel de prints do estudo de caso. */
export default function ProjectGallery({ project }: { project: Project }) {
  const [index, setIndex] = useState(0)
  const items = projectShots(project)

  if (items.length === 0) return null

  const current = items[index]
  const go = (step: number) => setIndex((i) => (i + step + items.length) % items.length)

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  return (
    <div className="border-b border-border bg-elevated p-4 sm:p-6" onKeyDown={handleKeyDown}>
      {/* prints de celular são verticais: ganham um palco mais alto */}
      <div
        className={cn(
          'relative overflow-hidden rounded-xl bg-background/60',
          project.shot === 'mobile' ? 'h-[28rem] max-h-[60dvh]' : 'aspect-video'
        )}
      >
        <img src={current.src} alt={`${project.name}: ${current.caption}`} className="size-full object-contain" />

        {items.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} className={cn(arrowClass, 'left-2')} aria-label="Anterior">
              <ChevronLeft className="size-4" />
            </button>
            <button type="button" onClick={() => go(1)} className={cn(arrowClass, 'right-2')} aria-label="Próximo">
              <ChevronRight className="size-4" />
            </button>
          </>
        )}
      </div>

      <p className="mt-3 text-center text-xs text-muted-foreground" aria-live="polite">
        {current.caption} · {index + 1}/{items.length}
      </p>

      {items.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-1">
          {items.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={item.caption}
              aria-current={i === index}
              className={cn(
                'h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-opacity first:ml-auto last:mr-auto focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none',
                i === index ? 'border-primary' : 'border-transparent opacity-55 hover:opacity-100'
              )}
            >
              <img src={item.src} alt="" loading="lazy" className="size-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
