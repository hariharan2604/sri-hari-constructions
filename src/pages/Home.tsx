import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Icons } from '../components/icons'
import { SectionHeading, reveal } from '../components/common'
import { projects } from '../data/projects'
import { categories } from '../data/categories'
import { services } from '../data/services'
import { testimonials } from '../data/testimonials'
import { brochures } from '../data/brochures'

export default function Home() {
  const featured = projects.filter(p => p.featured)
  const ongoing = projects.filter(p => p.status === 'Under Construction')
  return (
    <>
      <section className="hero">
        <img className="hero-image" src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=90" alt="Contemporary architectural residence" />
        <div className="hero-overlay"/>
        <motion.div className="hero-content" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.9}}>
          <span className="hero-kicker">Architecture. Construction. Legacy.</span>
          <h1>Building Spaces.<br/><em>Creating Legacies.</em></h1>
          <p>From thoughtful planning to exceptional execution, we transform visions into enduring spaces.</p>
          <div className="hero-actions"><Link className="button light" to="/projects">Explore Our Projects <Icons.arrowRight size={16}/></Link><Link className="button ghost-light" to="/contact">Start Your Project</Link></div>
        </motion.div>
        <div className="hero-index"><span>Featured Residence</span><strong>01 / 12</strong></div>
        <div className="hero-caption"><span>Alwarpet, Chennai</span><p>Built 2025</p></div>
      </section>

      <section className="stats strip"><div><strong>15+</strong><span>Years of Experience</span></div><div><strong>120+</strong><span>Projects Completed</span></div><div><strong>2M+</strong><span>Sq. Ft. Constructed</span></div><div><strong>50+</strong><span>Happy Clients</span></div></section>

      <section className="section">
        <SectionHeading eyebrow="Selected Work" title="Built With Vision. Delivered With Precision." text="A selection of homes, workplaces and public spaces shaped through close collaboration." />
        <div className="featured-grid">
          {featured.map((project, i) => <motion.div key={project.id} className={`featured-card featured-${i+1}`} {...reveal}><Link to={`/projects/${project.slug}`}><div className="image-wrap"><img src={project.coverImage} alt={project.title}/><span className="card-arrow"><Icons.moveUpRight size={18}/></span></div><div className="project-meta"><div><h3>{project.title}</h3><p>{project.location}</p></div><span>{project.category} · {project.year}</span></div></Link></motion.div>)}
        </div>
        <Link className="text-link" to="/projects">View all projects <Icons.arrowRight size={16}/></Link>
      </section>

      <section className="section warm">
        <SectionHeading eyebrow="Explore" title="Projects by Purpose"/>
        <div className="category-grid">{categories.map((cat,i) => <motion.div key={cat.name} className={`category-card category-${i+1}`} {...reveal}><Link to="/projects"><img src={cat.image} alt={cat.name}/><div><span>{String(i+1).padStart(2,'0')}</span><h3>{cat.name}</h3><p>{cat.count} project{cat.count>1?'s':''}</p></div></Link></motion.div>)}</div>
      </section>

      <section className="section">
        <SectionHeading eyebrow="Currently Building" title="Work In Progress"/>
        <div className="ongoing-grid">{ongoing.map(project => <Link key={project.id} className="ongoing-card" to={`/projects/${project.slug}`}><div className="image-wrap"><img src={project.coverImage} alt={project.title}/><span className="status-label">{project.status}</span></div><h3>{project.title}</h3><p>{project.location}</p><div className="progress-row"><div><span style={{width:`${project.progress}%`}}/></div><strong>{project.progress}%</strong></div><small>Expected completion · {project.year}</small></Link>)}</div>
      </section>

      <section className="section dark-section">
        <SectionHeading eyebrow="Our Expertise" title="From First Line to Final Finish."/>
        <div className="services-list">{services.map((service,i)=><Link key={service.title} to="/services"><span>{String(i+1).padStart(2,'0')}</span><h3>{service.title}</h3><p>{service.description}</p><Icons.arrowRight size={20}/></Link>)}</div>
      </section>

      <section className="section split-section">
        <motion.div className="split-image" {...reveal}><img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85" alt="Construction team reviewing plans"/><span>Precision in every process</span></motion.div>
        <motion.div className="split-copy" {...reveal}><span className="eyebrow">Why Choose Us</span><h2>Built on clarity.<br/>Defined by quality.</h2><p>We bring structure to complex projects and care to every stage of construction.</p><ul><li><strong>Quality construction</strong><span>Carefully selected materials and exacting site standards.</span></li><li><strong>Transparent execution</strong><span>Clear decisions, documented progress and open communication.</span></li><li><strong>Reliable management</strong><span>Disciplined planning that protects cost and time.</span></li></ul></motion.div>
      </section>

      <section className="section brochure-section">
        <div className="brochure-intro"><SectionHeading eyebrow="Premium Project Documentation" title="Go Beyond The Photographs." text="Explore the details behind our projects through comprehensive brochures featuring layouts, specifications, materials and construction insights."/><p className="pay-note">Each brochure is available for an independent one-time price.</p></div>
        <div className="brochure-grid">{brochures.slice(0,3).map(b=>{const p=projects.find(x=>x.id===b.projectId);if(!p)return null;return <motion.div className="brochure-card" key={b.id} {...reveal}><div><img src={p.coverImage} alt={p.title}/><span><Icons.lock size={16}/></span></div><h3>{b.title}</h3><p>{p.title}</p><div><strong>₹{b.price}</strong><Link to={`/projects/${p.slug}`}>View Brochure <Icons.arrowRight size={15}/></Link></div></motion.div>})}</div>
      </section>

      <section className="section testimonials">
        <SectionHeading eyebrow="Client Stories" title="Trust, Earned in Practice."/>
        <div className="testimonial-grid">{testimonials.map(t=><motion.blockquote key={t.name} {...reveal}><span>“</span><p>{t.review}</p><footer><strong>{t.name}</strong><small>{t.project}</small></footer></motion.blockquote>)}</div>
      </section>

      <section className="contact-banner"><div><span>Begin a Conversation</span><h2>Planning Your Next Project?</h2><p>Let’s discuss your vision and build something that lasts.</p></div><div><Link className="button light" to="/contact">Contact Us</Link><Link className="button ghost-light" to="/contact">Request a Consultation</Link></div></section>
    </>
  )
}
