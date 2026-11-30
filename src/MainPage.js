import React from 'react';

const profileLinks = [
  { label: 'github', href: 'https://github.com/JayZenith' },
  { label: 'x', href: 'https://twitter.com/jayz3nith' },
  { label: 'email', href: 'mailto:jayzenith248@gmail.com' },
  { label: 'resume', href: '/resume.pdf' },
];

const projects = [
  {
    name: 'CL',
    title: 'Plasticity vs. memory in class-incremental learning',
    href: 'https://jayzenith.github.io/CL/BLOG.html',
    links: [
      { label: 'write-up', href: 'https://jayzenith.github.io/CL/BLOG.html' },
      { label: 'code', href: 'https://github.com/JayZenith/CL' },
    ],
    points: [
      "Made Dohare et al.'s Continual ImageNet (Nature 2024, 300 tasks of 2 new classes) class-incremental: one shared head, no task hints. Plain backprop, SWR weight resets, and replay, 6 seeds each.",
      'SWR keeps plasticity: 85.5% vs. 81.6% on tasks 250–299. With replay it remembers the most: 30.1% vs. 20.4% on tasks 0–19 among all seen classes. Paired 95% CIs exclude 0 for both.',
      'But SWR on the head silently resets the classes it stops training back to init. Leaving the head out brings recent tasks from 53% back to 76%.',
    ],
  },
  {
    name: 'PREDICT',
    title: 'Predict-before-test coding agents',
    href: 'https://github.com/JayZenith/PREDICTv888',
    links: [
      { label: 'code', href: 'https://github.com/JayZenith/PREDICTv888' },
      { label: 'earlier 4B write-up', href: 'https://jayzenith.github.io/PREDICT/' },
    ],
    points: [
      "SFT and GRPO on Qwen3-1.7B over MBPP with real interpreter feedback. Two matched arms; the predictive one predicts each test's return value. Patched PRIME-RL to fit full fine-tuning on 24 GB GPUs.",
      'With a cost per test run, the reactive agent learned to quit after its first failed test in 3 of 4 runs. The predictive one never did and won all 3 seeds: 291 vs. 268 of 500.',
      "Only 37–38% of predictions were right, so it wasn't prediction accuracy that helped.",
    ],
  },
  {
    name: 'GLYPH',
    title: 'Rust coding-agent post-training',
    href: 'https://jayzenith.github.io/GLYPH/',
    links: [
      { label: 'write-up', href: 'https://jayzenith.github.io/GLYPH/' },
      { label: 'code', href: 'https://github.com/JayZenith/GLYPH' },
    ],
    points: [
      'Qwen3-4B on real Cargo execution: verified synthetic traces, full SFT, 4-GPU RLVR, pass@8 eval, live TUI, published Prime Intellect environment.',
      'RL reached 102/150 valid@8 vs. 95 for SFT, not significant. Audited my own write-up, found reward and provenance errors, corrected them publicly.',
    ],
  },
  {
    name: 'Open source',
    title: 'Merged PRs',
    links: [],
    points: [
      <>llama.cpp: CUDA support for GGML_OP_FILL, needed by Qwen3-Next (<a href="https://github.com/ggml-org/llama.cpp/pull/17851" target="_blank" rel="noreferrer">#17851</a>).</>,
      <>llama.cpp: removed a per-token O(vocab) allocation in sampling, 2.2× faster at 32K vocab (<a href="https://github.com/ggml-org/llama.cpp/pull/18365" target="_blank" rel="noreferrer">#18365</a>).</>,
      <>sglang: validation fix for diffusion output_quality (<a href="https://github.com/sgl-project/sglang/pull/19530" target="_blank" rel="noreferrer">#19530</a>).</>,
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
        <p>
          Research engineer. I run controlled ML experiments, multiple seeds and matched baselines,
          and report what holds up, including when it doesn't.
        </p>
      </header>

      {projects.map((project) => (
        <section className="project" key={project.name}>
          <div className="project-head">
            <h2>
              {project.href ? (
                <a href={project.href} target="_blank" rel="noreferrer">{project.name}</a>
              ) : (
                project.name
              )}
            </h2>
            <span className="project-title">{project.title}</span>
            {project.links.map((link) => (
              <a key={link.label} className="tag" href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
          <ul>
            {project.points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

export default MainPage;
