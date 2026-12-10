import { Question } from '@src/entities/question/type';
import { Content } from '@src/entities/content/type';
import { SearchDto, SearchField, UpdateDto, UpdateField } from '@src/types/dto';

export type QuestionSearchDto = SearchDto<Question> & {
  projectId?: SearchField<string>;
  notificationId?: SearchField<string>;
  fieldId?: SearchField<string>;
};

export type QuestionUpdateContentDto = UpdateDto<Content, 'title' | 'text'>;

export type QuestionUpdateDto = UpdateDto<
  Question,
  | 'type'
  | 'hasAutosave'
  | 'hasMultipleAnswers'
  | 'hasCustomAnswer'
  | 'hasCorrectAnswer'
  | 'hasRevote'
  | 'hasShuffledOptions'
  | 'hasAutoCheck'
  | 'closesAt'
> & {
  fieldId?: UpdateField<string>;
  validationErrorContent?: QuestionUpdateContentDto;
  correctAnswerContent?: QuestionUpdateContentDto;
  incorrectAnswerContent?: QuestionUpdateContentDto;
  requestAnswerContent?: QuestionUpdateContentDto;
  submitAnswerContent?: QuestionUpdateContentDto;
};
