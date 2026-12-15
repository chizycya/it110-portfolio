
import React from 'react';

export default function About() {
  return (
    <section id="about" className="wrap section">
      <p className="eyebrow">01 / ABOUT ME</p>

      <h2>Curiosity meets technology.</h2>

      <div className="two">
        <div>
          <p>
            I am an Information Technology student at Caraga
            State University, developing my understanding of
            web systems and software development.
          </p>

          <p>
            My goal is to grow into a reliable developer who
            creates accessible and useful digital solutions.
            I am interested in interface design, programming,
            and solving everyday problems through technology.
          </p>

          <p>
            Outside academics, I enjoy playing mobile games
            and exploring new experiences that inspire my
            creativity.
          </p>
        </div>

        <article className="card">
          <h3>Education</h3>

          <p className="degree">
            Bachelor of Science in Information Technology
          </p>

          <p>Caraga State University</p>

          <span className="small">
            Currently pursuing
          </span>
        </article>
      </div>
    </section>
  );
}
