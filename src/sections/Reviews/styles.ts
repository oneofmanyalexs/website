import styled from 'styled-components';
import { primary, secondary, tertiary } from '../../constants/colors';
import {
  REVIEWER_AVATAR_SIZE,
  SCORE_CATEGORY_ICON_SIZE,
} from '../../constants/values';
import { deviceSizes } from '../../constants/styleValues';

export const ReviewsContainer = styled.div`
  background-color: ${primary};
  padding: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

export const ListContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: space-around;
`;

export const Title = styled.div`
  display: flex;
  flex: 1;
  font-size: 72px;
  color: ${tertiary};
`;

export const FeedbackContainer = styled.div`
  border-radius: 5px;
  background-color: ${secondary};
  margin: 12px;
  width: 600px;
  @media ${deviceSizes.tablet} {
    width: auto;
  }
`;

export const ScoresContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  background-color: ${tertiary};
  border-radius: 5px 5px 0px 0px;
  flex-wrap: wrap;
  @media ${deviceSizes.tablet} {
    justify-content: center;
  }
`;

export const ScoreTitle = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  align-items: center;
  height: 40px;
`;

export const ScoreName = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: ${primary};
`;

export const ScoreIcon = styled.img`
  object-fit: cover;
  border-radius: ${SCORE_CATEGORY_ICON_SIZE / 2}px;
  margin-right: 12px;
`;

export const RatingIcon = styled.img`
  margin: 1px;
  border-radius: ${SCORE_CATEGORY_ICON_SIZE / 2}px;
`;

export const Score = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${tertiary};
  margin: 12px;
  border-radius: 5px;
  padding: 8px;
`;

export const CountersContainer = styled.div`
  display: flex;
  flex-direction: row;
`;

export const ReviewerInfoContainer = styled.div`
  display: flex;
  flex-direction: row;
`;

export const Avatar = styled.img`
  margin: 12px;
  border-radius: ${REVIEWER_AVATAR_SIZE / 2}px;
  object-fit: cover;
`;

export const ReviewerText = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Name = styled.div`
  color: ${tertiary};
  font-weight: 500;
  font-size: 36px;
  margin-right: 12px;
`;

export const InfoContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const Company = styled.div`
  color: ${tertiary};
  font-size: 18px;
`;

export const ReviewDate = styled.div`
  color: ${primary};
  opacity: 0.75;
  font-size: 14px;
  margin-bottom: 12px;
`;

export const ReviewDetails = styled.div`
  color: ${tertiary};
  font-size: 16px;
  margin-bottom: 12px;
  margin-right: ${REVIEWER_AVATAR_SIZE + 24}px;
`;
