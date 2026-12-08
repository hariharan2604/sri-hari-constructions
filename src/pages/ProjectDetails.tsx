import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, LockKeyhole, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import { brochures } from '../data/brochures'
import { usePurchase } from '../context/PurchaseContext'
import { SectionHeading } from '../components/common'

export default function ProjectDetails() {
  const { slug }=useParams()
  const navigate=useNavigate()
  const project=projects.find(p=>p.slug===slug)
  const brochure=brochures.find(b=>b.id===project?.brochureId)
  const {isPurchased,purchaseBrochure}=usePurchase()
  const [modal,setModal]=useState(false)
  const [success,setSuccess]=useState(false)
  if(!project)return <div className="empty-state page"><h1>Project not found</h1><Link className="button" to="/projects">Back to projects</Link></div>
  const purchased=brochure?isPurchased(brochure.id):false
  const related=projects.filter(p=>p.id!==project.id&&(p.category===project.category||p.city===project.city)).slice(0,3)
  const simulatePurchase=()=>{if(brochure){purchaseBrochure(brochure.id);setSuccess(true)}}
  const downloadBrochure=()=>{
    if(!brochure)return
    const content=`BUILDCRAFT DEMO BROCHURE\n\n${brochure.title}\n${project.title}\n\nThis generated placeholder represents the purchased brochure document.\n\nIncluded:\n${brochure.included.join('\n')}`
    const blob=new Blob([content],{type:'text/plain'})
    const url=URL.createObjectURL(blob)
    const link=document.createElement('a')
    link.href=url
    link.download=`${brochure.id}-demo.txt`
    link.click()
    URL.revokeObjectURL(url)
  }
  return (
    <div className="project-detail">
      <section className="detail-hero"><img src={project.coverImage} alt={project.title}/><div/><button onClick={()=>navigate(-1)}><ArrowLeft size={18}/> Back</button><div className="detail-title"><span>{project.category} · {project.location}</span><h1>{project.title}</h1></div></section>
      <section className="detail-intro"><div><span className="eyebrow">Project Overview</span><h2>{project.description}</h2></div><dl><div><dt>Location</dt><dd>{project.location}</dd></div><div><dt>Construction Type</dt><dd>{project.constructionType}</dd></div><div><dt>Status</dt><dd>{project.status}</dd></div><div><dt>Completion</dt><dd>{project.year}</dd></div></dl></section>
      <section className="public-specs"><SectionHeading eyebrow="Selected Specifications" title="Public Project Information"/><div>{Object.entries(project.publicFields).map(([key,value])=><div key={key}><span>{key.replace(/([A-Z])/g,' $1')}</span><strong>{value}</strong></div>)}</div></section>
      <section className="gallery-section"><SectionHeading eyebrow="Project Gallery" title="Inside the Work"/><div className="detail-gallery">{project.publicGallery.map((img,i)=><motion.img key={img} src={img} alt={`${project.title} view ${i+1}`} {...{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:true},transition:{duration:.6}}}/>)}</div></section>
      {brochure&&<section className="locked-section"><div className="locked-preview"><img src={project.coverImage} alt="Locked brochure preview"/><div className="lock-blur"/><span className="lock-badge"><LockKeyhole size={22}/></span></div><div className="locked-copy"><span className="eyebrow">Premium Project Brochure</span><h2>Discover the complete details of this project.</h2><p>{brochure.description}</p><ul>{brochure.included.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><div className="brochure-specs"><span>{brochure.format} · {brochure.pages} pages</span><strong>₹{brochure.price}</strong></div>{purchased?<div className="purchased-actions"><span><Check size={16}/> Demo purchase complete</span><Link className="button" to={`/brochures/${brochure.id}`}>View Brochure</Link><button className="text-button" onClick={downloadBrochure}>Download Brochure</button></div>:<button className="button" onClick={()=>{setSuccess(false);setModal(true)}}>Unlock Brochure <ArrowRight size={16}/></button>}</div></section>}
      <section className="related-section"><SectionHeading eyebrow="Continue Exploring" title="Related Projects"/><div className="related-grid">{related.map(p=><Link key={p.id} to={`/projects/${p.slug}`}><img src={p.coverImage} alt={p.title}/><h3>{p.title}</h3><p>{p.location}</p></Link>)}</div></section>

      {modal&&brochure&&<div className="modal-backdrop" onClick={()=>setModal(false)}><motion.div className="purchase-modal" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal(false)}><X/></button>{success?<div className="success-state"><span><Check/></span><h2>Brochure unlocked</h2><p>This demo purchase has been saved on this device.</p><Link className="button" to={`/brochures/${brochure.id}`}>Open Brochure</Link></div>:<><span className="demo-label">DEMO MODE</span><h2>Purchase Brochure</h2><div className="modal-project"><img src={project.coverImage} alt={project.title}/><div><strong>{brochure.title}</strong><span>{project.title}</span></div></div><div className="modal-includes">{brochure.included.slice(0,4).map(x=><span key={x}><Check size={14}/>{x}</span>)}</div><div className="modal-total"><span>Total</span><strong>₹{brochure.price}</strong></div><button className="button full" onClick={simulatePurchase}>Simulate Secure Payment</button><small>No real payment details are collected. This action is for demonstration only.</small></>}</motion.div></div>}
    </div>
  )
}
