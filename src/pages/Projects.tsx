import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, SlidersHorizontal, MoveUpRight, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'

export default function Projects() {
  const [category,setCategory]=useState('All Projects')
  const [search,setSearch]=useState('')
  const [status,setStatus]=useState('Any status')
  const [location,setLocation]=useState('Any location')
  const [sort,setSort]=useState('Recently Completed')
  const [visible,setVisible]=useState(9)
  const [filtersOpen,setFiltersOpen]=useState(false)
  const categories=['All Projects','Residential','Commercial','Industrial','Institutional','Renovation','Interior & Turnkey']
  const filtered=useMemo(()=>{
    let list=projects.filter(p=>(category==='All Projects'||p.category===category)&&(!search||`${p.title} ${p.location} ${p.category}`.toLowerCase().includes(search.toLowerCase()))&&(status==='Any status'||p.status===status)&&(location==='Any location'||p.location.includes(location)))
    if(sort==='Oldest Projects') list=[...list].sort((a,b)=>a.year-b.year)
    else if(sort==='Most Popular') list=[...list].sort((a,b)=>b.popularity-a.popularity)
    else list=[...list].sort((a,b)=>b.year-a.year)
    return list
  },[category,search,status,location,sort])

  return (
    <div className="page projects-page">
      <header className="page-header"><span>Project Archive</span><h1>Explore Our Projects</h1><p>A collection of spaces, structures and developments brought to life through thoughtful planning and quality construction.</p></header>
      <div className="filter-bar">
        <div className="category-tabs">{categories.map(c=> <button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <button className="filter-toggle" onClick={()=>setFiltersOpen(true)}><SlidersHorizontal size={17}/> Filters</button>
      </div>
      <div className="search-sort"><label><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, location or category"/></label><select value={sort} onChange={e=>setSort(e.target.value)}><option>Recently Completed</option><option>Oldest Projects</option><option>Most Popular</option></select></div>
      {filtersOpen&&<div className="filter-drawer"><button className="drawer-close" onClick={()=>setFiltersOpen(false)}><X/></button><h3>Refine projects</h3><label>Location<select value={location} onChange={e=>setLocation(e.target.value)}><option>Any location</option>{[...new Set(projects.map(p=>p.city))].map(c=><option key={c}>{c}</option>)}</select></label><label>Status<select value={status} onChange={e=>setStatus(e.target.value)}><option>Any status</option><option>Completed</option><option>Under Construction</option></select></label></div>}
      <div className="project-count"><span>{filtered.length} projects</span></div>
      {filtered.length?<div className="project-grid">{filtered.slice(0,visible).map((p,i)=><motion.div layout key={p.id} className={`project-card project-card-${i%3}`}><Link to={`/projects/${p.slug}`}><div className="image-wrap"><img src={p.coverImage} alt={p.title}/><span className="card-arrow"><MoveUpRight size={18}/></span></div><div className="project-meta"><div><h3>{p.title}</h3><p>{p.location}</p></div><span>{p.category}<br/>{p.year} · {p.status}</span></div></Link></motion.div>)}</div>:<div className="empty-state"><h2>No projects found</h2><p>Try adjusting your filters or search term.</p><button className="button" onClick={()=>{setCategory('All Projects');setSearch('');setStatus('Any status');setLocation('Any location')}}>Clear filters</button></div>}
      {visible<filtered.length&&<button className="load-more" onClick={()=>setVisible(v=>v+6)}>Load More Projects</button>}
    </div>
  )
}
