import { ListPageHeader } from '@openshift-console/dynamic-plugin-sdk';
import {
  Divider,
  Text,
  TextVariants,
} from '@patternfly/react-core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import ProjectsList from './ProjectsList';
import './AllProjectsPage.scss';

interface AllProjectsPageProps {
  pageTitle?: string;
}

const AllProjectsPage: React.FC<AllProjectsPageProps> = ({ pageTitle }) => {
  const { t } = useTranslation('plugin__pipelines-console-plugin');
  return (
    <>
      <ListPageHeader title={pageTitle || t('Pipelines')} />
      <Text className="cp-all-projects-page-description" component={TextVariants.p}>
        {t('Select a Project to view its details')}
      </Text>
      <Divider className="co-divider" />
      <ProjectsList />
    </>
  );
};

export default AllProjectsPage;
