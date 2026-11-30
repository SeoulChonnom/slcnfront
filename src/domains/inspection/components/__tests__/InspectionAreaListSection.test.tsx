import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useAuthStore } from '@/domains/auth/store/auth-store';
import type { Role } from '@/domains/auth/types';
import { InspectionAreaListSection } from '@/domains/inspection/components/InspectionAreaListSection';
import type {
  InspectionArea,
  InspectionAreaListParams,
  InspectionAreaListResult,
} from '@/domains/inspection/types';
import { renderWithProviders } from '@/test/helpers/render';

const useInspectionAreaListMock = vi.fn();

vi.mock('@/domains/inspection/hooks/inspection-queries', () => ({
  useInspectionAreaList: (params: InspectionAreaListParams) =>
    useInspectionAreaListMock(params),
}));

const baseIncompleteSummary = {
  unansweredRequiredCount: 0,
  unansweredRequiredQuestions: [],
  missingFields: [],
  draftPropertyCount: 0,
  visitMissingFields: [],
  draftVisitCount: 0,
  plannedVisitCount: 0,
};

function area(overrides: Partial<InspectionArea>): InspectionArea {
  return {
    areaId: 'area-1',
    name: '성수동',
    description: '서울숲 ~ 뚝섬역 주변',
    visitCount: 3,
    firstVisitedAt: '2026-03-11T00:00',
    lastVisitedAt: '2026-09-17T14:00',
    totalPropertyCount: 4,
    latestVisit: {
      visitId: 'visit-1',
      visitedAt: '2026-09-17T14:00',
      oneLineReview: '직주근접과 분위기는 좋지만 가격이 부담된다.',
      revisitIntent: 'YES',
      status: 'COMPLETED',
      completedAt: '2026-09-17T18:30',
      tags: ['서울숲', '한강', '직주근접', '가격부담'],
      propertyCount: 4,
      incompleteSummary: baseIncompleteSummary,
      cover: null,
    },
    plannedVisit: null,
    topProperty: {
      propertyId: 'prop-1',
      complexName: '트리마제',
      name: '101동 1203호 / 84A',
      interestLevel: 5,
    },
    incompleteSummary: baseIncompleteSummary,
    thumbnails: [],
    totalImageCount: 0,
    matchedProperty: null,
    ...overrides,
  };
}

function listResult(
  overrides: Partial<InspectionAreaListResult> = {}
): InspectionAreaListResult {
  return {
    items: [area({})],
    totalCount: 1,
    hasNext: false,
    revisitIntentCounts: { total: 6, YES: 3, MAYBE: 2, NO: 1, UNDECIDED: 0 },
    totals: { areaCount: 6, visitCount: 10, propertyCount: 17 },
    ...overrides,
  };
}

function mockQueryResult(overrides: Record<string, unknown> = {}) {
  return {
    data: listResult(),
    isPending: false,
    isError: false,
    refetch: vi.fn(),
    ...overrides,
  };
}

function signInAs(roleList: Role[]) {
  useAuthStore.setState({
    accessToken: 'access-token',
    userInfo: { name: '테스트', userName: 'string', roleList },
    hydrated: true,
    restoreState: 'success',
  });
}

function rowFor(name: string): HTMLElement {
  return screen
    .getByRole('heading', { level: 2, name: new RegExp(name) })
    .closest('a') as HTMLElement;
}

describe('InspectionAreaListSection', () => {
  afterEach(() => {
    vi.clearAllMocks();
    useAuthStore.setState({ accessToken: null, userInfo: null });
  });

  it('shows a 질문 관리 link to the questions route for an admin', () => {
    signInAs(['user', 'admin']);
    useInspectionAreaListMock.mockReturnValue(mockQueryResult());

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(
      screen.getByRole('link', { name: '질문 관리' }).getAttribute('href')
    ).toBe('/main/inspection/questions');
  });

  it('hides the 질문 관리 link from a non-admin user', () => {
    signInAs(['user']);
    useInspectionAreaListMock.mockReturnValue(mockQueryResult());

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(screen.queryByRole('link', { name: '질문 관리' })).toBeNull();
  });

  it('titles the top property by its complex name, not "동·호수 미정", when its unit is null', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              plannedVisit: null,
              topProperty: {
                propertyId: 'prop-1',
                complexName: '트리마제',
                name: null,
                interestLevel: 5,
              },
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(screen.queryByText('동·호수 미정')).toBeNull();
    // The complex name is the title, so it is not stated a second time.
    expect(screen.getAllByText('트리마제')).toHaveLength(1);
  });

  it('never shows a stand-in unit such as 없음 at title size in the top-property slot', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              topProperty: {
                propertyId: 'prop-1',
                complexName: '홍제원힐스테이트',
                name: '없음',
                interestLevel: 4,
              },
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(screen.queryByText('없음')).toBeNull();
    expect(screen.getByText('홍제원힐스테이트')).toBeTruthy();
  });

  it('renders the header summary sentence from `totals`, not the filtered items', () => {
    useInspectionAreaListMock.mockReturnValue(mockQueryResult());

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(
      screen.getByText('6개 지역을 10번 걸었고, 매물 17건을 봤습니다.')
    ).toBeTruthy();
  });

  it('leaves a zero out of the header summary instead of saying "0번 걸었고"', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          totals: { areaCount: 2, visitCount: 0, propertyCount: 0 },
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(screen.getByText('2개 지역')).toBeTruthy();
    expect(screen.queryByText(/0번|0건/)).toBeNull();
  });

  it('uses `revisitIntentCounts.total` for the "전체" chip, not YES+MAYBE+NO', () => {
    useInspectionAreaListMock.mockReturnValue(mockQueryResult());

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(screen.getByRole('button', { name: '전체 6' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '살고싶어 3' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '고민 2' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '안살아 1' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '미정 0' })).toBeTruthy();
  });

  it('renders an area row with name, revisit mark, and top property', () => {
    useInspectionAreaListMock.mockReturnValue(mockQueryResult());

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(
      screen.getByRole('heading', { level: 2, name: '성수동' })
    ).toBeTruthy();
    expect(screen.getByText('살고싶어')).toBeTruthy();
    expect(screen.getByText('트리마제')).toBeTruthy();
    expect(screen.getByText('101동 1203호 / 84A')).toBeTruthy();
  });

  it('renders a plan-only area without 최근 임장 artifacts and shows the planned date', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              visitCount: 0,
              firstVisitedAt: null,
              lastVisitedAt: null,
              latestVisit: null,
              totalPropertyCount: 0,
              plannedVisit: {
                visitId: 'visit-9',
                visitedAt: '2099-01-02T10:00',
              },
              incompleteSummary: {
                ...baseIncompleteSummary,
                plannedVisitCount: 1,
              },
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(rowFor('성수동').textContent).toContain('다음 임장 01.02');
    expect(rowFor('성수동').textContent).not.toContain('최근 임장');
    expect(screen.queryByText('임장 기록이 아직 없습니다')).toBeNull();
  });

  it('labels an overdue plan 미완료 and appends 외 N건 for extra plans', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              plannedVisit: {
                visitId: 'visit-9',
                visitedAt: '2000-01-02T10:00',
              },
              incompleteSummary: {
                ...baseIncompleteSummary,
                plannedVisitCount: 3,
              },
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(rowFor('성수동').textContent).toContain('미완료 임장 01.02 외 2건');
  });

  it('shows a "계획" badge and the incomplete reason for a never-completed DRAFT latest visit', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              latestVisit: {
                visitId: 'visit-2',
                visitedAt: '2026-09-20T13:00',
                oneLineReview: null,
                revisitIntent: null,
                status: 'DRAFT',
                completedAt: null,
                tags: ['학군'],
                propertyCount: 2,
                incompleteSummary: {
                  ...baseIncompleteSummary,
                  unansweredRequiredCount: 3,
                },
                cover: null,
              },
              incompleteSummary: {
                ...baseIncompleteSummary,
                unansweredRequiredCount: 3,
              },
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(screen.getByText('계획')).toBeTruthy();
    // No review and no revisit intent: nothing stands in for either.
    expect(screen.queryByText('한줄평을 아직 쓰지 않았습니다.')).toBeNull();
    expect(
      document.querySelector('.slcn-inspection-area-row__quote')
    ).toBeNull();
    expect(document.querySelector('.slcn-inspection-revisit-mark')).toBeNull();
    expect(rowFor('성수동').textContent).toContain('매물 4건');
  });

  it('shows a "수정 중" badge for a DRAFT latest visit that was completed once', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              latestVisit: {
                visitId: 'visit-2',
                visitedAt: '2026-09-20T13:00',
                oneLineReview: null,
                revisitIntent: null,
                status: 'DRAFT',
                completedAt: '2026-09-20T18:00',
                tags: [],
                propertyCount: 2,
                incompleteSummary: baseIncompleteSummary,
                cover: null,
              },
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(screen.getByText('수정 중')).toBeTruthy();
    expect(screen.queryByText('계획')).toBeNull();
  });

  it('shows the loading skeleton (same grid, no spinner) while pending', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({ data: undefined, isPending: true })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(
      screen.getByRole('status', { name: '임장 지역 목록을 불러오는 중' })
    ).toBeTruthy();
    expect(screen.queryByRole('heading', { level: 2 })).toBeNull();
  });

  it('shows an error state with a retry action that calls refetch', () => {
    const refetch = vi.fn();
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({ data: undefined, isError: true, refetch })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    fireEvent.click(screen.getByRole('button', { name: '다시 시도' }));
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it('shows the empty-archive state when there are truly no areas', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [],
          totalCount: 0,
          revisitIntentCounts: {
            total: 0,
            YES: 0,
            MAYBE: 0,
            NO: 0,
            UNDECIDED: 0,
          },
          totals: { areaCount: 0, visitCount: 0, propertyCount: 0 },
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(screen.getByText('아직 임장 기록이 없습니다')).toBeTruthy();
  });

  it('shows the search/filter no-results state (not the empty-archive state) when a query matches nothing', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({ items: [], totalCount: 0 }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />, {
      route: '/main/inspection?q=반포',
    });

    expect(screen.getByText("'반포'와 맞는 기록이 없습니다")).toBeTruthy();
    expect(
      screen.getByText(
        '지역명, 지역 설명, 단지명, 매물명, 태그에서 찾았습니다. 다른 검색어로 찾아보세요.'
      )
    ).toBeTruthy();
    expect(screen.queryByText('아직 임장 기록이 없습니다')).toBeNull();
  });

  it('reads `q`/`revisit`/`sort` from the URL and passes them to the query', () => {
    useInspectionAreaListMock.mockReturnValue(mockQueryResult());

    renderWithProviders(<InspectionAreaListSection device='main' />, {
      route: '/main/inspection?q=성수&revisit=MAYBE&sort=VISIT_COUNT',
    });

    expect(useInspectionAreaListMock).toHaveBeenCalledWith({
      keyword: '성수',
      revisitIntent: 'MAYBE',
      sort: 'VISIT_COUNT',
    });
    expect(
      screen
        .getByRole('button', { name: '고민 2' })
        .getAttribute('aria-pressed')
    ).toBe('true');
  });

  it('sends no `revisitIntent` for the "미정" filter (no server param exists for it)', () => {
    useInspectionAreaListMock.mockReturnValue(mockQueryResult());

    renderWithProviders(<InspectionAreaListSection device='main' />, {
      route: '/main/inspection?revisit=UNDECIDED',
    });

    expect(useInspectionAreaListMock).toHaveBeenCalledWith({
      keyword: undefined,
      revisitIntent: undefined,
      sort: undefined,
    });
  });

  it('debounces committing the search box into the `q` URL param', () => {
    vi.useFakeTimers();
    useInspectionAreaListMock.mockReturnValue(mockQueryResult());

    renderWithProviders(<InspectionAreaListSection device='main' />);

    const input = screen.getByLabelText('임장 검색');
    fireEvent.change(input, { target: { value: '성수' } });

    // Not yet committed to the query.
    expect(useInspectionAreaListMock).toHaveBeenLastCalledWith(
      expect.objectContaining({ keyword: undefined })
    );

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(useInspectionAreaListMock).toHaveBeenLastCalledWith(
      expect.objectContaining({ keyword: '성수' })
    );

    vi.useRealTimers();
  });

  it('hides the top "임장 계획하기" link visually on mobile via CSS, but keeps it in the DOM', () => {
    useInspectionAreaListMock.mockReturnValue(mockQueryResult());

    renderWithProviders(<InspectionAreaListSection device='mobile' />);

    expect(screen.getByRole('link', { name: '+ 임장 계획하기' })).toBeTruthy();
  });

  it('omits the top-property block, without a placeholder, when there is no property yet', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              areaId: 'area-2',
              name: '광교',
              totalPropertyCount: 0,
              plannedVisit: null,
              topProperty: null,
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(screen.queryByText('아직 없음')).toBeNull();
    expect(screen.queryByText('최고 관심 매물')).toBeNull();
    expect(screen.queryByText(/본 매물 없음|지역만 확인/)).toBeNull();
    expect(rowFor('광교').textContent).not.toContain('매물 0');
  });

  it('leads a row with the name and lists each figure with its label', () => {
    useInspectionAreaListMock.mockReturnValue(mockQueryResult());

    renderWithProviders(<InspectionAreaListSection device='main' />);

    const row = rowFor('성수동');
    const first = row.querySelector('h2');
    expect(first?.textContent).toBe('성수동');
    // The name comes before any figure in document order.
    const meta = row.querySelector('.slcn-inspection-area-row__meta');
    expect(
      first &&
        meta &&
        first.compareDocumentPosition(meta) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(meta?.textContent).toContain('임장 3회');
    expect(meta?.textContent).toContain('최근 임장 2026.09.17');
    expect(meta?.textContent).toContain('매물 4건');
    expect(meta?.textContent).toContain('살고싶어');
    // The retired count rail is gone.
    expect(
      document.querySelector('.slcn-inspection-area-row__visits-count')
    ).toBeNull();
  });

  it('does not render "0회" as the leading element of an area with no completed visit', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              visitCount: 0,
              firstVisitedAt: null,
              lastVisitedAt: null,
              latestVisit: null,
              totalPropertyCount: 0,
              topProperty: null,
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    const row = rowFor('성수동');
    expect(row.textContent).not.toContain('0회');
    expect(row.textContent).not.toContain('0건');
    expect(row.firstElementChild?.firstElementChild?.tagName).toBe('H2');
  });

  it('renders no placeholder sentence for an area with no review, intent or planned visit', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              latestVisit: {
                visitId: 'visit-2',
                visitedAt: '2026-09-20T13:00',
                oneLineReview: null,
                revisitIntent: null,
                status: 'COMPLETED',
                completedAt: '2026-09-20T18:00',
                tags: [],
                propertyCount: 2,
                incompleteSummary: baseIncompleteSummary,
                cover: null,
              },
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    const text = rowFor('성수동').textContent ?? '';
    expect(text).not.toMatch(/아직|없습니다|미정|없음/);
  });

  it('says what exists when the API counts no completed visit yet', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              visitCount: 0,
              firstVisitedAt: null,
              lastVisitedAt: null,
              totalPropertyCount: 0,
              topProperty: null,
              incompleteSummary: {
                ...baseIncompleteSummary,
                draftVisitCount: 1,
                draftPropertyCount: 6,
              },
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    const text = rowFor('성수동').textContent ?? '';
    expect(text).toContain('작성 중 임장 1건');
    expect(text).toContain('작성 중 매물 6건');
    expect(text).not.toContain('0회');
  });

  it('gives the overflow of a row\'s photos a unit instead of a bare "+N"', () => {
    useInspectionAreaListMock.mockReturnValue(
      mockQueryResult({
        data: listResult({
          items: [
            area({
              totalImageCount: 5,
              thumbnails: [1, 2].map((n) => ({
                id: `t${n}`,
                fileAssetId: `f${n}`,
                targetType: 'VISIT',
                targetId: 'visit-1',
                role: 'GALLERY' as const,
                caption: null,
                sortOrder: n,
              })),
            }),
          ],
        }),
      })
    );

    renderWithProviders(<InspectionAreaListSection device='main' />);

    expect(screen.getByText('사진 3장 더')).toBeTruthy();
    expect(screen.queryByText('+3')).toBeNull();
  });
});
