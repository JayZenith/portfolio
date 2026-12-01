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
    text: 'What happens to a network that never stops training: does it lose the ability to learn, and what does it forget? Tested on a class-incremental version of Continual ImageNet (300 tasks, one shared head). Selective weight resets (SWR) keep the network learning, and with replay it remembers the most. But SWR was also resetting what it had learned about classes it stopped seeing. Leaving the output layer out of SWR fixes that.',
  },
  {
    name: 'PREDICT',
    links: [{ label: 'code', href: 'https://github.com/JayZenith/PREDICTv888' }],
    text: "Can RL teach a model to anticipate what its actions will do? Coding gives ground truth: the agent predicts a test's result, runs it, and sees if it was right. Against a matched agent that just reacts, the reactive one learned to give up after its first failed test. The predicting one never did and won all 3 seeds. But its predictions were mostly wrong, so the gain wasn't foresight.",
  },
  {
    name: 'GLYPH',
    links: [
      { label: 'write-up', href: 'https://jayzenith.github.io/GLYPH/' },
      { label: 'code', href: 'https://github.com/JayZenith/GLYPH' },
    ],
    text: 'An RL post-training system for a Rust coding agent, built end to end to learn how these systems work: synthetic traces, SFT, RL on real Cargo execution, evals. RL edged out SFT but not significantly, and auditing my own write-up showed where I went wrong.',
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
        <p>I work on how models learn and keep learning: pretraining, RL post-training, and continual learning.</p>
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
