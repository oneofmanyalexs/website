import styled from 'styled-components';
import { ICON_BLOCK_ICON_SIZE } from '../../constants/values';
import { primary, secondary, tertiary } from '../../constants/colors';

export const IconBlockContainer = styled.div`
  flex: 1;
  background-color: ${primary};
  box-shadow: 2px 2px 0px ${tertiary};
  border-radius: 5px;
  margin: 24px;
  justify-content: center;
  text-align: center;
  padding: 24px;
  min-width: 200px;
`;
export const IconContainer = styled.div`
  flex: 1;
`;
export const Icon = styled.img`
  flex: 1;
  background-color: ${secondary};
  border-radius: ${ICON_BLOCK_ICON_SIZE / 2}px;
  height: ${ICON_BLOCK_ICON_SIZE}px;
  width: ${ICON_BLOCK_ICON_SIZE}px;
  object-fit: cover;
`;

export const Title = styled.div`
  color: ${tertiary};
  font-size: 24px;
  font-weight: 600;
  margin: 24px;
`;

export const Description = styled.div`
  color: ${tertiary};
  margin: 12px;
  border-radius: 5px;
`;
