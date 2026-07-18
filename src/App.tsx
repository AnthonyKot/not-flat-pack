import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Diagram, diagramIds } from './illustrations/Diagram'
import { ExplodedCanvas } from './illustrations/ExplodedCanvas'
import { PartIcon } from './illustrations/PartIcon'
import { bicycleManual } from './manuals/bicycle'
import { categoryLabels, phaseLabels, type ManualPart, type StepPhase } from './manuals/types'
import { validateManual } from './manuals/validate'

const manualErrors = validateManual(bicycleManual, diagramIds)
if (manualErrors.length) throw new Error(`Invalid manual:\n${manualErrors.join('\n')}`)

type PageKind = 'cover' | 'explode' | 'parts' | 'tools' | 'overview' | 'step'

interface PageState {
  kind: PageKind
  stepIndex?: number
}

const staticPages: Array<{ kind: Exclude<PageKind, 'step'>; label: string; shortLabel: string }> = [
  { kind: 'cover', label: 'Front cover', shortLabel: 'Cover' },
  { kind: 'explode', label: 'Exploded canvas', shortLabel: 'Explode' },
  { kind: 'parts', label: 'Parts inventory', shortLabel: 'Parts' },
  { kind: 'tools', label: 'Toolbox', shortLabel: 'Tools' },
  { kind: 'overview', label: 'Assembly overview', shortLabel: 'Build' },
]

function hashFor(page: PageState) {
  return page.kind === 'step' ? `#${bicycleManual.steps[page.stepIndex ?? 0].id}` : `#${page.kind}`
}

function pageFromHash(hash: string): PageState {
  const route = hash.replace(/^#/, '') || 'cover'
  const staticPage = staticPages.find((page) => page.kind === route)
  if (staticPage) return { kind: staticPage.kind }
  const stepIndex = bicycleManual.steps.findIndex((step) => step.id === route)
  if (stepIndex >= 0) return { kind: 'step', stepIndex }
  return { kind: 'cover' }
}

function navigate(page: PageState) {
  const nextHash = hashFor(page)
  if (window.location.hash === nextHash) window.dispatchEvent(new HashChangeEvent('hashchange'))
  else window.location.hash = nextHash
}

export function App() {
  const [page, setPage] = useState<PageState>(() => pageFromHash(window.location.hash))
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onHashChange = () => {
      const nextPage = pageFromHash(window.location.hash)
      setPage(nextPage)
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', onHashChange)
    if (!window.location.hash) window.history.replaceState(null, '', '#cover')
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const pageTitle = page.kind === 'step'
      ? `${String((page.stepIndex ?? 0) + 1).padStart(2, '0')} · ${bicycleManual.steps[page.stepIndex ?? 0].title}`
      : staticPages.find((item) => item.kind === page.kind)?.label
    document.title = `${pageTitle} — ${bicycleManual.title}`
  }, [page])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (page.kind !== 'step' || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target as HTMLElement
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      const index = page.stepIndex ?? 0
      if (event.key === 'ArrowRight' && index < bicycleManual.steps.length - 1) navigate({ kind: 'step', stepIndex: index + 1 })
      if (event.key === 'ArrowLeft' && index > 0) navigate({ kind: 'step', stepIndex: index - 1 })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [page])

  const explodeMode = page.kind === 'explode'

  return (
    <>
      <a
        className="skip-link"
        href="#manual-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('manual-content')?.focus()
        }}
      >
        Skip to manual page
      </a>
      <div className={`app-shell ${explodeMode ? 'explode-mode' : ''}`}>
        <Sidebar page={page} menuOpen={menuOpen} onClose={() => setMenuOpen(false)} />
        <div className="app-stage">
          <MobileHeader page={page} menuOpen={menuOpen} onMenu={() => setMenuOpen((open) => !open)} />
          <main id="manual-content" tabIndex={-1} className={explodeMode ? 'explode-main' : undefined}>
            <ScreenPage page={page} />
          </main>
        </div>
      </div>
      <PrintManual />
    </>
  )
}

function Sidebar({ page, menuOpen, onClose }: { page: PageState; menuOpen: boolean; onClose: () => void }) {
  const currentStep = page.kind === 'step' ? page.stepIndex : undefined
  return (
    <>
      {menuOpen && <button className="nav-scrim" type="button" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${menuOpen ? 'is-open' : ''}`} aria-label="Manual navigation">
        <div className="brand-block">
          <a href="#cover" className="brand-mark" aria-label="NOT FLAT-PACK home">
            <span className="brand-box">NFP</span>
            <span><b>NOT</b><br />FLAT-PACK</span>
          </a>
          <span className="issue">{bicycleManual.issue}</span>
        </div>

        <nav className="primary-nav" aria-label="Manual sections">
          {staticPages.map((item, index) => (
            <a key={item.kind} className={page.kind === item.kind ? 'active' : ''} href={`#${item.kind}`}>
              <span>{String(index).padStart(2, '0')}</span>{item.shortLabel}
            </a>
          ))}
        </nav>

        <div className="step-nav-wrap">
          <div className="step-nav-title"><span>Assembly</span><span>{bicycleManual.steps.length} steps</span></div>
          <nav className="step-nav" aria-label="Assembly steps">
            {bicycleManual.steps.map((step, index) => (
              <a key={step.id} href={`#${step.id}`} className={currentStep === index ? 'active' : ''} aria-current={currentStep === index ? 'page' : undefined}>
                <span>{String(step.number).padStart(2, '0')}</span>
                <span>{step.title}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="sidebar-note">
          <span aria-hidden="true">◉</span>
          Artistic instructions.<br />Professional inspection required.
        </div>
      </aside>
    </>
  )
}

function MobileHeader({ page, menuOpen, onMenu }: { page: PageState; menuOpen: boolean; onMenu: () => void }) {
  const label = page.kind === 'step'
    ? `STEP ${String((page.stepIndex ?? 0) + 1).padStart(2, '0')} / ${bicycleManual.steps.length}`
    : staticPages.find((item) => item.kind === page.kind)?.shortLabel.toUpperCase()
  return (
    <header className="mobile-header">
      <a href="#cover" className="mobile-brand">NFP</a>
      <span>{label}</span>
      <button type="button" className="menu-button" onClick={onMenu} aria-expanded={menuOpen} aria-label="Toggle manual menu">
        <i /><i />
      </button>
    </header>
  )
}

function ScreenPage({ page }: { page: PageState }) {
  switch (page.kind) {
    case 'cover': return <CoverPage />
    case 'explode': return <ExplodedCanvas manual={bicycleManual} />
    case 'parts': return <PartsPage />
    case 'tools': return <ToolsPage />
    case 'overview': return <OverviewPage />
    case 'step': return <StepPage index={page.stepIndex ?? 0} />
  }
}

function CoverPage() {
  return (
    <article className="screen cover-page" aria-labelledby="cover-title">
      <div className="cover-copy">
        <div className="manual-chip">MANUAL 001 <span>ART PROJECT</span></div>
        <p className="super-title">{bicycleManual.kicker}</p>
        <h1 id="cover-title">Bicycle<br /><em>No. 1</em></h1>
        <p className="cover-subtitle">{bicycleManual.subtitle}</p>
        <div className="cover-actions">
          <button className="primary-button" type="button" onClick={() => navigate({ kind: 'explode' })}>
            See it in pieces <span aria-hidden="true">→</span>
          </button>
          <a className="text-button" href="#parts">Open the boxes</a>
          <a className="text-button" href="#overview">See all 14 steps</a>
        </div>
      </div>
      <div className="cover-art">
        <div className="cover-number" aria-hidden="true">01</div>
        <Diagram name="cover" title="A completed single-speed bicycle" description="A finished bicycle, a cardboard box, and a delighted builder celebrating with both hands in the air." />
        <div className="cover-specs" aria-label="Manual facts">
          <span><b>38</b> component types</span>
          <span><b>63</b> loose pieces</span>
          <span><b>14</b> steps</span>
        </div>
      </div>
      <Disclaimer />
    </article>
  )
}

function PageHeading({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: string; description: string }) {
  return (
    <header className="page-heading">
      <div className="section-number">{number}</div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="heading-description">{description}</p>
      </div>
    </header>
  )
}

function PartsPage() {
  const grouped = useMemo(() => Object.entries(categoryLabels).map(([category, label]) => ({
    category,
    label,
    parts: bicycleManual.parts.filter((part) => part.category === category),
  })), [])
  return (
    <article className="screen inventory-page" aria-labelledby="inventory-title">
      <PageHeading number="01" eyebrow="Before the first bolt" title="Everything on the floor" description="Count every detached component. Factory-attached fasteners stay with their part, where they are happiest." />
      <div id="inventory-title" className="visually-hidden">Parts inventory</div>
      <div className="inventory-groups">
        {grouped.map((group) => (
          <section className="inventory-group" key={group.category} aria-labelledby={`category-${group.category}`}>
            <div className="category-heading"><h2 id={`category-${group.category}`}>{group.label}</h2><span>{String(group.parts.length).padStart(2, '0')} types</span></div>
            <div className="parts-grid">
              {group.parts.map((part) => <PartCard key={part.id} part={part} />)}
            </div>
          </section>
        ))}
      </div>
      <PageFooter next={{ kind: 'tools' }} nextLabel="Find the tools" />
    </article>
  )
}

function PartCard({ part, compact = false }: { part: ManualPart; compact?: boolean }) {
  return (
    <article className={`part-card ${compact ? 'compact' : ''}`}>
      <span className="part-number">{part.number}</span>
      <PartIcon name={part.icon} className="part-icon" />
      <div className="part-copy"><h3>{part.shortName}</h3>{!compact && <p>{part.name}</p>}{part.note && <small>{part.note}</small>}</div>
      <span className="part-quantity" aria-label={`Quantity ${part.quantity}`}>×{part.quantity}</span>
    </article>
  )
}

function ToolsPage() {
  return (
    <article className="screen tools-page" aria-labelledby="tools-title">
      <PageHeading number="02" eyebrow="Bring your own competence" title="Seven useful objects" description="The eighth tool is patience. It was unavailable for photography." />
      <div id="tools-title" className="visually-hidden">Required tools</div>
      <div className="tools-layout">
        <div className="tool-list">
          {bicycleManual.tools.map((tool, index) => (
            <article className="tool-card" key={tool.id}>
              <div className="tool-index">{String(index + 1).padStart(2, '0')}</div>
              <div className="tool-symbol" aria-hidden="true">{tool.icon}</div>
              <div><h2>{tool.name}</h2><p>{tool.note}</p></div>
            </article>
          ))}
        </div>
        <aside className="mechanic-card">
          <Diagram name="final-check" title="A qualified mechanic" description="A mechanic with a clipboard checks a completed bicycle." />
          <h2>One qualified human</h2>
          <p>Not technically a tool. Still essential before the first ride.</p>
        </aside>
      </div>
      <PageFooter previous={{ kind: 'parts' }} previousLabel="Parts" next={{ kind: 'overview' }} nextLabel="View the build" />
    </article>
  )
}

function OverviewPage() {
  const phaseOrder: StepPhase[] = ['prepare', 'structure', 'motion', 'control', 'finish']
  return (
    <article className="screen overview-page" aria-labelledby="overview-title">
      <PageHeading number="03" eyebrow="The whole optimistic story" title="Fourteen small victories" description="Build in order. The bicycle becomes recognizable somewhere around step nine; remain calm before then." />
      <div id="overview-title" className="visually-hidden">Assembly overview</div>
      <div className="overview-list">
        {phaseOrder.map((phase) => {
          const phaseSteps = bicycleManual.steps.filter((step) => step.phase === phase)
          return (
            <section className="phase-group" key={phase}>
              <div className="phase-label"><span>{phaseLabels[phase]}</span><i /></div>
              <div className="phase-steps">
                {phaseSteps.map((step) => (
                  <a href={`#${step.id}`} className="overview-step" key={step.id}>
                    <span className="overview-number">{String(step.number).padStart(2, '0')}</span>
                    <span><small>{step.eyebrow}</small><b>{step.title}</b></span>
                    {step.safety && <span className="safety-dot" title="Safety checkpoint">!</span>}
                    <span className="overview-arrow" aria-hidden="true">→</span>
                  </a>
                ))}
              </div>
            </section>
          )
        })}
      </div>
      <div className="legend"><span><i className="safety-dot">!</i> Safety checkpoint</span><span>Arrow keys also move between steps</span></div>
      <PageFooter previous={{ kind: 'tools' }} previousLabel="Tools" next={{ kind: 'step', stepIndex: 0 }} nextLabel="Begin step 01" />
    </article>
  )
}

function StepPage({ index }: { index: number }) {
  const step = bicycleManual.steps[index]
  const parts = step.parts.map((id) => bicycleManual.parts.find((part) => part.id === id)).filter((part): part is ManualPart => Boolean(part))
  const tools = step.tools.map((id) => bicycleManual.tools.find((tool) => tool.id === id)).filter(Boolean)
  return (
    <article className="screen step-page" aria-labelledby={`step-heading-${step.id}`}>
      <header className="step-header">
        <div className="step-counter">
          <span>STEP</span>
          <b>{String(step.number).padStart(2, '0')}</b>
          <i>/ {bicycleManual.steps.length}</i>
        </div>
        <div className="step-title">
          <p className="eyebrow">{step.eyebrow}</p>
          <h1 id={`step-heading-${step.id}`}>{step.title}</h1>
          <p>{step.caption}</p>
        </div>
        <a href="#overview" className="overview-link">All steps <span aria-hidden="true">↗</span></a>
      </header>

      <div className="step-workspace">
        <div className="diagram-panel">
          <Diagram name={step.diagram} title={`Step ${step.number}: ${step.title}`} description={step.alt} />
          <span className="diagram-scale" aria-hidden="true">NOT TO SCALE · PROBABLY</span>
        </div>
        <aside className="step-materials" aria-label="Materials for this step">
          <h2>On this page</h2>
          <div className="step-parts">
            {parts.map((part) => <PartCard key={part.id} part={part} compact />)}
          </div>
          {tools.length > 0 && <div className="step-tools"><h3>Tools</h3>{tools.map((tool) => <span key={tool?.id}>{tool?.icon} {tool?.name}</span>)}</div>}
        </aside>
      </div>

      <div className="step-notes">
        {step.safety && <aside className="note-card safety-note"><span className="note-icon">!</span><div><h2>Safety checkpoint</h2><p>{step.safety}</p></div></aside>}
        {step.tip && <aside className="note-card tip-note"><span className="note-icon">i</span><div><h2>Small useful thought</h2><p>{step.tip}</p></div></aside>}
        <aside className="completion-card"><span className="completion-check" aria-hidden="true">✓</span><div><h2>Before continuing</h2><p>{step.completion}</p></div></aside>
      </div>

      <StepProgress current={index} />
      <PageFooter
        previous={index === 0 ? { kind: 'overview' } : { kind: 'step', stepIndex: index - 1 }}
        previousLabel={index === 0 ? 'Overview' : `Step ${String(index).padStart(2, '0')}`}
        next={index < bicycleManual.steps.length - 1 ? { kind: 'step', stepIndex: index + 1 } : { kind: 'cover' }}
        nextLabel={index < bicycleManual.steps.length - 1 ? `Step ${String(index + 2).padStart(2, '0')}` : 'Close the manual'}
      />
    </article>
  )
}

function StepProgress({ current }: { current: number }) {
  return (
    <nav className="step-progress" aria-label="Step progress">
      {bicycleManual.steps.map((step, index) => (
        <a key={step.id} href={`#${step.id}`} className={index === current ? 'active' : index < current ? 'complete' : ''} aria-label={`Step ${step.number}: ${step.title}`} aria-current={index === current ? 'step' : undefined}>
          <span>{index < current ? '✓' : step.number}</span>
        </a>
      ))}
    </nav>
  )
}

function PageFooter({ previous, previousLabel, next, nextLabel }: { previous?: PageState; previousLabel?: string; next: PageState; nextLabel: string }) {
  return (
    <footer className="page-footer">
      {previous ? <button type="button" className="page-direction previous" onClick={() => navigate(previous)}><span aria-hidden="true">←</span><small>Previous</small><b>{previousLabel}</b></button> : <span />}
      <button type="button" className="page-direction next" onClick={() => navigate(next)}><small>Next</small><b>{nextLabel}</b><span aria-hidden="true">→</span></button>
    </footer>
  )
}

function Disclaimer() {
  return (
    <aside className="disclaimer">
      <span className="disclaimer-symbol" aria-hidden="true">!</span>
      <p><b>This is an artistic manual.</b> It cannot validate component compatibility, torque, or roadworthiness. Follow real manufacturer instructions and have the completed bicycle inspected professionally before riding.</p>
    </aside>
  )
}

function PrintSection({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`print-sheet ${className}`}>{children}</section>
}

function PrintManual() {
  return (
    <div className="print-manual" aria-hidden="true">
      <PrintSection className="print-cover">
        <p className="super-title">{bicycleManual.kicker}</p>
        <h1>{bicycleManual.title}</h1>
        <p>{bicycleManual.subtitle}</p>
        <Diagram name="cover" title="Completed bicycle" description="A completed bicycle and celebrating builder." />
        <Disclaimer />
      </PrintSection>
      <PrintSection>
        <h1>Parts inventory</h1>
        <div className="print-parts">{bicycleManual.parts.map((part) => <PartCard key={part.id} part={part} compact />)}</div>
      </PrintSection>
      <PrintSection>
        <h1>Toolbox</h1>
        <div className="print-tools">{bicycleManual.tools.map((tool, index) => <div key={tool.id}><b>{String(index + 1).padStart(2, '0')} · {tool.name}</b><span>{tool.note}</span></div>)}</div>
      </PrintSection>
      {bicycleManual.steps.map((step) => (
        <PrintSection key={step.id}>
          <div className="print-step-heading"><b>STEP {String(step.number).padStart(2, '0')} / {bicycleManual.steps.length}</b><h1>{step.title}</h1><p>{step.caption}</p></div>
          <Diagram name={step.diagram} title={`Step ${step.number}: ${step.title}`} description={step.alt} />
          {step.safety && <div className="print-warning"><b>! SAFETY CHECKPOINT</b><p>{step.safety}</p></div>}
          <div className="print-completion"><b>✓ BEFORE CONTINUING</b><p>{step.completion}</p></div>
        </PrintSection>
      ))}
    </div>
  )
}
