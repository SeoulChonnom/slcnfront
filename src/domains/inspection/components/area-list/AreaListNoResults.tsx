import { EmptyState } from '@/components/ui/EmptyState';

type AreaListNoResultsProps = {
  keyword: string;
  hasRevisitFilter: boolean;
  onClear: () => void;
};

/**
 * screen_design.md §6 "검색 무결과": don't clear the search/filter state for
 * the person, tell them what to clear and name the exact search scope
 * (§7 / fe_implementation_decisions.md §3-⑤: keyword matches 5 fields).
 * DESIGN.md §8.9: "nothing matches" offers one action, clearing what was
 * applied. Creating a record is the header's job, not this state's.
 */
export function AreaListNoResults({
  keyword,
  hasRevisitFilter,
  onClear,
}: AreaListNoResultsProps) {
  return (
    <EmptyState
      headingLevel={2}
      title={
        keyword ? `'${keyword}'와 맞는 기록이 없습니다` : '맞는 기록이 없습니다'
      }
      description={`지역명, 지역 설명, 단지명, 매물명, 태그에서 찾았습니다.${
        hasRevisitFilter
          ? ' 재방문 의사 필터를 해제하면 더 넓게 볼 수 있습니다.'
          : ' 다른 검색어로 찾아보세요.'
      }`}
      action={{
        label: hasRevisitFilter ? '필터 해제' : '검색어 지우기',
        onClick: onClear,
      }}
      actionVariant='secondary'
    />
  );
}
