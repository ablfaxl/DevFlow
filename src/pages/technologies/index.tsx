import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';

import {technologyEntries} from '@site/src/data/technologies';
import styles from './styles.module.css';

export default function TechnologiesPage(): ReactNode {
  return (
    <Layout
      title="Technologies"
      description="Browse comprehensive documentation for every technology covered on DevFlow.">
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className="container">
            <p className={styles.kicker}>Technology Hub</p>
            <Heading as="h1">Documentation for every stack.</Heading>
            <p className={styles.lead}>
              Each technology has structured docs that mirror official
              documentation — with curated guides, API references, and links to
              upstream sources.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.grid}>
            {technologyEntries.map((entry) => (
              <article key={entry.slug} className={styles.card}>
                <span className={styles.badge}>Documentation</span>
                <Heading as="h2">{entry.title}</Heading>
                <p>{entry.summary}</p>
                <div className={styles.cardActions}>
                  <Link className={styles.primaryLink} to={entry.docsPath}>
                    Browse Docs
                  </Link>
                  <Link className={styles.secondaryLink} to={`/technologies/${entry.slug}`}>
                    Overview
                  </Link>
                  <a
                    className={styles.secondaryLink}
                    href={entry.docsSource.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer">
                    Official ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
