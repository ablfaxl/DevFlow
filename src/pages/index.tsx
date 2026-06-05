import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import {technologyEntries} from '@site/src/data/technologies';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <p className={styles.eyebrow}>Technology Documentation Hub</p>
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className={clsx('hero__subtitle', styles.subtitle)}>
          {siteConfig.tagline}
        </p>
        <p className={styles.summary}>
          Structured documentation for modern stacks — mirroring official docs
          with curated guides, API references, and cross-links between related
          technologies.
        </p>
        <div className={styles.actions}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Browse Documentation
          </Link>
          <Link
            className="button button--outline button--lg"
            to="/technologies">
            All Technologies
          </Link>
        </div>
        <div className={styles.topics}>
          {technologyEntries.map((entry) => (
            <Link key={entry.slug} to={entry.docsPath}>
              {entry.title}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Comprehensive technology documentation"
      description="DevFlow provides structured documentation for React, Next.js, TypeScript, Django, DevOps, Linux, and system design — mirroring official docs with practical engineering context.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
