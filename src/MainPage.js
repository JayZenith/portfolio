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
    text: 'Continual learning on Continual ImageNet, made class-incremental: 300 tasks, one shared head, no task hints. Tested how selective weight resets (SWR) and replay trade off learning new classes against remembering old ones, 6 seeds each. SWR keeps the network learning, but it was resetting the head rows of classes it stopped training, which erased them. Leaving the head out of SWR keeps that memory.',
  },
  {
    name: 'PREDICT',
    links: [{ label: 'code', href: 'https://github.com/JayZenith/PREDICTv888' }],
    text: "RL on coding agents (Qwen3-1.7B, MBPP, real interpreter feedback). Two matched agents: one predicts each test's result before running it, one just reacts. With a cost per test run, the reactive agent learned to quit after its first failed test. The predictive one never did and won all 3 seeds. Its predictions were mostly wrong, so the gain isn't foresight.",
  },
  {
    name: 'GLYPH',
    links: [
      { label: 'write-up', href: 'https://jayzenith.github.io/GLYPH/' },
      { label: 'code', href: 'https://github.com/JayZenith/GLYPH' },
    ],
    text: 'End-to-end post-training for a Qwen3-4B Rust coding agent: synthetic traces, full SFT, RL on real Cargo execution, pass@8 evals, and a TUI to watch it work. RL edged out SFT but not significantly, and auditing my own write-up turned up claims I had to correct.',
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
        <p>I train models and run experiments on how they learn: RL post-training for coding agents, and continual learning on image classifiers.</p>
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
