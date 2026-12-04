import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';

export default function App() {
  return <div className="app-shell"><Navbar /><main className="main-content"><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<div className="panel"><h1>Page not found</h1><p>Use the navigation to return to the weather dashboard.</p></div>} />
  </Routes></main><footer>SkyCast <span>·</span> Weather, made clear.</footer></div>;
}
