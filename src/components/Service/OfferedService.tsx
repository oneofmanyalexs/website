import React from 'react';
import LearnMoreButton from '../LearnMoreButton';
import { LARGE_ICON_SIZE } from '../../constants/values';
import {
  Service,
  ServiceName,
  ServiceDescriptionContainer,
  ServiceIcon,
  ServiceTexts,
  ServiceDescription,
} from './styles';

type OfferedServiceProps = {
  serviceName: string;
  serviceDescription: string;
  icon: string;
  serviceButtonText: string;
  learnMoreIcon: string;
};

const OfferedService: React.FC<OfferedServiceProps> = ({
  serviceName,
  serviceDescription,
  icon,
  serviceButtonText,
  learnMoreIcon,
}) => {
  return (
    <Service>
      <ServiceName>{serviceName}</ServiceName>
      <ServiceDescriptionContainer>
        <ServiceIcon src={icon} width={LARGE_ICON_SIZE} />
        <ServiceTexts>
          <ServiceDescription>{serviceDescription}</ServiceDescription>
          <LearnMoreButton
            buttonText={serviceButtonText}
            icon={learnMoreIcon}
          />
        </ServiceTexts>
      </ServiceDescriptionContainer>
    </Service>
  );
};

export default OfferedService;
