import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Download, Minus, Plus } from 'lucide-react'
import { brochures } from '../data/brochures'
import { projects } from '../data/projects'
import { usePurchase } from '../context/PurchaseContext'

export default function BrochureViewer(){
  const {brochureId}=useParams()
  const brochure=brochures.find(b=>b.id===brochureId)
  const {isPurchased}=usePurchase()
  const [page,setPage]=useState(1)
  const [zoom,setZoom]=useState(100)
  if(!brochure)return <div className="empty-state page"><h1>Brochure not found</h1></div>
  const project=projects.find(p=>p.id===brochure.projectId)
  if(!project)return <div className="empty-state page"><h1>Project not found</h1></div>
  if(!isPurchased(brochure.id))return <div className="empty-state page"><h1>Brochure locked</h1><p>Complete the demo purchase from the project page to view this brochure.</p><Link className="button" to={`/projects/${project.slug}`}>Return to project</Link></div>
  const download=()=>{const content=`BUILDCRAFT DEMO BROCHURE\n\n${brochure.title}\n${project.title}\n\nThis generated placeholder represents the purchased brochure document.\n\nIncluded:\n${brochure.included.join('\n')}`;const blob=new Blob([content],{type:'text/plain'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`${brochure.id}-demo.txt`;a.click();URL.revokeObjectURL(url)}
  return <div className="viewer-page"><header><Link to={`/projects/${project.slug}`}><ArrowLeft size={16}/> Back to project</Link><div><strong>{brochure.title}</strong><span>{project.title}</span></div><button onClick={download}><Download size={16}/> Download</button></header><div className="viewer-toolbar"><button onClick={()=>setPage(p=>Math.max(1,p-1))}>‹</button><span>Page {page} / {brochure.pages}</span><button onClick={()=>setPage(p=>Math.min(brochure.pages,p+1))}>›</button><div/><button onClick={()=>setZoom(z=>Math.max(70,z-10))}><Minus size={15}/></button><span>{zoom}%</span><button onClick={()=>setZoom(z=>Math.min(150,z+10))}><Plus size={15}/></button></div><div className="document-stage"><article className="document-page" style={{transform:`scale(${zoom/100})`}}><div className="document-cover"><span>BUILDCRAFT / PROJECT DOCUMENTATION</span><h1>{project.title}</h1><p>{project.location}</p><img src={project.coverImage} alt=""/></div><div className="document-content"><span>Document preview · Page {page}</span><h2>{page===1?'Project Overview':brochure.included[(page-2)%brochure.included.length]}</h2><p>{project.description}</p><div className="document-spec-grid">{Object.entries(project.publicFields).map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div></div></article></div></div>
}
