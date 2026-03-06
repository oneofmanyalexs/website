import styled from 'styled-components';
import { link, tertiary } from '../../constants/colors';
import { PANEL_IMAGE_SIZE } from '../../constants/values';

interface SectionContainerProps {
  backgroundColor: string;
}

export const SectionContainer = styled.div<SectionContainerProps>`
  display: flex;
  flex-direction: column;
  background-color: ${(props) => props.backgroundColor};
`;

export const LargeButtonContainer = styled.div`
  display: flex;
  flex: 1;
`;

export const Main = styled.div`
  flex-wrap: wrap;
  display: flex;
  margin: 24px;
`;

export const HeavyText = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0px 36px;
  flex: 3;
`;

export const PanelImage = styled.img`
  border-radius: 5px;
  width: ${PANEL_IMAGE_SIZE}px;
  height: ${PANEL_IMAGE_SIZE}px;
  object-fit: cover;
`;

export const ButtonContent = styled.div`
  display: flex;
  margin: 12px;
  align-items: center;
  flex-direction: column;
`;

export const ButtonText = styled.div`
  color: ${tertiary};
  font-size: 36px;
  font-weight: 600;
`;

export const ButtonSubText = styled.div`
  color: ${tertiary};
`;

export const SectionTitle = styled.div`
  color: ${link};
  font-size: 36px;
`;

export const TextBrick = styled.div`
  color: ${link};
  font-size: 16px;
`;

export const SubContent = styled.div`
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: center;
  align-items: stretch;
`;
