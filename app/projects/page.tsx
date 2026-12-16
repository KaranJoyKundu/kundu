import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Projects", description: "Engineering projects and real-world builds." };
const projects = [
  ["01","Daredevil's Eye","Assistive technology / AI vision","A vision-assisted guide designed around camera input and spoken feedback, with Bangla-first interaction.","AI · ACCESSIBILITY"],
  ["02","Bee Biped Robot","Robotics / Mechanical systems","A two-legged robot project exploring mechanical structure, movement and control.","ROBOTICS"],
  ["03","Line Following Robot","Embedded systems / Control","A sensor-driven mobile robot focused on line detection, motor control and repeatable navigation.","AUTONOMY"],
  ["04","Soccer Bot","Robotics / Competition build","A compact robotics build for interactive play and competition-style challenges.","ROBOTICS"],
  ["05","RC Speed Battle","Electronics / Remote control","A remote-controlled speed project combining electronics, mechanical design and hands-on tuning.","RC SYSTEMS"],
  ["06","Arduino Radar Station","Embedded systems / Sensing","A radar-style distance visualizer combining ultrasonic sensing, servo movement and a live dashboard.","SENSING"]
];
export default function Projects(){return <div className="page-shell"><div className="page-hero"><span className="eyebrow">01 / THE WORK</span><h1>Projects with<br /><em>a purpose.</em></h1><p>Real builds, experiments and iterations. Each project is a record of learning by making — including the parts that need another try.</p></div><div className="project-list">{projects.map(([n,name,type,desc,tag])=><article className="project-row" key={n}><span className="row-number">{n}</span><div className="row-art"><span>{n}</span><div className="row-orbit" /></div><div className="row-content"><span className="project-type">{type}</span><h2>{name}</h2><p>{desc}</p><span className="eyebrow">{tag}</span></div><Link href="/contact" className="row-link" aria-label={"Ask about "+name}>↗</Link></article>)}</div><div className="page-end-note">MORE BUILDS ARE IN PROGRESS. THIS LOG WILL KEEP GROWING.</div></div>}
