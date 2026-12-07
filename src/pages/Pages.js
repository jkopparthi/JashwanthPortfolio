import React from 'react';
import Section from '../components/Section';
import Card from '../components/Card';
import Tag from '../components/Tag';
import ResourceItem from '../components/ResourceItem';
import {
  basicInfo,
  work,
  skills,
  resources,
  developerSetup,
} from '../data/content';

export function Home() {
  return (
    <Section title="About Me">
      <div className="hero">
        <div>
          <h1>{basicInfo.name}</h1>
          <p className="lead">{basicInfo.title}</p>
          <p>{basicInfo.summary}</p>
          <p>
            Studying at {basicInfo.program} ·{' '}
            <a href={basicInfo.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </p>
        </div>
      </div>
    </Section>
  );
}

export function Work() {
  return (
    <Section title="Work">
      <div className="grid">
        {work.map((w) => (
          <Card
            key={w.title}
            title={w.title}
            description={w.description}
            image={w.image}
            link={w.link}
            tags={w.tech}
          />
        ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section title="Skills">
      <p>{skills.description}</p>
      <h3>Languages and frameworks</h3>
      <div className="tags">
        {skills.languagesAndFrameworks.map((s) => (
          <Tag key={s} label={s} />
        ))}
      </div>
      <h3>Tools</h3>
      <div className="tags">
        {skills.tools.map((s) => (
          <Tag key={s} label={s} />
        ))}
      </div>
    </Section>
  );
}

export function Resources() {
  return (
    <Section title="Resources">
      <div className="resources">
        {resources.map((r) => (
          <ResourceItem key={r.title} {...r} />
        ))}
      </div>
    </Section>
  );
}

export function DeveloperSetup() {
  return (
    <Section title="Developer Setup">
      <h3>VS Code setup</h3>
      <ul>
        {developerSetup.vscode.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <h3>Terminal setup</h3>
      <ul>
        {developerSetup.terminal.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <h3>Preferred editor font</h3>
      <p>{developerSetup.font}</p>
    </Section>
  );
}
