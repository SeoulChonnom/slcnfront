import { InterestStars } from '@/domains/inspection/components/InterestStars';
import {
  NoIcon,
  YesIcon,
} from '@/domains/inspection/components/property-detail/icons';
import type { PropertyAnswer } from '@/domains/inspection/types';
import { groupAnswersByCategory } from '@/domains/inspection/utils/question-categories';

type PropertyAnswerListProps = {
  answers: PropertyAnswer[];
};

/**
 * §5.3 문답 표시 규칙 / fe_implementation_decisions.md §3-⑨ — renders only
 * the snapshot fields (`question`/`answerType`/`choiceOptions`/values).
 * `isCurrentVersion`/`questionEnabled` are read here only to print a badge
 * line, never to change which value field is shown or how.
 */
export function PropertyAnswerList({ answers }: PropertyAnswerListProps) {
  // api.md §4 — grouped by the category snapshot taken when this property
  // was created, so a later rename never relabels an old record.
  const groups = groupAnswersByCategory(answers);

  return (
    <div className='slcn-inspection-qa-groups'>
      {groups.map((group) => (
        <section
          key={group.categoryId}
          className='slcn-inspection-qa-group'
          aria-labelledby={`qa-group-${group.categoryId}`}
        >
          <h3
            id={`qa-group-${group.categoryId}`}
            className='slcn-inspection-qa-group__title'
          >
            {group.categoryName}
          </h3>
          <div className='slcn-inspection-qa'>
            {group.answers.map((answer) => (
              <div key={answer.questionId} className='slcn-inspection-qa__item'>
                <div>
                  <p className='slcn-inspection-qa__question'>
                    {answer.question}
                  </p>
                  <AnswerNotes answer={answer} />
                </div>
                <AnswerValue answer={answer} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/**
 * Read-only view: no required/optional marker and no input-type hint — those
 * belong to the form (DESIGN.md §4, The Value Leads Rule). Only notes that
 * change how the record should be read are kept.
 */
function AnswerNotes({ answer }: { answer: PropertyAnswer }) {
  const notes: string[] = [];

  if (!answer.isCurrentVersion) {
    notes.push(`이 기록은 v${answer.questionVersionNo} 질문 기준`);
  }

  if (!answer.questionEnabled) {
    notes.push('현재 미사용 질문');
  }

  if (notes.length === 0) {
    return null;
  }

  return <p className='slcn-inspection-qa__flags'>{notes.join(' · ')}</p>;
}

function AnswerValue({ answer }: { answer: PropertyAnswer }) {
  // No answer is a dash, never a sentence — and never the word "없음", which
  // is a real answer some questions are given (DESIGN.md §8.16).
  if (!answer.answered) {
    return (
      <p className='slcn-inspection-qa__answer slcn-inspection-qa__answer--absent'>
        <span aria-hidden='true'>—</span>
        <span className='slcn-visually-hidden'>답변 없음</span>
      </p>
    );
  }

  switch (answer.answerType) {
    case 'TEXT':
    case 'LONG_TEXT':
      return <p className='slcn-inspection-qa__answer'>{answer.textValue}</p>;
    case 'NUMBER':
      return (
        <p className='slcn-inspection-qa__answer slcn-num'>
          {answer.numberValue}
          {answer.unit ?? ''}
        </p>
      );
    case 'RATING':
      return (
        <p className='slcn-inspection-qa__answer'>
          <InterestStars level={answer.ratingValue} />
        </p>
      );
    case 'BOOLEAN':
      return (
        <p className='slcn-inspection-qa__answer'>
          <span className='slcn-inspection-qa__bool'>
            {answer.booleanValue ? <YesIcon /> : <NoIcon />}
            {answer.booleanValue ? '예' : '아니오'}
          </span>
        </p>
      );
    case 'SINGLE_SELECT':
    case 'MULTI_SELECT': {
      const labels = answer.selectedCodes.map((code) => {
        const choice = answer.choiceOptions.find((c) => c.code === code);
        return choice ? choice.label : code;
      });

      return (
        <p className='slcn-inspection-qa__answer'>
          {labels.map((label) => (
            <span key={label} className='slcn-inspection-qa__chip'>
              {label}
            </span>
          ))}
        </p>
      );
    }
    default:
      return null;
  }
}
