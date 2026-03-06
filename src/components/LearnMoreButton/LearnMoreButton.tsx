import React, { ReactElement } from 'react';
import { BUTTON_ICON_SIZE } from '../../constants/values';
import { ServiceButton, ServiceButtonIcon, ServiceButtonText } from './styles';

type LearnMoreButtonProps = {
  buttonText?: string;
  icon?: string;
  children?: ReactElement | string;
};

const LearnMoreButton: React.FC<LearnMoreButtonProps> = ({
  buttonText,
  icon,
}) => {
  return (
    <ServiceButton>
      {icon && <ServiceButtonIcon src={icon} height={BUTTON_ICON_SIZE} />}
      {buttonText && <ServiceButtonText>{buttonText}</ServiceButtonText>}
    </ServiceButton>
  );
};

export default LearnMoreButton;
