import { Link } from 'react-router-dom'
export default function NotFound(){return <div className="empty-state page"><span>404</span><h1>Page not found</h1><p>The page you are looking for may have moved.</p><Link className="button" to="/">Return home</Link></div>}
