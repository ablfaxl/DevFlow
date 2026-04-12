import type {ReactNode} from 'react';
import Layout from '@theme/Layout';

import TechnologyPage from '@site/src/components/TechnologyPage';
import {technologyMap} from '@site/src/data/technologies';

const entry = technologyMap['react'];

export default function ReactTechnologyPage(): ReactNode {
  return (
    <Layout title="React" description={entry.summary}>
      <TechnologyPage entry={entry} />
    </Layout>
  );
}
