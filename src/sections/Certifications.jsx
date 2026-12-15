import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import htmlCertificate from '../assets/html.jpg';
import cssCertificate from '../assets/css.jpg';
import jsCertificate from '../assets/js.jpg';

const certificates = [
  {
    title: 'HTML Certificate',
    description: 'Completed HTML fundamentals through SoloLearn.',
    image: htmlCertificate,
    tags: ['HTML', 'Web Development']
  },
  {
    title: 'CSS Certificate',
    description: 'Completed CSS fundamentals through SoloLearn.',
    image: cssCertificate,
    tags: ['CSS', 'Web Design']
  },
  {
    title: 'JavaScript Certificate',
    description: 'Completed JavaScript fundamentals through SoloLearn.',
    image: jsCertificate,
    tags: ['JavaScript', 'Programming']
  }
];

export default function Certifications() {
  const [activeIndex, setActiveIndex] = useState(null);

  function nextCertificate() {
    setActiveIndex((current) =>
      (current + 1) % certificates.length
    );
  }

  function previousCertificate() {
    setActiveIndex((current) =>
      (current - 1 + certificates.length) %
      certificates.length
    );
  }

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      }

      if (event.key === 'ArrowRight') {
        nextCertificate();
      }

      if (event.key === 'ArrowLeft') {
        previousCertificate();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  return (
    <section id="certifications" className="wrap section">
      <p className="eyebrow">04 / CERTIFICATIONS</p>

      <h2>My Certifications.</h2>

      <p>
        My achievements and certifications that demonstrate
        my knowledge and skills in web development.
      </p>

      <div className="grid projects">
        {certificates.map((certificate, index) => (
          <article
            className="card project"
            key={certificate.title}
          >
            <button
              type="button"
              className="certificate-image-button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${certificate.title}`}
            >
              <img
                src={certificate.image}
                alt={certificate.title}
                loading="lazy"
              />
            </button>

            <div className="projectbody">
              <h3>{certificate.title}</h3>

              <p>Issued by SoloLearn</p>

              <p>{certificate.description}</p>

              <div className="tags">
                {certificate.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="social">
                <button
                  type="button"
                  className="certificate-view-link"
                  onClick={() => setActiveIndex(index)}
                >
                  View Certificate ↗
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeIndex !== null && createPortal(
        <div
          className="certificate-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Certificate viewer"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close certificate"
            onClick={() => setActiveIndex(null)}
            autoFocus
          >
            ✕
          </button>

          <button
            type="button"
            className="lightbox-arrow lightbox-prev"
            aria-label="Previous certificate"
            onClick={(event) => {
              event.stopPropagation();
              previousCertificate();
            }}
          >
            ❮
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <h3>{certificates[activeIndex].title}</h3>

            <img
              src={certificates[activeIndex].image}
              alt={certificates[activeIndex].title}
            />

            <p className="lightbox-counter" aria-live="polite">
              {activeIndex + 1} / {certificates.length}
            </p>
          </div>

          <button
            type="button"
            className="lightbox-arrow lightbox-next"
            aria-label="Next certificate"
            onClick={(event) => {
              event.stopPropagation();
              nextCertificate();
            }}
          >
            ❯
          </button>
             </div>,
        document.body
      )}
    </section>
  );
}