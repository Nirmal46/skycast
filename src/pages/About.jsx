import { Cloud, Code2, Database, Route } from 'lucide-react';
const stack = [
  { icon: Code2, title: 'React + Vite', text: 'A component-based interface with a fast development server and production build.' },
  { icon: Route, title: 'React Router', text: 'Client-side routes keep Weather, About, and Contact views inside one application.' },
  { icon: Cloud, title: 'Open-Meteo API', text: 'Current temperature, humidity, apparent temperature, weather code, and wind speed.' },
  { icon: Database, title: 'Browser Local Storage', text: 'Persists the preferred temperature unit and color theme between visits.' }
];
export default function About() { return <div className="page-wrap subpage"><p className="eyebrow">ABOUT THE PROJECT</p><h1>Small details.<br/><em>Clear forecasts.</em></h1><p className="intro">SkyCast is a responsive, client-side weather application built to demonstrate modern React fundamentals: reusable components, route-based navigation, asynchronous API requests, and persistent user preferences.</p><div className="stack-grid">{stack.map(({icon: Icon,title,text}) => <article className="panel stack-card" key={title}><Icon size={22}/><h3>{title}</h3><p>{text}</p></article>)}</div><div className="panel info-panel"><h2>How it works</h2><p>The dashboard loads Kathmandu when the application first mounts. Choosing another city updates controlled state, which triggers a new request through an effect. The API response is converted into readable weather conditions and displayed in the interface. Preferences are read from and written to Local Storage.</p></div></div>; }
