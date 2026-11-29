import Reveal from "./Reveal";
import "./explore.css";

export default function Cta() {
  return (
    <section className="cta section dark-top">
      <div className="wrap">
        <Reveal><h2>Your perfect venue is closer than you think.</h2></Reveal>
        <Reveal delay={0.1}>
          <a className="btn b-gold gb gb-dark" href="#explore">Explore venues</a>
          <a className="btn b2" href="#featured">See top picks</a>
        </Reveal>
      </div>
    </section>
  );
}
