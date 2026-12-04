import { NavLink } from 'react-router-dom';
import { CloudSun } from 'lucide-react';

export default function Navbar() {
  return <header className="navbar"><NavLink to="/" className="brand"><span className="brand-icon"><CloudSun size={22}/></span><span>skycast</span></NavLink>
    <nav aria-label="Main navigation"><NavLink to="/" end>Weather</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink></nav>
  </header>;
}
