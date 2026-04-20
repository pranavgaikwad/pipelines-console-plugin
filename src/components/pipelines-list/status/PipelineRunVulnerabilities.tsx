import * as React from 'react';
import { useTranslation } from 'react-i18next';
import {
  CriticalRiskIcon,
  AngleDoubleDownIcon,
  AngleDoubleUpIcon,
  EqualsIcon,
} from '@patternfly/react-icons/dist/js/icons';
import { t_color_blue_40 as blueColor } from '@patternfly/react-tokens/dist/js/t_color_blue_40';
import { t_color_yellow_40 as goldColor } from '@patternfly/react-tokens/dist/js/t_color_yellow_40';
import { t_color_orange_40 as orangeColor } from '@patternfly/react-tokens/dist/js/t_color_orange_40';
import { t_color_red_60 as redColor } from '@patternfly/react-tokens/dist/js/t_color_red_60';
import { PipelineRunKind } from '../../../types';
import { usePipelineRunVulnerabilities } from '../../hooks/usePipelineRunVulnerabilities';

import './PipelineRunVulnerabilities.scss';

export const CriticalIcon = () => (
  <CriticalRiskIcon title="Critical" color={redColor.value} />
);
export const HighIcon = () => (
  <AngleDoubleUpIcon title="High" color={orangeColor.value} />
);
export const MediumIcon = () => (
  <EqualsIcon title="Medium" color={goldColor.value} />
);
export const LowIcon = () => (
  <AngleDoubleDownIcon title="Low" color={blueColor.value} />
);

type PipelineRunVulnerabilitiesProps = {
  pipelineRun: PipelineRunKind;
  condensed?: boolean;
};

const PipelineRunVulnerabilities: React.FC<PipelineRunVulnerabilitiesProps> = ({
  pipelineRun,
  condensed,
}) => {
  const { t } = useTranslation('plugin__pipelines-console-plugin');
  const scanResults = usePipelineRunVulnerabilities(pipelineRun);

  return scanResults?.vulnerabilities ? (
    <div
      className="opp-vulnerabilities"
      data-test={`${pipelineRun?.metadata?.name}-vulnerabilities`}
    >
      <div className="opp-vulnerabilities__severity">
        <span className="opp-vulnerabilities__severity-status">
          <CriticalIcon />
          {!condensed ? t('Critical') : null}
        </span>
        <span className="opp-vulnerabilities__severity-count">
          {scanResults.vulnerabilities.critical}
        </span>
      </div>
      <div className="opp-vulnerabilities__severity">
        <span className="opp-vulnerabilities__severity-status">
          <HighIcon />
          {!condensed ? t('High') : null}
        </span>
        <span className="opp-vulnerabilities__severity-count">
          {scanResults.vulnerabilities.high}
        </span>
      </div>
      <div className="opp-vulnerabilities__severity">
        <span className="opp-vulnerabilities__severity-status">
          <MediumIcon />
          {!condensed ? t('Medium') : null}
        </span>
        <span className="opp-vulnerabilities__severity-count">
          {scanResults.vulnerabilities.medium}
        </span>
      </div>
      <div className="opp-vulnerabilities__severity">
        <span className="opp-vulnerabilities__severity-status">
          <LowIcon />
          {!condensed ? t('Low') : null}
        </span>
        <span className="opp-vulnerabilities__severity-count">
          {scanResults.vulnerabilities.low}
        </span>
      </div>
    </div>
  ) : (
    <div>-</div>
  );
};

export default PipelineRunVulnerabilities;
