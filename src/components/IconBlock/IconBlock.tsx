import React from 'react';
import {
  Description,
  Icon,
  IconContainer,
  IconBlockContainer,
  Title,
} from './styles';

type IconBlockProps = {
  icon: string;
  title: string;
  description: string;
};

const IconBlock: React.FC<IconBlockProps> = ({ icon, title, description }) => {
  return (
    <IconBlockContainer>
      <IconContainer>
        <Icon src={icon} />
      </IconContainer>
      <Title>{title}</Title>
      <Description>{description}</Description>
    </IconBlockContainer>
  );
};

export default IconBlock;
