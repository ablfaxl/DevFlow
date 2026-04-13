import type {ReactNode} from 'react';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';

import type {TechnologyEntry} from '@site/src/data/technologies';
import styles from './styles.module.css';

type Props = {
  entry: TechnologyEntry;
};

export default function TechnologyPage({entry}: Props): ReactNode {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.kicker}>Technology Focus</p>
          <Heading as="h1">{entry.title}</Heading>
          <p className={styles.summary}>{entry.summary}</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.topGrid}>
          <article className={styles.card}>
            <Heading as="h2">Overview</Heading>
            <p>{entry.description}</p>
          </article>
          <article className={styles.terminal}>
            <div className={styles.terminalHeader}>
              <span />
              <span />
              <span />
              <p>{entry.slug}.devflow</p>
            </div>
            <pre>
              <code>{`focus: ${entry.title}
priority: practical engineering
coverage:
  - architecture
  - performance
  - maintainability
  - production lessons`}</code>
            </pre>
          </article>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.infoGrid}>
            <article className={styles.card}>
              <Heading as="h2">Why It Matters</Heading>
              <p>{entry.whyItMatters}</p>
            </article>
            <article className={styles.card}>
              <Heading as="h2">Core Topics</Heading>
              <ul className={styles.list}>
                {entry.coreTopics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>
            <article className={styles.card}>
              <Heading as="h2">Related Tools</Heading>
              <div className={styles.tags}>
                {entry.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </article>
            <article className={styles.card}>
              <Heading as="h2">Article Ideas</Heading>
              <ul className={styles.list}>
                {entry.articleIdeas.map((idea) => (
                  <li key={idea}>{idea}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.cta}>
            <div>
              <Heading as="h2">Keep Exploring</Heading>
              <p>
                Use the technologies hub to jump between stacks, or head to the
                blog and docs to grow this topic into full tutorials.
              </p>
            </div>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/technologies">
                All Technologies
              </Link>
              <Link className="button button--secondary button--lg" to="/blog">
                Read Articles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
