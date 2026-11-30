import dayjs from 'dayjs';
import type {
  OptionCdo,
  QuizRdo,
  QuizResultRdo,
  TripCdo,
  TripDetail,
  TripDetailDto,
  TripListItem,
  TripListItemDto,
  TripQuiz,
  TripRegisterAssetIds,
} from '@/domains/trip/types';
import { isTripType } from '@/domains/trip/types';
import {
  MAX_TRIP_QUIZ_OPTIONS,
  MIN_TRIP_QUIZ_OPTIONS,
  type TripRegisterWizardValues,
} from '@/domains/trip/utils/trip-form-data';

export function formatTripDate(date: string) {
  return date
    .replace(/(\d{4})-(\d{2})-(\d{2})/, '$1.$2.$3')
    .replace(/(\d{4})(\d{2})(\d{2})/, '$1.$2.$3');
}

export function mapTripListItemDto(dto: TripListItemDto): TripListItem {
  return {
    id: dto.id,
    date: dto.date,
    type: dto.type,
    name: dto.name,
    description: dto.description,
    displayDate: formatTripDate(dto.date),
    logo: dto.logo,
  };
}

export function mapTripDetailDto(dto: TripDetailDto): TripDetail {
  return {
    id: dto.id,
    date: dto.date,
    type: dto.type,
    name: dto.name,
    logo: dto.logo,
    firstMap: dto.firstMap,
    secondMap: dto.secondMap,
    nextButtonText: dto.nextButtonText,
    previousButtonText: dto.previousButtonText,
    driveUrl: dto.driveUrl,
  };
}

export function mapTripQuizDto(dto: QuizRdo): TripQuiz {
  return {
    title: dto.title,
    options: dto.options,
  };
}

export function mapTripQuizCheckDto(dto: QuizResultRdo) {
  return {
    isCorrect: dto.correct,
    title: dto.title,
    description: dto.text,
  };
}

export function buildTripRegisterPayload(
  values: TripRegisterWizardValues,
  assetIds: TripRegisterAssetIds
): TripCdo {
  const selectedAnswerIndex =
    values.quizAnswer.trim() === '' ? null : Number(values.quizAnswer) - 1;
  const quizOptions = values.quizOptions.map((option, index) => ({
    text: option.trim(),
    originalIndex: index,
  }));

  if (!isTripType(values.type)) {
    throw new Error('Trip type must be AYO or RYU.');
  }

  if (
    quizOptions.length < MIN_TRIP_QUIZ_OPTIONS ||
    quizOptions.length > MAX_TRIP_QUIZ_OPTIONS ||
    quizOptions.some((option) => option.text === '')
  ) {
    throw new Error('Quiz options must contain 3 to 6 non-empty values.');
  }

  return {
    date: dayjs(values.date).format('YYYY-MM-DD'),
    type: values.type,
    name: values.info2.trim(),
    files: [
      {
        fileAssetId: assetIds.logoFileId,
        targetType: 'TRIP',
        role: 'LOGO',
      },
      {
        fileAssetId: assetIds.firstMapFileId,
        targetType: 'TRIP',
        role: 'FIRST_MAP',
      },
      ...(assetIds.secondMapFileId
        ? [
            {
              fileAssetId: assetIds.secondMapFileId,
              targetType: 'TRIP' as const,
              role: 'SECOND_MAP' as const,
            },
          ]
        : []),
    ],
    ...(values.hasSecondMap
      ? {
          ...(toOptionalTrimmedEntry('nextButtonText', values.button1) ?? {}),
          ...(toOptionalTrimmedEntry('previousButtonText', values.button2) ??
            {}),
        }
      : {}),
    driveUrl: values.drive.trim(),
    quiz: {
      title: values.quizTitle.trim(),
      answerTitle: values.quizAnswerTitle.trim(),
      answerText: values.quizAnswerText.trim(),
      errorTitle: values.quizErrorTitle.trim(),
      errorText: values.quizErrorText.trim(),
      options: quizOptions.map<OptionCdo>((option) => ({
        text: option.text,
        isCorrect:
          selectedAnswerIndex === null
            ? false
            : option.originalIndex === selectedAnswerIndex,
      })),
    },
  };
}

function toOptionalTrimmedEntry<Key extends string>(
  key: Key,
  value: string | undefined | null
): Record<Key, string> | undefined {
  const trimmedValue = value?.trim();

  if (!trimmedValue) {
    return undefined;
  }

  return {
    [key]: trimmedValue,
  } as Record<Key, string>;
}
