import React from 'react';
import { Description, OptionPanelContainer, Title } from './styles';
import LearnMoreButton from '../LearnMoreButton';

type OptionPanelProps = {
  title: string;
  description: string;
  buttonText: string;
};

const OptionPanel: React.FC<OptionPanelProps> = ({
  title,
  description,
  buttonText,
}) => {
  return (
    <OptionPanelContainer>
      <Title>{title}</Title>
      <Description>{description}</Description>
      <LearnMoreButton>{buttonText}</LearnMoreButton>
    </OptionPanelContainer>
  );
};

export default OptionPanel;
