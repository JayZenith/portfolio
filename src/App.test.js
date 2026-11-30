import { render, screen } from '@testing-library/react';
import App from './App';

test('renders every project on the resume', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'JAY ZENITH' })).toBeInTheDocument();
  for (const name of ['CL', 'PREDICT', 'GLYPH', 'Open source']) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  }
});

test('links to the CL write-up and code, and the resume', () => {
  render(<App />);
  const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
  expect(hrefs).toContain('https://jayzenith.github.io/CL/BLOG.html');
  expect(hrefs).toContain('https://github.com/JayZenith/CL');
  expect(hrefs).toContain('/resume.pdf');
});
