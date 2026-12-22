import dayjs from 'dayjs';

import { ICodeSnippet, ITag } from 'src/types/models';
import { IFiltersState } from '../filters/filters.slice';
import { SortByType } from '../filters/constants';

export type ISnippetFilterCriteria = Pick<
  IFiltersState,
  'keyword' | 'programmingLanguage' | 'type' | 'creationPlace' | 'tags' | 'addedAfter' | 'addedBefore' | 'favourite'
>;

// an empty selection means "any value"
const matchesSelection = (value: string | null | undefined, selected: string[]) =>
  selected.length === 0 || (!!value && selected.includes(value));

// unlike the other selections, every selected tag is required, so adding a tag narrows the list
const matchesTags = (tags: ITag[], selected: string[]) =>
  selected.every((name) => tags.some((tag) => tag.name === name));

const TAG_PREFIX = '#';

// a lone prefix is a tag that is still being typed, it must not hide anything yet
const getSearchTerms = (keyword: string) =>
  keyword
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter((term) => term && term !== TAG_PREFIX);

// each term may be found in a different attribute
const matchesSearchTerms = (snippet: ICodeSnippet, terms: string[]) => {
  if (!terms.length) return true;

  const { name, programmingLanguage, type, addedFrom, description, content } = snippet;
  // terms have no whitespace, so none can match across the line breaks added here
  const tags = snippet.tags
    .map((tag) => tag.name)
    .join('\n')
    .toLocaleLowerCase();
  const text = [name, programmingLanguage, type, addedFrom, description, content].join('\n').toLocaleLowerCase();

  return terms.every((term) =>
    term.startsWith(TAG_PREFIX)
      ? tags.includes(term.slice(TAG_PREFIX.length))
      : tags.includes(term) || text.includes(term),
  );
};

// bounds are inclusive and compared with day precision
const isWithinDates = (value: string | undefined, addedAfter: string | null, addedBefore: string | null) => {
  if (!addedAfter && !addedBefore) return true;
  if (!value) return false;

  const date = dayjs(value);
  return (!addedAfter || !date.isBefore(addedAfter, 'day')) && (!addedBefore || !date.isAfter(addedBefore, 'day'));
};

export const filterSnippets = (snippets: ICodeSnippet[], criteria: ISnippetFilterCriteria): ICodeSnippet[] => {
  const searchTerms = getSearchTerms(criteria.keyword);

  return snippets.filter(
    (snippet) =>
      matchesSearchTerms(snippet, searchTerms) &&
      matchesSelection(snippet.programmingLanguage, criteria.programmingLanguage) &&
      matchesSelection(snippet.type, criteria.type) &&
      matchesSelection(snippet.addedFrom, criteria.creationPlace) &&
      matchesTags(snippet.tags, criteria.tags) &&
      isWithinDates(snippet.addedDate, criteria.addedAfter, criteria.addedBefore) &&
      (!criteria.favourite || snippet.favorite),
  );
};

// the keyword and sorting are not counted, they are visible outside the filters panel or do not hide snippets
export const countActiveFilters = (criteria: ISnippetFilterCriteria): number =>
  [
    criteria.programmingLanguage.length,
    criteria.type.length,
    criteria.creationPlace.length,
    criteria.tags.length,
    criteria.addedAfter,
    criteria.addedBefore,
    criteria.favourite,
  ].filter(Boolean).length;

const isEmpty = (value: unknown) => value === null || value === undefined || value === '';

export const sortRecords = (snippets: ICodeSnippet[], sortBy: SortByType, sortAsc: boolean): ICodeSnippet[] => {
  if (sortBy === '') return snippets;

  const direction = sortAsc ? 1 : -1;

  return [...snippets].sort((a, b) => {
    const first = a[sortBy];
    const second = b[sortBy];

    // snippets without a value always go last, regardless of the direction
    if (isEmpty(first) || isEmpty(second)) return Number(isEmpty(first)) - Number(isEmpty(second));
    // ascending order puts favourites first
    if (typeof first === 'boolean' && typeof second === 'boolean') return direction * (Number(second) - Number(first));
    return direction * String(first).localeCompare(String(second));
  });
};

const uniqueValues = (values: Array<string | null | undefined>): string[] =>
  Array.from(new Set(values.filter((value): value is string => !!value)));

export const getFilterOptions = (snippets: ICodeSnippet[]) => ({
  creationPlaces: uniqueValues(snippets.map((snippet) => snippet.addedFrom)),
  programmingLanguages: uniqueValues(snippets.map((snippet) => snippet.programmingLanguage)),
  types: uniqueValues(snippets.map((snippet) => snippet.type)),
  tags: uniqueValues(snippets.flatMap((snippet) => snippet.tags.map((tag) => tag.name))).sort((a, b) =>
    a.localeCompare(b),
  ),
});
