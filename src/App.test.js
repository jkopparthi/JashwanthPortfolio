import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import Card from './components/Card';
import Tag from './components/Tag';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

test('home page shows basic information', () => {
  renderAt('/');
  expect(
    screen.getByRole('heading', {
      name: /Jashwanth Rami Kopparthi/i,
      level: 1,
    }),
  ).toBeInTheDocument();
});

test.each([
  ['/work', 'Work'],
  ['/skills', 'Skills'],
  ['/resources', 'Resources'],
  ['/setup', 'Developer Setup'],
])('route %s renders the %s section', (path, heading) => {
  renderAt(path);
  expect(
    screen.getByRole('heading', { name: heading, level: 2 }),
  ).toBeInTheDocument();
});

test('navigation links are present', () => {
  renderAt('/');
  expect(screen.getByRole('link', { name: 'Work' })).toBeInTheDocument();
});

test('Card renders title, link and tags', () => {
  render(
    <Card
      title="Demo"
      description="Desc"
      link="https://example.com"
      tags={['A']}
    />,
  );
  expect(screen.getByText('Demo')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /view project/i })).toHaveAttribute(
    'href',
    'https://example.com',
  );
  expect(screen.getByText('A')).toBeInTheDocument();
});

test('Tag renders its label', () => {
  render(<Tag label="React" />);
  expect(screen.getByText('React')).toBeInTheDocument();
});
