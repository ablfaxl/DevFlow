import type {ReactNode} from 'react';
import Layout from '@theme/Layout';

import TechnologyPage from '@site/src/components/TechnologyPage';
import {technologyMap} from '@site/src/data/technologies';

const entry = technologyMap['typescript'];

export default function TypeScriptTechnologyPage(): ReactNode {
  return (
    <Layout title="TypeScript" description={entry.summary}>
      <TechnologyPage entry={entry} />
    </Layout>
  );
}
