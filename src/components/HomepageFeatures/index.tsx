import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Structured Like Official Docs',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Each technology section mirrors the structure of its official
        documentation — Learn guides, API references, and cross-links to
        upstream sources like react.dev and nextjs.org.
      </>
    ),
  },
  {
    title: 'Eight Technology Stacks',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        React, Next.js, TypeScript, Django, Django REST Framework, System
        Design, DevOps, and Linux — all organized with sidebars, categories,
        and searchable content.
      </>
    ),
  },
  {
    title: 'Curated + Authoritative',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        DevFlow adds practical engineering context while linking to the
        authoritative upstream reference. Start here, dive deep with official
        docs when you need the full API.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.heading}>
          <Heading as="h2">What DevFlow Documentation Covers</Heading>
          <p>
            A single hub for technology documentation — organized, searchable,
            and aligned with official upstream sources.
          </p>
        </div>
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
