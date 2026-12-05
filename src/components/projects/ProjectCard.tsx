import { useState, type MouseEvent } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import { ArrowUpRight, BookOpen, Globe, Monitor, Smartphone } from 'lucide-react'

import BrandMark from '@/components/BrandMark'
import ScrollTilt from '@/components/motion/ScrollTilt'
import { Github } from '@/components/icons'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import TechIcon from '@/components/TechIcon'
import { cn } from '@/lib/utils'
import { hasCaseStudy, projectVersion, type Project } from '@/data/projects'

interface ProjectCardProps {
  project: Project
  index: number
  /** abre o estudo de caso da versão que está na aba */
  onOpen: (project: Project) => void
  /** `wide`: composição horizontal (usada no baralho empilhável de Projetos) */
  wide?: boolean
}

export default function ProjectCard({ project: base, index, onOpen, wide = false }: ProjectCardProps) {
  const [versao, setVersao] = useState<'v2' | 'original'>('original')
  const project = projectVersion(base, versao)
  const caseStudy = hasCaseStudy(project)

  // posição do mouse em % — só move o brilho (spotlight); o card não muda de tamanho nem inclina
  const mouseX = useMotionValue(50)
  const mouseY = useMotionValue(50)

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}% ${mouseY}%, color-mix(in oklch, var(--primary) 14%, transparent), transparent 70%)`

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    mouseX.set(px * 100)
    mouseY.set(py * 100)
  }

  // o card inteiro abre o estudo de caso; links e botões internos seguem com a própria ação
  const handleClick = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return
    if (window.getSelection()?.toString()) return
    onOpen(project)
  }

  const handleMouseLeave = () => {
    mouseX.set(50)
    mouseY.set(50)
  }

  const PlatformIcon = project.platform === 'mobile' ? Smartphone : Monitor

  const card = (
      <div className="h-full" style={{ perspective: 1200 }}>
        <motion.article
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={caseStudy ? handleClick : undefined}
          className={cn(
            'surface group relative flex h-full flex-col overflow-hidden rounded-3xl ink-hover',
            wide && 'lg:flex-row',
            caseStudy && 'cursor-pointer'
          )}
        >
          <motion.span
            aria-hidden
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 z-1 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          {/* Mídia */}
          <div
            className={cn(
              'relative aspect-video overflow-hidden border-b border-border bg-elevated',
              wide && 'lg:aspect-auto lg:w-[56%] lg:shrink-0 lg:border-r lg:border-b-0',
              project.image && project.shot === 'mobile' && 'flex items-center justify-center'
            )}
          >
            {project.image ? (
              <>
                {project.shot === 'mobile' && (
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,color-mix(in_oklch,var(--primary)_24%,transparent),transparent_62%)]"
                  />
                )}
                <img
                  key={project.image}
                  src={project.image}
                  alt={`Prévia do projeto ${project.name}`}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    'relative',
                    project.shot === 'mobile'
                      ? 'h-[135%] w-auto translate-y-8 rounded-xl object-contain drop-shadow-[0_18px_40px_rgb(0_0_0/0.35)]'
                      : 'size-full object-cover object-top'
                  )}
                />
              </>
            ) : (
              <ProjectCover project={project} />
            )}

            <div className="absolute top-3 left-3 z-2 flex flex-wrap gap-1.5">
              <Badge className="border-border bg-card/85 text-foreground backdrop-blur-md">
                <PlatformIcon className="size-3" />
                {project.platform === 'mobile' ? 'Mobile' : 'Web'}
              </Badge>
              {project.year && (
                <Badge variant="secondary" className="bg-card/85 backdrop-blur-md">
                  {project.year}
                </Badge>
              )}
            </div>
          </div>

          {/* Conteúdo */}
          <div className={cn('relative z-2 flex flex-1 flex-col p-5 sm:p-6', wide && 'lg:justify-center lg:p-10')}>
            {base.v2 && (
              <div role="tablist" aria-label={`Versões de ${base.name}`} className="mb-4 inline-flex self-start rounded-full border border-border bg-foreground/[0.04] p-1">
                {([['original', 'Original'], ['v2', 'Versão 2']] as const).map(([valor, rotulo]) => (
                  <button
                    key={valor}
                    type="button"
                    role="tab"
                    aria-selected={versao === valor}
                    onClick={() => setVersao(valor)}
                    className={cn(
                      'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                      versao === valor ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {rotulo}
                  </button>
                ))}
              </div>
            )}
            <p className="font-mono text-[11px] tracking-[0.14em] text-primary uppercase">
              {project.category}
            </p>

            <h4 className={cn('mt-2 font-display text-xl font-bold tracking-tight', wide && 'lg:text-4xl')}>
              {project.name}
            </h4>

            {/* Com estudo de caso, o card mostra o resumo; sem ele, a descrição completa */}
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
              {caseStudy && !wide ? project.tagline : project.description}
            </p>

            {/* Escopo (quando não há stack confirmada) */}
            {project.scope && project.scope.length > 0 && (
              <div className="mt-5">
                <p className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">Escopo</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {project.scope.map((item) => (
                    <li key={item}>
                      <Badge variant="secondary">{item}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Stack */}
            {project.stacks && project.stacks.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologias">
                {project.stacks.map((stack) => (
                  <li
                    key={stack.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-foreground/[0.03] px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {stack.image ? (
                      <img src={stack.image} alt="" className="size-3.5 object-contain" />
                    ) : (
                      stack.icon && <TechIcon name={stack.icon} className="text-[13px]" />
                    )}
                    {stack.name}
                  </li>
                ))}
              </ul>
            )}

            {/* Ações */}
            {(caseStudy || project.links.github || project.links.site) && (
              <div className="mt-auto flex flex-wrap items-center gap-1 pt-6">
                {caseStudy && (
                  <Button size="sm" variant="outline" className="mr-1" onClick={() => onOpen(project)} aria-haspopup="dialog">
                    <BookOpen className="size-3.5" />
                    Estudo de caso
                  </Button>
                )}
                {project.links.site && (
                  <a
                    href={project.links.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      caseStudy
                        ? cn(buttonVariants({ size: 'sm', variant: 'ghost' }), 'px-2.5 has-[>svg]:px-2.5')
                        : buttonVariants({ size: 'sm', variant: 'outline' })
                    }
                  >
                    <Globe className="size-3.5" />
                    {caseStudy ? 'Site' : 'Visitar site'}
                    <ArrowUpRight className="size-3" />
                    <span className="sr-only">de {project.name} (abre em nova aba)</span>
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ size: 'sm', variant: 'ghost' }), 'px-2.5 has-[>svg]:px-2.5')}
                  >
                    <Github className="size-3.5" />
                    Código
                    <span className="sr-only">de {project.name} no GitHub (abre em nova aba)</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.article>
      </div>
  )

  if (wide) return card
  return (
    <ScrollTilt className="h-full" lag={(index % 3) * 0.08}>
      {card}
    </ScrollTilt>
  )
}

/** Capa para projetos sem prévia: monograma + composição abstrata, sem simular telas. */
function ProjectCover({ project }: { project: Project }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <div className="grain absolute inset-0" aria-hidden />
      <div
        className="absolute size-56 rounded-full bg-primary/25 blur-3xl glow"
        aria-hidden
      />
      <div className="absolute size-40 translate-x-16 translate-y-6 rounded-full bg-accent/25 blur-3xl glow" aria-hidden />

      <div className="relative flex flex-col items-center gap-4">
        <BrandMark
          name={project.name}
          monogram={project.monogram ?? project.name[0]}
          className="size-20 rounded-3xl text-4xl sm:size-24 sm:text-5xl"
        />
        <span className="font-display text-lg font-bold tracking-tight text-foreground/80">{project.name}</span>
      </div>
    </div>
  )
}
