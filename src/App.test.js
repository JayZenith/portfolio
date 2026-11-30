import { render, screen } from '@testing-library/react';
import App from './App';

test('renders every project', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'JAY ZENITH' })).toBeInTheDocument();
  for (const name of ['CL', 'PREDICT', 'GLYPH']) {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  }
});

test('links to the CL write-up and code', () => {
  render(<App />);
  const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
  expect(hrefs).toContain('https://jayzenith.github.io/CL/BLOG.html');
  expect(hrefs).toContain('https://github.com/JayZenith/CL');
});

test('has no resume link or open source section', () => {
  render(<App />);
  const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
  expect(hrefs).not.toContain('/resume.pdf');
  expect(screen.queryByRole('heading', { name: 'Open source' })).not.toBeInTheDocument();
});
