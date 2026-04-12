import type {ReactNode} from 'react';
import Layout from '@theme/Layout';

import TechnologyPage from '@site/src/components/TechnologyPage';
import {technologyMap} from '@site/src/data/technologies';

const entry = technologyMap['devops'];

export default function DevOpsTechnologyPage(): ReactNode {
  return (
    <Layout title="DevOps" description={entry.summary}>
      <TechnologyPage entry={entry} />
    </Layout>
  );
}
