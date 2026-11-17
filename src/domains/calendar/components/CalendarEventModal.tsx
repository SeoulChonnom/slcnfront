import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Modal } from '@/components/ui/Modal';
import { TextareaField, TextField } from '@/components/ui/TextField';
import type { CalendarEditorModel } from '@/domains/calendar/hooks/useCalendarSectionController';
import { isRecurringSchedule } from '@/domains/calendar/types';

type CalendarEventModalProps = {
  editor: CalendarEditorModel;
};

export function CalendarEventModal({ editor }: CalendarEventModalProps) {
  const {
    isOpen,
    calendars,
    draft,
    event,
    errorMessage,
    isSubmitting,
    onClose,
    onSubmit,
    onDelete,
    onDraftChange,
  } = editor;
  // The list API only returns occurrences, never the series' own start, so a
  // save from here would re-anchor the whole series on this occurrence.
  // Recurring schedules are view-and-delete only.
  const isRecurring = event !== null && isRecurringSchedule(event);
  const title = isRecurring ? '반복 일정' : event ? '일정 수정' : '일정 추가';
  const editableCalendars = calendars.filter((calendar) => calendar.editable);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const eventTitle = event?.title || draft.title || '이 일정';

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={title}
        align='left'
        titleVariant='heading'
        className='slcn-calendar-modal'
      >
        <form
          className='slcn-calendar-modal__form'
          onSubmit={async (submitEvent) => {
            submitEvent.preventDefault();
            await onSubmit();
          }}
        >
          <fieldset
            className='slcn-calendar-modal__fields'
            disabled={isRecurring}
          >
            <TextField
              label='제목'
              value={draft.title}
              placeholder='예) 부암동 나들이'
              autoFocus
              onChange={(changeEvent) => {
                onDraftChange({
                  title: changeEvent.target.value,
                });
              }}
              required
            />
            <div className='slcn-calendar-modal__field'>
              <span className='slcn-field__label'>캘린더</span>
              <div className='slcn-calendar-modal__chips'>
                {editableCalendars.map((calendar) => {
                  const active = calendar.id === draft.calendarId;

                  return (
                    <button
                      key={calendar.id}
                      type='button'
                      className='slcn-calendar-modal__chip'
                      data-active={active}
                      aria-pressed={active}
                      disabled={isSubmitting}
                      onClick={() => {
                        onDraftChange({ calendarId: calendar.id });
                      }}
                    >
                      <span
                        className='slcn-calendar-modal__chip-dot'
                        style={{ backgroundColor: calendar.backgroundColor }}
                        aria-hidden='true'
                      />
                      <span>{calendar.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <TextareaField
              label='설명'
              value={draft.body}
              onChange={(changeEvent) => {
                onDraftChange({
                  body: changeEvent.target.value,
                });
              }}
              rows={4}
            />
            <TextField
              label='장소'
              value={draft.location}
              onChange={(changeEvent) => {
                onDraftChange({
                  location: changeEvent.target.value,
                });
              }}
            />
            <label className='slcn-calendar-modal__checkbox'>
              <input
                type='checkbox'
                checked={draft.allDay}
                onChange={(changeEvent) => {
                  onDraftChange({
                    allDay: changeEvent.target.checked,
                  });
                }}
              />
              <span>종일 일정</span>
            </label>
            <div className='slcn-calendar-modal__datetime-grid'>
              <TextField
                label='시작일'
                type='date'
                value={draft.startDate}
                onChange={(changeEvent) => {
                  onDraftChange({
                    startDate: changeEvent.target.value,
                  });
                }}
                required
              />
              {!draft.allDay ? (
                <TextField
                  label='시작 시각'
                  type='time'
                  value={draft.startTime}
                  onChange={(changeEvent) => {
                    onDraftChange({
                      startTime: changeEvent.target.value,
                    });
                  }}
                  required
                />
              ) : null}
              <TextField
                label='종료일'
                type='date'
                value={draft.endDate}
                onChange={(changeEvent) => {
                  onDraftChange({
                    endDate: changeEvent.target.value,
                  });
                }}
                required
              />
              {!draft.allDay ? (
                <TextField
                  label='종료 시각'
                  type='time'
                  value={draft.endTime}
                  onChange={(changeEvent) => {
                    onDraftChange({
                      endTime: changeEvent.target.value,
                    });
                  }}
                  required
                />
              ) : null}
            </div>
          </fieldset>
          {isRecurring ? (
            <p className='slcn-calendar-modal__notice' role='note'>
              반복 일정은 여기서 수정할 수 없어요. 삭제하면 반복되는 일정 전체가
              함께 삭제돼요.
            </p>
          ) : null}
          {errorMessage ? (
            <p className='slcn-calendar-modal__error' role='alert'>
              {errorMessage}
            </p>
          ) : null}
          <div className='slcn-calendar-modal__actions'>
            {event && onDelete ? (
              <Button
                variant='danger-quiet'
                type='button'
                disabled={isSubmitting}
                onClick={() => {
                  setIsConfirmingDelete(true);
                }}
              >
                삭제
              </Button>
            ) : null}
            <Button
              variant='ghost'
              type='button'
              disabled={isSubmitting}
              onClick={onClose}
            >
              취소
            </Button>
            {isRecurring ? null : (
              <Button type='submit' loading={isSubmitting}>
                저장
              </Button>
            )}
          </div>
        </form>
      </Modal>
      <ConfirmDialog
        isOpen={isConfirmingDelete}
        title='일정을 삭제할까요?'
        description={
          isRecurring
            ? `반복되는 "${eventTitle}" 일정이 모두 사라지고, 다시 볼 수 없어요.`
            : `"${eventTitle}" 일정이 사라지고, 다시 볼 수 없어요.`
        }
        confirmLabel='삭제할게요'
        cancelLabel='계속 둘게요'
        isConfirming={isSubmitting}
        onCancel={() => {
          setIsConfirmingDelete(false);
        }}
        onConfirm={async () => {
          if (!onDelete) {
            return;
          }

          await onDelete();
          setIsConfirmingDelete(false);
        }}
      />
    </>
  );
}
