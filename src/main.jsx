import { createRoot } from 'react-dom/client'
import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './Home.jsx'
import Projects from './Projects.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <div className="page">
      <nav className="menu"><Link to="/">Home</Link><Link to="/projects">Projects</Link></nav>
      <Routes>
        <Route path="/projects" element={<Projects />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <div className="road" aria-hidden="true">
        <div className="truck"><div className="bed" /><div className="cab" /><i /><i /></div>
      </div>
    </div>
  </HashRouter>,
)
