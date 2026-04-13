import type {ReactNode} from 'react';
import Layout from '@theme/Layout';

import TechnologyPage from '@site/src/components/TechnologyPage';
import {technologyMap} from '@site/src/data/technologies';

const entry = technologyMap['system-design'];

export default function SystemDesignTechnologyPage(): ReactNode {
  return (
    <Layout title="System Design" description={entry.summary}>
      <TechnologyPage entry={entry} />
    </Layout>
  );
}
