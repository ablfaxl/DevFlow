import type {ReactNode} from 'react';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';

import type {TechnologyEntry} from '@site/src/data/technologies';
import styles from './styles.module.css';

type Props = {
  entry: TechnologyEntry;
};

export default function TechnologyPage({entry}: Props): ReactNode {
  const {docsSource} = entry;

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.kicker}>Technology Documentation</p>
          <Heading as="h1">{entry.title}</Heading>
          <p className={styles.summary}>{entry.summary}</p>
          <div className={styles.heroActions}>
            <Link className="button button--primary button--lg" to={entry.docsPath}>
              Browse {entry.title} Docs
            </Link>
            <a
              className="button button--outline button--lg"
              href={docsSource.officialUrl}
              target="_blank"
              rel="noopener noreferrer">
              Official Documentation ↗
            </a>
          </div>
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
              <code>{`docs: ${entry.docsPath}
official: ${docsSource.officialUrl}
${docsSource.apiReferenceUrl ? `api: ${docsSource.apiReferenceUrl}` : ''}
${docsSource.githubUrl ? `github: ${docsSource.githubUrl}` : ''}`}</code>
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
              <Heading as="h2">Documentation Sources</Heading>
              <ul className={styles.sourceList}>
                <li>
                  <a href={docsSource.officialUrl} target="_blank" rel="noopener noreferrer">
                    Official Documentation ↗
                  </a>
                </li>
                {docsSource.apiReferenceUrl && (
                  <li>
                    <a href={docsSource.apiReferenceUrl} target="_blank" rel="noopener noreferrer">
                      API Reference ↗
                    </a>
                  </li>
                )}
                {docsSource.githubUrl && (
                  <li>
                    <a href={docsSource.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub Repository ↗
                    </a>
                  </li>
                )}
                <li>
                  <Link to={entry.docsPath}>DevFlow {entry.title} Docs</Link>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.cta}>
            <div>
              <Heading as="h2">Explore Documentation</Heading>
              <p>
                DevFlow docs mirror the structure of official {entry.title}{' '}
                documentation. Start with the overview, dive into guides, and
                follow links to the upstream API reference for full details.
              </p>
            </div>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to={entry.docsPath}>
                Open Docs
              </Link>
              <Link className="button button--secondary button--lg" to="/technologies">
                All Technologies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
