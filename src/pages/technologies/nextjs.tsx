import type {ReactNode} from 'react';
import Layout from '@theme/Layout';

import TechnologyPage from '@site/src/components/TechnologyPage';
import {technologyMap} from '@site/src/data/technologies';

const entry = technologyMap['nextjs'];

export default function NextJsTechnologyPage(): ReactNode {
  return (
    <Layout title="Next.js" description={entry.summary}>
      <TechnologyPage entry={entry} />
    </Layout>
  );
}
