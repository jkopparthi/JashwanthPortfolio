import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import Card from './Card';
import Tag from './Tag';
import Section from './Section';
import ResourceItem from './ResourceItem';
import NavBar from './NavBar';

const meta = { title: 'Portfolio/Components' };
export default meta;

export const TagStory = { name: 'Tag', render: () => <Tag label="React" /> };

export const CardStory = {
  name: 'Card',
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <Card
        title="Sample Project"
        description="A short description of the project."
        link="https://example.com"
        tags={['React', 'Docker']}
      />
    </div>
  ),
};

export const SectionStory = {
  name: 'Section',
  render: () => (
    <Section title="Example">
      <p>Section content goes here.</p>
    </Section>
  ),
};

export const ResourceItemStory = {
  name: 'ResourceItem',
  render: () => (
    <ResourceItem
      title="React Documentation"
      summary="The official guide for learning modern React."
      link="https://react.dev"
    />
  ),
};

export const NavBarStory = {
  name: 'NavBar',
  render: () => (
    <MemoryRouter>
      <NavBar
        name="Jashwanth Rami Kopparthi"
        links={[
          { to: '/', label: 'Home' },
          { to: '/work', label: 'Work' },
        ]}
      />
    </MemoryRouter>
  ),
};
