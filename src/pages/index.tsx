import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <p className={styles.eyebrow}>Modern Software Development Blog</p>
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className={clsx('hero__subtitle', styles.subtitle)}>
          {siteConfig.tagline}
        </p>
        <p className={styles.summary}>
          Practical tutorials, clean code practices, performance optimization,
          and real-world full-stack engineering insights for developers who care
          about shipping scalable systems.
        </p>
        <div className={styles.actions}>
          <Link
            className="button button--secondary button--lg"
            to="/blog">
            Read Latest Articles
          </Link>
          <Link
            className="button button--outline button--lg"
            to="/docs/intro">
            Explore Engineering Guides
          </Link>
        </div>
        <div className={styles.topics}>
          <span>React</span>
          <span>Next.js</span>
          <span>TypeScript</span>
          <span>Django</span>
          <span>System Design</span>
          <span>DevOps</span>
          <span>Linux</span>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Modern software engineering tutorials and insights"
      description="DevFlow shares practical tutorials and engineering insights on React, Next.js, TypeScript, Django, DevOps, Linux, and scalable architecture.">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
