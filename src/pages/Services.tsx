import { Link } from 'react-router-dom'
import { Icons } from '../components/icons'
import { motion } from 'framer-motion'
import { services } from '../data/services'
import { projects } from '../data/projects'
import { reveal } from '../components/common'

export default function Services(){
 const images=['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1459767129954-1b1c1f9b9ace?auto=format&fit=crop&w=1000&q=85','https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=85']
 return <div className="page services-page"><header className="page-header"><span>Our Expertise</span><h1>One Practice. Complete Delivery.</h1><p>Integrated construction services for residential, commercial and institutional spaces.</p></header><div className="service-details">{services.map((service,i)=><motion.article key={service.title} {...reveal}><div className="service-image"><img src={images[i]} alt={service.title}/><span>{String(i+1).padStart(2,'0')}</span></div><div className="service-copy"><h2>{service.title}</h2><p>{service.description}</p><h4>Key capabilities</h4><ul>{service.capabilities.map(x=><li key={x}>{x}</li>)}</ul><Link to="/contact">Discuss a project <Icons.arrowRight size={16}/></Link></div></motion.article>)}</div><section className="contact-banner"><div><span>Expertise for every scale</span><h2>Bring Us Your Next Project.</h2></div><Link className="button light" to="/contact">Start a Conversation</Link></section></div>
}
