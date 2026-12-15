
import React from 'react';

import facemaskImage from '../assets/facemask.jpg';
import biyahegoImage from '../assets/biyahego.jpg';
import trackerImage from '../assets/tracker.jpg';

const projects = [
  {
    title: 'Real-Time Face Mask Compliance Checker',
    description:
      'A web application that uses real-time face detection to check whether people are wearing face masks properly.',
    contribution:
      'My contribution: Worked on the user interface and visual design.',
    image: facemaskImage,
    tags: ['UI Development', 'Group Project']
  },
  {
    title: 'BIYAHEGO',
    description:
      'A transportation application designed to help commuters in Butuan City check routes, compare fares, and manage their journeys.',
    contribution:
      'My contribution: Developed the backend of the application.',
    image: biyahegoImage,
    tags: ['Backend Development', 'Group Project']
  },
  {
    title: 'Allowance Tracker',
    description:
      'A personal finance application that helps users manage their allowance, track expenses and income, and monitor their budget.',
    contribution:
      'My contribution: Worked on the frontend implementation, which was later further improved by a teammate.',
    image: trackerImage,
    tags: ['Frontend Development', 'Group Project']
  }
];

export default function Projects() {
  return (
    <section id="projects" className="wrap section">
      <p className="eyebrow">03 / PROJECTS</p>

      <h2>My Projects.</h2>

      <p>
        Academic group projects where I applied my
        knowledge and collaborated with teammates
        to develop practical applications.
      </p>

      <div className="grid projects">
        {projects.map((project) => (
          <article className="card project" key={project.title}>
            <a
              href={project.image}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />
            </a>

            <div className="projectbody">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              

              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
