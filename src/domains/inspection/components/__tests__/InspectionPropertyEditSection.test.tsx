import { fireEvent, screen, waitFor } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { InspectionPropertyEditSection } from '@/domains/inspection/components/InspectionPropertyEditSection';
import { AUTOSAVE_DELAY_MS } from '@/domains/inspection/hooks/useAutosave';
import type {
  PropertyAnswer,
  ViewedPropertyDetail,
} from '@/domains/inspection/types';
import { AppError } from '@/lib/api/errors';
import { expectAuthoringActionBar } from '@/test/helpers/action-bar';
import { renderWithProviders } from '@/test/helpers/render';
import { server } from '@/test/helpers/server';

const useInspectionVisitPropertyMock = vi.fn();
const calls: string[] = [];
const updateMutateAsync = vi.fn();
const answersMutateAsync = vi.fn();
const statusMutateAsync = vi.fn();

function idleMutation(overrides: Record<string, unknown> = {}) {
  return {
    mutate: vi.fn(),
    mutateAsync: vi.fn().mockResolvedValue(undefined),
    isPending: false,
    ...overrides,
  };
}

vi.mock('@/domains/inspection/hooks/inspection-queries', () => ({
  useInspectionVisitProperty: (...args: unknown[]) =>
    useInspectionVisitPropertyMock(...args),
  useUpdateInspectionProperty: () =>
    idleMutation({ mutateAsync: updateMutateAsync }),
  useUpdateInspectionPropertyStatus: () =>
    idleMutation({ mutateAsync: statusMutateAsync }),
  useDeleteInspectionProperty: () => idleMutation(),
  useSaveInspectionPropertyAnswers: () =>
    idleMutation({ mutateAsync: answersMutateAsync }),
  useInspectionComplexNames: () => ({ data: [], isPending: false }),
}));

function answer(overrides: Partial<PropertyAnswer>): PropertyAnswer {
  return {
    questionId: 'q-text',
    questionVersionNo: 1,
    question: '채광 상태는 어떤가?',
    description: null,
    answerType: 'LONG_TEXT',
    required: true,
    sortOrder: 1,
    unit: null,
    answered: false,
    choiceOptions: [],
    textValue: null,
    booleanValue: null,
    numberValue: null,
    ratingValue: null,
    selectedCodes: [],
    isCurrentVersion: true,
    questionEnabled: true,
    categoryId: 'cat-1',
    categoryName: '채광·환기',
    categorySortOrder: 1,
    ...overrides,
  };
}

function property(): ViewedPropertyDetail {
  return {
    propertyId: 'prop-1',
    visitId: 'visit-1',
    areaId: 'area-1',
    areaName: '성수동',
    visitedAt: '2026-09-17T14:00',
    complexName: '검증단지',
    name: '검증매물A',
    memo: null,
    oneLineReview: null,
    pros: null,
    cons: null,
    interestLevel: 3,
    status: 'DRAFT',
    sortOrder: 1,
    tags: [],
    cover: null,
    photos: [],
    answers: [
      answer({}),
      answer({
        questionId: 'q-dir',
        question: '방향은?',
        answerType: 'SINGLE_SELECT',
        required: false,
        sortOrder: 2,
        choiceOptions: [{ code: 'SOUTH', label: '남향', sortOrder: 1 }],
      }),
    ],
    incompleteSummary: {
      unansweredRequiredCount: 1,
      unansweredRequiredQuestions: [],
      missingFields: [],
      draftPropertyCount: 0,
      visitMissingFields: [],
      draftVisitCount: 0,
      plannedVisitCount: 0,
    },
    prevProperty: null,
    nextProperty: null,
    location: null,
  };
}

function LocationProbe() {
  const location = useLocation();
  return (
    <output data-testid='location'>
      {location.pathname}
      {location.search}
    </output>
  );
}

function renderEdit(route?: string) {
  return renderWithProviders(
    <>
      <InspectionPropertyEditSection
        device='main'
        areaId='area-1'
        visitId='visit-1'
        propertyId='prop-1'
      />
      <LocationProbe />
    </>,
    { route }
  );
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe('InspectionPropertyEditSection autosave', () => {
  beforeEach(() => {
    calls.length = 0;
    updateMutateAsync.mockImplementation(async () => {
      calls.push('update');
      return property();
    });
    answersMutateAsync.mockImplementation(async () => {
      calls.push('answers');
    });
    statusMutateAsync.mockImplementation(async () => {
      calls.push('status');
    });
    useInspectionVisitPropertyMock.mockReturnValue({
      data: property(),
      isPending: false,
      isError: false,
      refetch: vi.fn(),
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('does not save just because the screen opened', async () => {
    renderEdit();

    expect(screen.getByDisplayValue('검증매물A')).toBeTruthy();
    await wait(AUTOSAVE_DELAY_MS + 300);

    expect(updateMutateAsync).not.toHaveBeenCalled();
    expect(answersMutateAsync).not.toHaveBeenCalled();
  });

  it.each([
    { isComposing: true, keyCode: 13 },
    // Safari can end composition before dispatching the confirming keydown.
    { isComposing: false, keyCode: 229 },
  ])('adds a Korean tag only after composition finishes (%o)', async (ime) => {
    const { user } = renderEdit();
    const input = screen.getByPlaceholderText('태그를 입력하고 Enter');

    fireEvent.compositionStart(input);
    fireEvent.change(input, { target: { value: '소음' } });
    fireEvent.keyDown(input, { key: 'Enter', ...ime });
    expect(screen.queryByRole('button', { name: '소음 ×' })).toBeNull();
    expect((input as HTMLInputElement).value).toBe('소음');

    fireEvent.compositionEnd(input, { data: '음' });
    fireEvent.change(input, { target: { value: '소음' } });
    fireEvent.keyDown(input, { key: 'Enter', keyCode: 13 });
    fireEvent.keyDown(input, { key: 'Enter', keyCode: 13 });

    expect(screen.getAllByRole('button', { name: '소음 ×' })).toHaveLength(1);
    expect(screen.queryByRole('button', { name: '음 ×' })).toBeNull();
    expect((input as HTMLInputElement).value).toBe('');
    await user.click(screen.getByRole('button', { name: '작성 중으로 저장' }));
    expect(updateMutateAsync).toHaveBeenCalledWith(
      expect.objectContaining({ tags: ['소음'] })
    );
  });

  it('saves a field edit once, 2 seconds after typing stops', async () => {
    const { user } = renderEdit();

    await user.type(screen.getByLabelText('한줄평'), '채광 좋음');
    await wait(AUTOSAVE_DELAY_MS - 500);
    expect(updateMutateAsync).not.toHaveBeenCalled();

    await waitFor(
      () =>
        expect(updateMutateAsync).toHaveBeenCalledWith(
          expect.objectContaining({ oneLineReview: '채광 좋음' })
        ),
      { timeout: 1500 }
    );
    expect(updateMutateAsync).toHaveBeenCalledTimes(1);
  });

  it('batches text and choice answers into one request 2 seconds after the last input', async () => {
    const { user } = renderEdit();

    await user.click(screen.getByRole('button', { name: '남향' }));
    await user.type(screen.getByLabelText(/채광 상태는 어떤가/), '밝다');
    await wait(AUTOSAVE_DELAY_MS - 500);
    expect(answersMutateAsync).not.toHaveBeenCalled();

    await waitFor(() => expect(answersMutateAsync).toHaveBeenCalledTimes(1), {
      timeout: 1500,
    });
    expect(answersMutateAsync).toHaveBeenCalledWith(
      expect.arrayContaining([
        { questionId: 'q-dir', selectedCodes: ['SOUTH'] },
        { questionId: 'q-text', textValue: '밝다' },
      ])
    );
  });

  it('sends pending answers before completing instead of waiting out the delay', async () => {
    const { user } = renderEdit();

    await user.type(screen.getByLabelText(/채광 상태는 어떤가/), '밝다');
    await user.click(screen.getByRole('button', { name: '매물 완료' }));

    await waitFor(() => expect(statusMutateAsync).toHaveBeenCalled());
    expect(calls.indexOf('answers')).toBeGreaterThanOrEqual(0);
    expect(calls.indexOf('answers')).toBeLessThan(calls.indexOf('status'));

    await wait(AUTOSAVE_DELAY_MS + 300);
    expect(answersMutateAsync).toHaveBeenCalledTimes(1);
  });

  it('sends a pending edit when the screen is left inside the delay window', async () => {
    const { user, unmount } = renderEdit();

    await user.type(screen.getByLabelText('한줄평'), '떠나기 직전');
    await user.click(screen.getByRole('button', { name: '남향' }));
    unmount();

    expect(updateMutateAsync).toHaveBeenCalledWith(
      expect.objectContaining({ oneLineReview: '떠나기 직전' })
    );
    await waitFor(() =>
      expect(answersMutateAsync).toHaveBeenCalledWith([
        { questionId: 'q-dir', selectedCodes: ['SOUTH'] },
      ])
    );
  });
});

describe('InspectionPropertyEditSection action bar', () => {
  beforeEach(() => {
    useInspectionVisitPropertyMock.mockReturnValue({
      data: property(),
      isPending: false,
      isError: false,
      refetch: vi.fn(),
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('uses the shared action bar: delete leads, 매물 완료 is the one Primary', () => {
    renderEdit();

    expectAuthoringActionBar(document, {
      remove: '매물 삭제',
      primary: '매물 완료',
    });
  });
});

describe('InspectionPropertyEditSection return target', () => {
  beforeEach(() => {
    updateMutateAsync.mockResolvedValue(property());
    statusMutateAsync.mockResolvedValue(undefined);
    useInspectionVisitPropertyMock.mockReturnValue({
      data: property(),
      isPending: false,
      isError: false,
      refetch: vi.fn(),
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  async function completeProperty(user: ReturnType<typeof renderEdit>['user']) {
    await user.type(screen.getByLabelText(/채광 상태는 어떤가/), '밝다');
    await user.click(screen.getByRole('button', { name: '매물 완료' }));
  }

  it('returns to the register wizard by default', async () => {
    const { user } = renderEdit();

    await completeProperty(user);

    await waitFor(() =>
      expect(screen.getByTestId('location').textContent).toBe(
        '/main/inspection/register?draft=visit-1'
      )
    );
  });

  it('returns to the area detail on the same visit when opened from there', async () => {
    const { user } = renderEdit('/?from=area');

    await completeProperty(user);

    await waitFor(() =>
      expect(screen.getByTestId('location').textContent).toBe(
        '/main/inspection/area-1?visit=visit-1'
      )
    );
  });
});

describe('InspectionPropertyEditSection location', () => {
  const savedLocation = {
    bdMgtSn: 'B-SAVED',
    roadAddress: '서울특별시 성동구 용답토방길 135',
    latitude: 37.5,
    longitude: 127.0,
  };
  const candidate = {
    roadAddress: '서울특별시 성동구 새길 1',
    jibunAddress: null,
    buildingName: '새건물',
    bdMgtSn: 'B-NEW',
    zipNo: null,
    coordKey: {
      admCd: '1',
      rnMgtSn: '2',
      udrtYn: '0',
      buldMnnm: '1',
      buldSlno: '0',
    },
  };

  function mockProperty(location: ViewedPropertyDetail['location']) {
    const detail = { ...property(), location };
    useInspectionVisitPropertyMock.mockReturnValue({
      data: detail,
      isPending: false,
      isError: false,
      refetch: vi.fn(),
    });
    updateMutateAsync.mockResolvedValue(detail);

    return detail;
  }

  function mockSearch() {
    server.use(
      http.get('*/geo/addresses', () =>
        HttpResponse.json({ totalCount: 1, items: [candidate] })
      )
    );
  }

  function httpError(status: number, apiCode: string) {
    return new AppError({
      code: 'HTTP_ERROR',
      message: `서버: ${apiCode}`,
      status,
      apiCode,
    });
  }

  async function pickCandidate(user: ReturnType<typeof renderEdit>['user']) {
    await user.type(screen.getByLabelText('주소'), '새건물');
    await user.click(await screen.findByRole('option'));
  }

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('keeps the saved location in every PUT (location key is always present)', async () => {
    mockProperty(savedLocation);
    const { user } = renderEdit();

    await user.type(screen.getByLabelText('한줄평'), '메모만 수정');
    await waitFor(() => expect(updateMutateAsync).toHaveBeenCalledTimes(1), {
      timeout: 3000,
    });

    expect(updateMutateAsync.mock.calls[0][0].location).toEqual({
      bdMgtSn: 'B-SAVED',
      roadAddress: '서울특별시 성동구 용답토방길 135',
    });
  });

  it('sends location: null explicitly when the property has none', async () => {
    mockProperty(null);
    const { user } = renderEdit();

    await user.type(screen.getByLabelText('한줄평'), '위치 없음');
    await waitFor(() => expect(updateMutateAsync).toHaveBeenCalledTimes(1), {
      timeout: 3000,
    });

    const body = updateMutateAsync.mock.calls[0][0];
    expect('location' in body).toBe(true);
    expect(body.location).toBeNull();
  });

  it('saves a picked address right away, with its coordKey', async () => {
    mockProperty(null);
    mockSearch();
    const { user } = renderEdit();

    await pickCandidate(user);

    await waitFor(() => expect(updateMutateAsync).toHaveBeenCalledTimes(1), {
      timeout: 1000,
    });
    expect(updateMutateAsync.mock.calls[0][0].location).toEqual({
      bdMgtSn: 'B-NEW',
      roadAddress: '서울특별시 성동구 새길 1',
      coordKey: candidate.coordKey,
    });
  });

  it('clears the location right away with location: null', async () => {
    mockProperty(savedLocation);
    const { user } = renderEdit();

    await user.click(screen.getByRole('button', { name: '위치 지우기' }));

    await waitFor(() => expect(updateMutateAsync).toHaveBeenCalledTimes(1), {
      timeout: 1000,
    });
    expect(updateMutateAsync.mock.calls[0][0].location).toBeNull();
  });

  it('retains the failed address and other edits without resending with the old location', async () => {
    mockProperty(savedLocation);
    mockSearch();
    updateMutateAsync.mockRejectedValue(
      httpError(400, 'ADDRESS_COORDINATE_NOT_FOUND')
    );
    const { user } = renderEdit();

    await user.type(screen.getByLabelText('메모'), '보존할 메모');
    await user.click(screen.getByRole('button', { name: '변경' }));
    await pickCandidate(user);

    const message = await screen.findByText(/주소는 저장하지 못했습니다/);
    expect(message.textContent).toContain(
      '가까운 다른 건물을 고르거나 위치 없이 두세요'
    );
    expect(updateMutateAsync).toHaveBeenCalledTimes(1);
    expect(updateMutateAsync.mock.calls[0][0]).toEqual(
      expect.objectContaining({
        memo: '보존할 메모',
        location: {
          bdMgtSn: 'B-NEW',
          roadAddress: candidate.roadAddress,
          coordKey: candidate.coordKey,
        },
      })
    );
    expect(screen.getByText(candidate.roadAddress)).toBeTruthy();
    expect((screen.getByLabelText('메모') as HTMLTextAreaElement).value).toBe(
      '보존할 메모'
    );
  });

  it('does not automatically retry a failed location save after the autosave delay', async () => {
    mockProperty(savedLocation);
    mockSearch();
    updateMutateAsync.mockRejectedValue(
      httpError(400, 'ADDRESS_COORDINATE_NOT_FOUND')
    );
    const { user } = renderEdit();

    await user.click(screen.getByRole('button', { name: '변경' }));
    await pickCandidate(user);
    await screen.findByText(/주소는 저장하지 못했습니다/);
    await wait(AUTOSAVE_DELAY_MS + 300);

    expect(updateMutateAsync).toHaveBeenCalledTimes(1);
    expect(screen.getByText(candidate.roadAddress)).toBeTruthy();
  });

  it('retries the chosen address and retained edits only when the user saves again', async () => {
    mockProperty(savedLocation);
    mockSearch();
    updateMutateAsync
      .mockRejectedValueOnce(httpError(400, 'ADDRESS_COORDINATE_NOT_FOUND'))
      .mockResolvedValue({
        ...property(),
        location: { ...savedLocation, bdMgtSn: 'B-NEW' },
      });
    const { user } = renderEdit();
    await user.type(screen.getByLabelText('메모'), '보존할 메모');
    await user.click(screen.getByRole('button', { name: '변경' }));
    await pickCandidate(user);
    await screen.findByText(/주소는 저장하지 못했습니다/);
    await user.click(screen.getByRole('button', { name: '작성 중으로 저장' }));

    await waitFor(() => expect(updateMutateAsync).toHaveBeenCalledTimes(2));
    expect(updateMutateAsync.mock.calls[1][0]).toEqual(
      expect.objectContaining({
        memo: '보존할 메모',
        location: {
          bdMgtSn: 'B-NEW',
          roadAddress: candidate.roadAddress,
          coordKey: candidate.coordKey,
        },
      })
    );
    await waitFor(() =>
      expect(screen.queryByText(/주소는 저장하지 못했습니다/)).toBeNull()
    );
  });

  it('on 503 keeps the selection and lets the user explicitly clear it', async () => {
    mockProperty(savedLocation);
    mockSearch();
    updateMutateAsync
      .mockRejectedValueOnce(httpError(503, 'ADDRESS_LOOKUP_UNAVAILABLE'))
      .mockResolvedValue({ ...property(), location: null });
    const { user } = renderEdit();
    await user.click(screen.getByRole('button', { name: '변경' }));
    await pickCandidate(user);

    await screen.findByText(/지금은 주소를 쓸 수 없어요/);
    expect(updateMutateAsync).toHaveBeenCalledTimes(1);
    expect(screen.getByText(candidate.roadAddress)).toBeTruthy();
    expect(
      (screen.getByRole('button', { name: '변경' }) as HTMLButtonElement)
        .disabled
    ).toBe(true);
    const clear = screen.getByRole('button', {
      name: '위치 지우기',
    }) as HTMLButtonElement;
    expect(clear.disabled).toBe(false);
    await user.click(clear);
    await waitFor(() => expect(updateMutateAsync).toHaveBeenCalledTimes(2));
    expect(updateMutateAsync.mock.calls[1][0].location).toBeNull();
  });

  it('does not complete after a failed location PUT', async () => {
    mockProperty(savedLocation);
    mockSearch();
    updateMutateAsync.mockRejectedValue(
      httpError(502, 'ADDRESS_LOOKUP_FAILED')
    );
    const { user } = renderEdit();
    await user.type(screen.getByLabelText(/채광 상태는 어떤가/), '밝다');
    await user.click(screen.getByRole('button', { name: '변경' }));
    await pickCandidate(user);
    await screen.findByText(/주소는 저장하지 못했습니다/);
    await user.click(screen.getByRole('button', { name: '매물 완료' }));
    await waitFor(() => expect(updateMutateAsync).toHaveBeenCalledTimes(2));
    expect(statusMutateAsync).not.toHaveBeenCalled();
    expect(screen.getByText(candidate.roadAddress)).toBeTruthy();
  });

  it('round-trips a stored nullable road address without inventing an empty address', async () => {
    mockProperty({ ...savedLocation, roadAddress: null });
    const { user } = renderEdit();
    await user.type(screen.getByLabelText('메모'), '메모');
    await user.click(screen.getByRole('button', { name: '작성 중으로 저장' }));
    expect(updateMutateAsync.mock.calls[0][0].location).toEqual({
      bdMgtSn: 'B-SAVED',
      roadAddress: null,
    });
  });
});
