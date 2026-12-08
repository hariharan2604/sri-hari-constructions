import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, Search, UserRound, X } from 'lucide-react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    setOpen(false)
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  const links = [['Home','/'],['Projects','/projects'],['Services','/services'],['About Us','/about'],['Contact','/contact']]
  const light = !scrolled && (
    location.pathname === '/' ||
    location.pathname.startsWith('/projects/') ||
    location.pathname.startsWith('/brochures/')
  )
  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''} ${light ? 'over-hero' : ''}`}>
      <Link to="/" className="brand" aria-label="Buildcraft home"><span>BUILDCRAFT</span><small>Building With Purpose</small></Link>
      <nav className="nav-links">
        {links.map(([label, path]) => <NavLink key={path} to={path} className={({isActive}) => isActive ? 'active' : ''}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        <Link to="/projects" aria-label="Search projects"><Search size={18}/></Link>
        <Link to="/contact" className="nav-contact">Start a project <ArrowUpRight size={16}/></Link>
        <button className="icon-button" aria-label="Account"><UserRound size={19}/></button>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <nav className="mobile-menu">{links.map(([label,path]) => <Link key={path} to={path}>{label}</Link>)}</nav>}
    </header>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div><div className="brand footer-brand"><span>BUILDCRAFT</span><small>Building With Purpose</small></div><p>We create enduring residential, commercial and institutional spaces through thoughtful planning and exacting execution.</p></div>
        <div><h4>Explore</h4><Link to="/projects">Projects</Link><Link to="/services">Services</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link></div>
        <div><h4>Services</h4><span>Residential</span><span>Commercial</span><span>Interiors</span><span>Renovation</span></div>
        <div><h4>Studio</h4><p>14 Cathedral Road<br/>Chennai, Tamil Nadu 600086</p><a href="mailto:studio@buildcraft.example">studio@buildcraft.example</a><a href="tel:+914442218600">+91 44 4221 8600</a></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Buildcraft Construction. All rights reserved.</span><span>Dummy portfolio data • India</span></div>
    </footer>
  )
}
