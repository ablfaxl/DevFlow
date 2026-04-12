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
    title: 'Full-Stack Topics That Connect',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        From React and Next.js on the frontend to Django, APIs, and system
        design on the backend, DevFlow focuses on how the pieces fit together
        in production systems.
      </>
    ),
  },
  {
    title: 'Practical Over Theoretical',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Every article is written for developers who want implementation detail:
        performance tuning, maintainable architecture, debugging strategies,
        and code you can adapt to real projects.
      </>
    ),
  },
  {
    title: 'Built For Scalable Engineering',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        DevOps, Linux workflows, observability, deployment, and clean code
        practices are treated as first-class parts of modern software delivery,
        not afterthoughts.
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
          <Heading as="h2">What You&apos;ll Find On DevFlow</Heading>
          <p>
            A developer-focused publication for engineers who want sharper code,
            faster systems, and better architectural decisions.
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
