import { ContentButtonMetric } from '@src/entities/content-button-metric/type';
import { SearchDto, SearchField } from '@src/types/dto';

export type ContentButtonMetricSearchDto = SearchDto<ContentButtonMetric> & {
  contentButtonId: SearchField<string>;
};
