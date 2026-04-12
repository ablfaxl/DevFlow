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
      description="Browse the main technologies covered on DevFlow.">
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className="container">
            <p className={styles.kicker}>Technology Hub</p>
            <Heading as="h1">Explore the stacks behind DevFlow.</Heading>
            <p className={styles.lead}>
              Each page gives a concise view of why the technology matters, what
              topics belong under it, and the kinds of practical articles the
              site can publish around that stack.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.grid}>
            {technologyEntries.map((entry) => (
              <Link
                key={entry.slug}
                className={styles.card}
                to={`/technologies/${entry.slug}`}>
                <span className={styles.badge}>Technology</span>
                <Heading as="h2">{entry.title}</Heading>
                <p>{entry.summary}</p>
                <strong>Open page</strong>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
