import LearnMoreButton from '../../components/LearnMoreButton';
import { THIS_OR_THAT_OPTIONS } from '../../constants/values';
import {
  Description,
  OptionContainer,
  ThisOrThatContainer,
  Title,
} from './styles';

const ThisOrThat = () => {
  return (
    <ThisOrThatContainer>
      {THIS_OR_THAT_OPTIONS.map((option) => (
        <OptionContainer background={option.background}>
          <Title>{option.title}</Title>
          <Description>{option.description}</Description>
          <LearnMoreButton buttonText={option.buttonText} />
        </OptionContainer>
      ))}
    </ThisOrThatContainer>
  );
};

export default ThisOrThat;
