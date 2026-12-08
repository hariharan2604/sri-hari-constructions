import { ArrowRight, LoaderCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ReactNode, MouseEventHandler } from 'react'

export const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.7 } }

interface SectionHeadingProps {
  eyebrow: string
  title: string
  text?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, title, text, align = 'left' }: SectionHeadingProps) {
  return <motion.div className={`section-heading ${align}`} {...reveal}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</motion.div>
}

interface ButtonProps {
  to?: string
  href?: string
  children: ReactNode
  variant?: string
  onClick?: MouseEventHandler<HTMLButtonElement>
  type?: 'button' | 'submit' | 'reset'
}

export function Button({ to, href, children, variant = 'primary', onClick, type = 'button' }: ButtonProps) {
  const className = `button ${variant}`
  const content = <>{children}<ArrowRight size={16}/></>
  if (to) return <a className={className} href={to}>{content}</a>
  if (href) return <a className={className} href={href}>{content}</a>
  return <button type={type} className={className} onClick={onClick}>{content}</button>
}

export function LoadingState() { return <div className="loading"><LoaderCircle className="spin"/>Loading</div> }
