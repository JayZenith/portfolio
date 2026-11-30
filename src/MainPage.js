import React from 'react';

const profileLinks = [
  { label: 'github', href: 'https://github.com/JayZenith' },
  { label: 'x', href: 'https://twitter.com/jayz3nith' },
  { label: 'email', href: 'mailto:jayzenith248@gmail.com' },
];

const projects = [
  {
    name: 'CL',
    links: [
      { label: 'write-up', href: 'https://jayzenith.github.io/CL/BLOG.html' },
      { label: 'code', href: 'https://github.com/JayZenith/CL' },
    ],
    text: 'class-incremental continual imagenet. swr keeps the net learning, but resets the head rows of classes it stops training, erasing them. leaving the head out of swr fixes it.',
  },
  {
    name: 'PREDICT',
    links: [{ label: 'code', href: 'https://github.com/JayZenith/PREDICTv888' }],
    text: 'rl coding agents that predict test results before running them. the reactive agent learned to quit after one failed test. the predictive one never did and won every seed.',
  },
  {
    name: 'GLYPH',
    links: [
      { label: 'write-up', href: 'https://jayzenith.github.io/GLYPH/' },
      { label: 'code', href: 'https://github.com/JayZenith/GLYPH' },
    ],
    text: 'post-training stack for a rust coding agent: synthetic traces, sft, rl on real cargo execution, evals.',
  },
];

function MainPage() {
  return (
    <main className="site-shell">
      <header className="intro">
        <h1>JAY ZENITH</h1>
        <nav className="links" aria-label="Profile links">
          {profileLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </nav>
        <p>i do research on continual learning and rl post-training, and study what others are finding.</p>
      </header>

      {projects.map((project) => (
        <section className="project" key={project.name}>
          <div className="project-head">
            <h2>
              {project.name}
            </h2>
            {project.links.map((link) => (
              <a key={link.label} className="tag" href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
          <p>{project.text}</p>
        </section>
      ))}
    </main>
  );
}

export default MainPage;
