import styled from 'styled-components';
import { link, tertiary } from '../../constants/colors';

export const LargeButtonContainer = styled.div`
  display: flex;
  flex: 1;
  background-color: ${link};
  box-shadow: 2px 2px 0px ${tertiary};
  border-radius: 5px;
  justify-content: center;
  align-items: center;
`;
