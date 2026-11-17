import { screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { InspectionVisitEditSection } from '@/domains/inspection/components/InspectionVisitEditSection';
import type { InspectionVisitDetail } from '@/domains/inspection/types';
import { expectAuthoringActionBar } from '@/test/helpers/action-bar';
import { renderWithProviders } from '@/test/helpers/render';

const useInspectionVisitForEditMock = vi.fn();
const deleteMutateAsync = vi.fn();

function idleMutation(overrides: Record<string, unknown> = {}) {
  return {
    mutate: vi.fn(),
    mutateAsync: vi.fn().mockResolvedValue(undefined),
    isPending: false,
    ...overrides,
  };
}

vi.mock('@/domains/inspection/hooks/inspection-queries', () => ({
  useInspectionVisitForEdit: (...args: unknown[]) =>
    useInspectionVisitForEditMock(...args),
  useUpdateInspectionVisit: () => idleMutation(),
  useUpdateInspectionVisitStatus: () => idleMutation(),
  useDeleteInspectionVisit: () =>
    idleMutation({ mutateAsync: deleteMutateAsync }),
  useReorderInspectionVisitImages: () => idleMutation(),
  useInspectionComplexNames: () => ({ data: [], isPending: false }),
  useInspectionTags: () => ({ data: [], isPending: false }),
}));

function visit(): InspectionVisitDetail {
  return {
    visitId: 'visit-1',
    area: { areaId: 'area-1', name: '성수동' },
    visitedAt: '2026-09-17T14:00',
    memo: null,
    revisitIntent: null,
    oneLineReview: null,
    pros: null,
    cons: null,
    status: 'DRAFT',
    completedAt: null,
    tags: [],
    properties: [],
    cover: null,
    photos: [],
    incompleteSummary: {
      unansweredRequiredCount: 0,
      unansweredRequiredQuestions: [],
      missingFields: [],
      draftPropertyCount: 0,
      visitMissingFields: [],
      draftVisitCount: 0,
      plannedVisitCount: 0,
    },
  };
}

describe('InspectionVisitEditSection action hierarchy', () => {
  beforeEach(() => {
    useInspectionVisitForEditMock.mockReturnValue({
      data: visit(),
      isLoading: false,
      isError: false,
      refetch: vi.fn(),
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('makes the status action the Primary and delete a quiet danger', () => {
    renderWithProviders(
      <InspectionVisitEditSection
        device='main'
        areaId='area-1'
        visitId='visit-1'
      />
    );

    const primary = screen.getByRole('button', {
      name: '지금 상태로 완료 시도',
    });
    const remove = screen.getByRole('button', { name: '임장 기록 삭제' });

    expect(primary.getAttribute('data-variant')).toBe('primary');
    expect(remove.getAttribute('data-variant')).toBe('danger-quiet');
    expect(
      document.querySelectorAll('.slcn-button[data-variant="danger"]')
    ).toHaveLength(0);
  });

  it('uses the shared action bar: delete leads, the status action is the one Primary', () => {
    renderWithProviders(
      <InspectionVisitEditSection
        device='main'
        areaId='area-1'
        visitId='visit-1'
      />
    );

    expectAuthoringActionBar(document, {
      remove: '임장 기록 삭제',
      primary: '지금 상태로 완료 시도',
    });
  });

  it('opens a confirmation whose confirm button is the filled danger', async () => {
    const { user } = renderWithProviders(
      <InspectionVisitEditSection
        device='main'
        areaId='area-1'
        visitId='visit-1'
      />
    );

    await user.click(screen.getByRole('button', { name: '임장 기록 삭제' }));

    const dialog = await screen.findByRole('dialog');
    const confirm = within(dialog).getByRole('button', { name: '삭제' });

    expect(confirm.getAttribute('data-variant')).toBe('danger');
    expect(deleteMutateAsync).not.toHaveBeenCalled();

    await user.click(confirm);

    await waitFor(() => {
      expect(deleteMutateAsync).toHaveBeenCalledWith('visit-1');
    });
  });
});
