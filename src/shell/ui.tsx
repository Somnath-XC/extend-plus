import { AnimatePresence, animate, motion, useInView, type HTMLMotionProps } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

export const EASE = [0.2, 0.7, 0.3, 1] as const

export const Icon = ({ name, className = '', fill, style }: { name: string; className?: string; fill?: boolean; style?: React.CSSProperties }) => (
  <span className={`icon ${fill ? 'fill' : ''} ${className}`} style={style} aria-hidden="true">
    {name}
  </span>
)

/** Scroll-in reveal used across sections. */
export function Reveal({ delay = 0, y = 12, children, ...rest }: { delay?: number; y?: number } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Number that tweens to its new value; counts up from `from` the first time it scrolls into view. */
export function Num({ value, format, from, className = 'mono', duration = 0.8 }: { value: number; format: (n: number) => string; from?: number; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const current = useRef(from ?? value)
  const fmt = useRef(format)
  fmt.current = format // callers pass inline functions; keep them out of the effect deps
  const [text, setText] = useState(format(from ?? value))

  useEffect(() => {
    if (!inView) return
    const settle = () => {
      current.current = value
      setText(fmt.current(value))
    }
    if (current.current === value || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      settle()
      return
    }
    const ctrl = animate(current.current, value, {
      duration,
      ease: EASE,
      onUpdate: (v) => {
        current.current = v
        setText(fmt.current(Math.round(v)))
      },
      onComplete: settle, // always land on the exact value
    })
    return () => ctrl.stop()
  }, [value, inView, duration])

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  )
}

export function Segmented<T extends string>({ id, options, value, onChange, full }: {
  id: string
  options: { value: T; label: string; icon?: string }[]
  value: T
  onChange: (v: T) => void
  full?: boolean
}) {
  return (
    <div className={`seg ${full ? 'full' : ''}`} role="group">
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.value === value && <motion.span layoutId={`seg-${id}`} className="pill" style={{ borderRadius: 8 }} transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
          {o.icon && <Icon name={o.icon} />}
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  // every wizard step change brings the user back to the top of the form
  useEffect(() => {
    if (window.scrollY > 160) window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [current])
  return (
    <div className="stepper" aria-label="Progress">
      {steps.map((s, i) => (
        <div key={s} style={{ display: 'contents' }}>
          <div className={`st ${i === current ? 'on' : ''} ${i < current ? 'done' : ''}`} aria-current={i === current ? 'step' : undefined}>
            <span className="dot">{i < current ? <Icon name="check" style={{ fontSize: 17 }} /> : i + 1}</span>
            <span className="st-l">{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div className="bar">
              <motion.span initial={false} animate={{ scaleX: i < current ? 1 : 0 }} transition={{ duration: 0.5, ease: EASE }} />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="box">
        <Icon name="check" />
      </span>
      <span>{children}</span>
    </label>
  )
}

/* ---------- toast ---------- */
type ToastFn = (msg: string, icon?: string, title?: string) => void
const ToastCtx = createContext<ToastFn>(() => {})
export const useToast = () => useContext(ToastCtx)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ msg: string; icon: string; title?: string; key: number } | null>(null)
  const show = useCallback<ToastFn>((msg, icon = 'info', title) => setToast({ msg, icon, title, key: Date.now() }), [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), toast.title ? 12000 : 3400)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <ToastCtx.Provider value={show}>
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.key}
            className={`toast ${toast.title ? 'toast-note' : ''}`}
            role="status"
            initial={{ opacity: 0, y: 24, x: '-50%', scale: 0.96 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: 12, x: '-50%', scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={() => setToast(null)}
          >
            <span className="toast-i"><Icon name={toast.icon} /></span>
            <div>
              {toast.title && <div className="toast-t">{toast.title}</div>}
              <div>{toast.msg}</div>
            </div>
            <motion.span className="toast-bar" initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: toast.title ? 12 : 3.4, ease: 'linear' }} />
          </motion.div>
        )}
      </AnimatePresence>
    </ToastCtx.Provider>
  )
}

/* ---------- info tooltip ---------- */
export function InfoTip({ children, label = 'More info' }: { children: ReactNode; label?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <span className="infotip" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-label={label} aria-expanded={open} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onClick={() => setOpen((o) => !o)}>
        <Icon name="help" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.span role="tooltip" className="infotip-pop" initial={{ opacity: 0, y: 6, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4, scale: 0.98 }} transition={{ duration: 0.16, ease: EASE }}>
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}

/* ---------- accordion ---------- */
export function Accordion({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState(-1)
  return (
    <div className="faq-list">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
            <button type="button" className="faq-q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
              <span className="faq-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="faq-text">{it.q}</span>
              <motion.span className="faq-toggle" animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25, ease: EASE }}>
                <Icon name="expand_more" />
              </motion.span>
            </button>
            <motion.div initial={false} animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }} transition={{ duration: 0.3, ease: EASE }} style={{ overflow: 'hidden' }}>
              <div className="faq-a">{it.a}</div>
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}
