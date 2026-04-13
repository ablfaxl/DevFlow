import type {ReactNode} from 'react';
import Layout from '@theme/Layout';

import TechnologyPage from '@site/src/components/TechnologyPage';
import {technologyMap} from '@site/src/data/technologies';

const entry = technologyMap['django'];

export default function DjangoTechnologyPage(): ReactNode {
  return (
    <Layout title="Django" description={entry.summary}>
      <TechnologyPage entry={entry} />
    </Layout>
  );
}
