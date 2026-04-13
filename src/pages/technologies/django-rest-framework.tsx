import type {ReactNode} from 'react';
import Layout from '@theme/Layout';

import TechnologyPage from '@site/src/components/TechnologyPage';
import {technologyMap} from '@site/src/data/technologies';

const entry = technologyMap['django-rest-framework'];

export default function DjangoRestFrameworkTechnologyPage(): ReactNode {
  return (
    <Layout title="Django REST Framework" description={entry.summary}>
      <TechnologyPage entry={entry} />
    </Layout>
  );
}
