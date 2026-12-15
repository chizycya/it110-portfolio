
import React from 'react';

const groups = [
  [
    'Frontend Development',
    'HTML5',
    'CSS3',
    'React',
    'Responsive Design'
  ],
  [
    'Web & Programming Languages',
    'HTML',
    'CSS',
    'JavaScript',
    'Python'
  ],
  [
    'Development Tools',
    'Visual Studio Code',
    'Git',
    'GitHub',
    'Vite'
  ],
  [
    'Web Development Concepts',
    'Semantic HTML',
    'Flexbox',
    'CSS Grid',
    'Component-Based Development'
  ]
];

export default function Skills() {
  return (
    <section id="skills" className="wrap section">
      <p className="eyebrow">02 / SKILLS</p>

      <h2>My technical toolkit.</h2>

      <p>
        Technologies and development concepts I am learning
        and applying through academic and personal projects.
      </p>

      <div className="skills grid">
        {groups.map(([title, ...items]) => (
          <article className="card" key={title}>
            <h3>{title}</h3>

            <div className="tags">
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
