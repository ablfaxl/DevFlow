import type {ReactNode} from 'react';
import Layout from '@theme/Layout';

import TechnologyPage from '@site/src/components/TechnologyPage';
import {technologyMap} from '@site/src/data/technologies';

const entry = technologyMap['linux'];

export default function LinuxTechnologyPage(): ReactNode {
  return (
    <Layout title="Linux" description={entry.summary}>
      <TechnologyPage entry={entry} />
    </Layout>
  );
}
