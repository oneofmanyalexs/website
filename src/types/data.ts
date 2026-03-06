export type Feedback = {
  name: string;
  company: string;
  date: Date;
  avatar: string;
  scores: Score;
  details: string;
};

type Score = {
  quality: number;
  deadlines: number;
  communication: number;
};
