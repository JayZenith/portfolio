import React from 'react';

const profileLinks = [
  { label: 'github', href: 'https://github.com/JayZenith' },
  { label: 'x', href: 'https://twitter.com/jayz3nith' },
  { label: 'email', href: 'mailto:jayzenith248@gmail.com' },
];

const projects = [
  {
    name: 'CL',
    href: 'https://jayzenith.github.io/CL/BLOG.html',
    links: [
      { label: 'write-up', href: 'https://jayzenith.github.io/CL/BLOG.html' },
      { label: 'code', href: 'https://github.com/JayZenith/CL' },
    ],
    text: [
      "continual learning isn't remembering everything. humans forget too. it's being able to keep learning new stuff and hold on to what you replay.",
      "took sutton's continual imagenet and made it the hard version: one head for every class, no hint which task you're on. swr keeps the net learning new tasks, and with replay it remembers the most. but swr was quietly resetting the head rows of classes it stopped training, back to fresh init. take the head out of swr and that memory comes back.",
      "plasticity methods only ask \"is this weight useful right now\", never \"is this worth keeping\". next i want the model to pick what it replays itself, like sleep.",
    ],
  },
  {
    name: 'PREDICT',
    href: 'https://github.com/JayZenith/PREDICTv888',
    links: [
      { label: 'code', href: 'https://github.com/JayZenith/PREDICTv888' },
      { label: 'first try', href: 'https://jayzenith.github.io/PREDICT/' },
    ],
    text: [
      "can a coding agent get better by guessing what its tests will return before it runs them? trained two matched agents with rl, one that predicts and one that just reacts.",
      "the reactive one learned to give up after its first failed test. the predictive one never did, and won every seed. but its predictions were mostly wrong. so it wasn't foresight that helped. still figuring out what it was.",
      "first try on a 4b model looked like a win on one seed. second seed erased it.",
    ],
  },
  {
    name: 'GLYPH',
    href: 'https://jayzenith.github.io/GLYPH/',
    links: [
      { label: 'write-up', href: 'https://jayzenith.github.io/GLYPH/' },
      { label: 'code', href: 'https://github.com/JayZenith/GLYPH' },
    ],
    text: [
      "built a whole post-training stack for a rust coding agent to learn it end to end: synthetic traces, sft, rl on real cargo, evals, a tui to watch it work.",
      "rl beat sft a little, not significantly. then i audited my own write-up and found claims that didn't hold, and fixed them. that's where i learned to not trust a result until i've tried to break it.",
    ],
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
        <p>i run small ml experiments and try to break my own results before believing them.</p>
      </header>

      {projects.map((project) => (
        <section className="project" key={project.name}>
          <div className="project-head">
            <h2>
              <a href={project.href} target="_blank" rel="noreferrer">{project.name}</a>
            </h2>
            {project.links.map((link) => (
              <a key={link.label} className="tag" href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
          {project.text.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </section>
      ))}
    </main>
  );
}

export default MainPage;
