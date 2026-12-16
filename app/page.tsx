import Link from "next/link";

const projects = [
  { no: "01", name: "Daredevil's Eye", type: "Assistive technology · AI vision", desc: "A camera-based assistant exploring how computer vision and spoken guidance can make everyday environments more accessible.", tag: "IN DEVELOPMENT", visual: "vision" },
  { no: "02", name: "Bee Biped", type: "Robotics · Locomotion", desc: "A compact two-legged robot built to explore balance, mechanical design and controlled movement.", tag: "ROBOTICS", visual: "robot" },
  { no: "03", name: "Line Following Robot", type: "Embedded systems · Control", desc: "A practical autonomous robotics build focused on sensing, feedback and reliable motion.", tag: "AUTONOMY", visual: "line" }
];

function SignalGraphic() {
  return <div className="signal-graphic" aria-hidden="true"><div className="signal-ring ring-one" /><div className="signal-ring ring-two" /><div className="signal-ring ring-three" /><div className="signal-core"><span>K</span></div><i className="signal-node node-a" /><i className="signal-node node-b" /><i className="signal-node node-c" /><div className="signal-cross cross-a" /><div className="signal-cross cross-b" /><span className="graphic-label label-a">SYSTEM / 001</span><span className="graphic-label label-b">BUILD · TEST · LEARN</span></div>;
}

export default function Home() {
  return <>
    <section className="hero section-wrap">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse" /> INDEPENDENT ENGINEERING & TECHNOLOGY</div>
        <h1>Ideas are easy.<br /><em>Making them work</em><br />is the point.</h1>
        <p className="hero-intro">A growing collection of engineering projects, experiments and practical technology — built with curiosity, tested in the real world.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/projects">Explore the work <span>↗</span></Link><Link className="text-link" href="/about">A little about me <span>↗</span></Link></div>
        <div className="hero-meta"><span>BASED IN KHULNA, BANGLADESH</span><span>ECE · ROBOTICS · EMBEDDED · AI</span></div>
      </div>
      <SignalGraphic />
      <div className="hero-index">K / 26<br /><span>ENGINEERING LOG</span></div>
    </section>

    <section className="ticker" aria-label="Areas of work"><div className="ticker-track"><span>EMBEDDED SYSTEMS</span><b>✳</b><span>ROBOTICS</span><b>✳</b><span>COMPUTER VISION</span><b>✳</b><span>PROTOTYPING</span><b>✳</b><span>HARDWARE</span><b>✳</b><span>EMBEDDED SYSTEMS</span><b>✳</b><span>ROBOTICS</span></div></section>

    <section className="section-wrap section-block">
      <div className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Built, not just imagined.</h2></div><Link className="text-link" href="/projects">All projects <span>↗</span></Link></div>
      <div className="project-grid">
        {projects.map((p) => <Link href="/projects" className="project-card" key={p.no}>
          <div className={"project-art art-" + p.visual}><span className="art-index">{p.no} / PROJECT</span><div className="art-symbol">{p.visual === "vision" ? <><div className="eye-outer"><div className="eye-inner" /></div><span className="art-coord">23.8103° N<br />90.4125° E</span></> : p.visual === "robot" ? <div className="robot-shape"><i /><i /><i /><i /><b /></div> : <div className="track-shape"><i /><i /><i /></div>}</div><span className="art-tag">{p.tag}</span></div>
          <div className="project-info"><div><span className="project-type">{p.type}</span><h3>{p.name}</h3><p>{p.desc}</p></div><span className="card-arrow">↗</span></div>
        </Link>)}
      </div>
    </section>

    <section className="shop-band">
      <div className="section-wrap shop-band-inner"><div><span className="eyebrow">THE PRACTICAL SIDE</span><h2>Good ideas need<br /><em>the right components.</em></h2><p>Kundu Electronics brings useful electronic components and practical solutions closer to students, makers and builders.</p><Link href="/shop" className="button button-light">Visit Kundu Electronics <span>↗</span></Link></div><div className="component-stack" aria-hidden="true"><div className="component-chip chip-one">ATmega328P</div><div className="component-chip chip-two">SENSOR / 04</div><div className="component-chip chip-three">5V · GND · DATA</div><div className="component-wire" /></div></div>
    </section>

    <section className="section-wrap section-block final-cta"><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let's make something<br /><em>useful.</em></h2><Link className="button button-primary" href="/contact">Get in touch <span>↗</span></Link></section>
  </>;
}
