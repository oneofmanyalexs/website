import { Images } from '../../constants/images';
import {
  FEEDBACK_LIST,
  REVIEWER_AVATAR_SIZE,
  REVIEWS_TITLE,
  SCORE_CATEGORY_ICON_SIZE,
  SCORES_CATEGORIES,
} from '../../constants/values';
import {
  Avatar,
  Company,
  CountersContainer,
  FeedbackContainer,
  InfoContainer,
  ListContainer,
  Name,
  RatingIcon,
  ReviewDate,
  ReviewDetails,
  ReviewerInfoContainer,
  ReviewerText,
  ReviewsContainer,
  Score,
  ScoreIcon,
  ScoreName,
  ScoresContainer,
  ScoreTitle,
  Title,
} from './styles';

const Reviews = () => {
  return (
    <ReviewsContainer>
      <Title>{REVIEWS_TITLE}</Title>
      <ListContainer>
        {FEEDBACK_LIST.map((item) => (
          <FeedbackContainer>
            <ScoresContainer>
              {SCORES_CATEGORIES.map((category, index) => (
                <Score>
                  <ScoreTitle>
                    <ScoreIcon
                      src={category.icon}
                      height={`${SCORE_CATEGORY_ICON_SIZE}px`}
                      width={`${SCORE_CATEGORY_ICON_SIZE}px`}
                    />
                    <ScoreName>{category.name}</ScoreName>
                  </ScoreTitle>
                  <CountersContainer>
                    {Array.from(
                      { length: item.scores[index] },
                      (_, i) => i
                    ).map(() => (
                      <RatingIcon
                        src={Images.raccoon6}
                        height={`${SCORE_CATEGORY_ICON_SIZE}px`}
                        width={`${SCORE_CATEGORY_ICON_SIZE}px`}
                      />
                    ))}
                  </CountersContainer>
                </Score>
              ))}
            </ScoresContainer>
            <ReviewerInfoContainer>
              <Avatar
                src={item.avatar}
                height={`${REVIEWER_AVATAR_SIZE}px`}
                width={`${REVIEWER_AVATAR_SIZE}px`}
              />
              <ReviewerText>
                <InfoContainer>
                  <Name>{item.name}</Name>
                  <Company>- {item.company}</Company>
                </InfoContainer>
                <ReviewDate>{item.date.toLocaleDateString()}</ReviewDate>
                <ReviewDetails>{item.details}</ReviewDetails>
              </ReviewerText>
            </ReviewerInfoContainer>
          </FeedbackContainer>
        ))}
      </ListContainer>
    </ReviewsContainer>
  );
};

export default Reviews;
