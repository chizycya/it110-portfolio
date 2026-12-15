
import React from 'react';
import { profile } from '../data';
import myPhoto from '../assets/my.jpg';

export default function Home() {
  return (
    <section id="home" className="hero wrap">
      <div>
        <span className="eyebrow">
          ASPIRING IT PROFESSIONAL
        </span>

        <p className="intro">Hello, I'm</p>

        <h1>
          {profile.name}<span>.</span>
        </h1>

        <h2>IT Student &amp; Aspiring Web Developer</h2>

        <p>
          I'm an Information Technology student at Caraga
          State University with a passion for web development,
          technology, and continuous learning. I enjoy
          exploring new technologies and developing my skills
          through hands-on projects.
        </p>

        <div className="actions">
  <a className="btn primary" href="#projects">
    View Projects ↗
  </a>

  <a className="btn" href="#certifications">
    View Certifications ↗
  </a>
</div>

        <p className="small muted">
          Caraga State University · Philippines
        </p>
      </div>

      <div className="portrait">
        <img
          src={myPhoto}
          alt="Jamella Rose G. Moral"
        />
      </div>
    </section>
  );
}
