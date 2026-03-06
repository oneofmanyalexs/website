import React from 'react';
import { LargeButtonContainer } from './styles';

type LargeButtonProps = {
  children: React.ReactNode;
};

const LargeButton: React.FC<LargeButtonProps> = ({ children }) => {
  return <LargeButtonContainer>{children}</LargeButtonContainer>;
};

export default LargeButton;
