import { useState } from 'react'
import type { FormEvent } from 'react'
import { Icons } from '../components/icons'

export default function Contact(){
 const [submitted,setSubmitted]=useState(false)
 const [errors,setErrors]=useState<Record<string,string>>({})
 function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault()
  const data=new FormData(e.currentTarget)
  const next: Record<string,string>={}
  const name = String(data.get('name') || '').trim()
  const email = String(data.get('email') || '').trim()
  const phone = String(data.get('phone') || '').trim()
  const projectType = String(data.get('projectType') || '')
  if(!name)next.name='Please enter your name'
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))next.email='Enter a valid email'
  if(!phone)next.phone='Please enter a phone number'
  if(!projectType)next.projectType='Select a project type'
  setErrors(next);if(!Object.keys(next).length)setSubmitted(true)
 }
 return <div className="page contact-page"><header className="page-header"><span>Contact</span><h1>Let’s Build Something Enduring.</h1><p>Share a little about your project. Our team will respond within two business days.</p></header><section className="contact-layout"><div className="contact-info"><div><Icons.mapPin/><h3>Studio</h3><p>14 Cathedral Road<br/>Chennai, Tamil Nadu 600086</p></div><div><Icons.phone/><h3>Phone</h3><a href="tel:+914442218600">+91 44 4221 8600</a></div><div><Icons.mail/><h3>Email</h3><a href="mailto:studio@buildcraft.example">studio@buildcraft.example</a></div><div className="map-placeholder"><span>Map preview</span></div></div><form className="contact-form" onSubmit={handleSubmit}><h2>Project Enquiry</h2>{submitted&&<div className="form-success"><Icons.check size={17}/> Thank you. Your demo enquiry has been received.</div>}<div className="form-grid"><label>Full name *<input name="name" placeholder="Your name"/>{errors.name&&<small>{errors.name}</small>}</label><label>Email *<input name="email" type="email" placeholder="you@example.com"/>{errors.email&&<small>{errors.email}</small>}</label><label>Phone *<input name="phone" placeholder="+91"/>{errors.phone&&<small>{errors.phone}</small>}</label><label>Project type *<select name="projectType" defaultValue=""><option value="" disabled>Select type</option><option>Residential</option><option>Commercial</option><option>Industrial</option><option>Institutional</option><option>Renovation</option><option>Interior</option></select>{errors.projectType&&<small>{errors.projectType}</small> }</label><label>Location<input name="location" placeholder="City or project location"/></label><label>Approximate budget (optional)<input name="budget" placeholder="₹"/></label></div><label>Message<textarea name="message" rows={5} placeholder="Tell us about your project, timeline and requirements"/></label><button className="button" type="submit">Send Enquiry</button><small className="demo-note">Demo form — no information is sent to a server.</small></form></section></div>
}
