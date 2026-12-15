
import React from 'react';
import { profile } from '../data';

export function External({ url, children }) {
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children} ↗
    </a>
  );
}

export default function Links() {
  return (
    <div className="social">
      <External url={profile.github}>
        GitHub
      </External>

      <External url={profile.facebook}>
        Facebook
      </External>
    </div>
  );
}
