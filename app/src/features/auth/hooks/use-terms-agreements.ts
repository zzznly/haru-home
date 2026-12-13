import { useState } from 'react';

/** 약관 동의 항목 (L-1). 순서가 화면에 그리는 순서다. */
export const TERMS_AGREEMENT_ITEMS = [
  { key: 'terms', required: true, label: '서비스 이용약관', hasDetail: true },
  {
    key: 'privacy',
    required: true,
    label: '개인정보 수집 · 이용',
    hasDetail: true,
  },
  {
    key: 'aiProcessing',
    required: true,
    label: 'AI 답변을 위한 대화 처리 위탁',
    description: 'OpenAI · Anthropic API, 학습에 쓰이지 않음',
    hasDetail: true,
  },
  {
    key: 'age14',
    required: true,
    label: '만 14세 이상이에요',
    hasDetail: false,
  },
  {
    key: 'marketing',
    required: false,
    label: '새 기능 · 소식 알림',
    hasDetail: true,
  },
] as const satisfies readonly TermsAgreementItem[];

type TermsAgreementItem = {
  key: string;
  required: boolean;
  label: string;
  description?: string;
  /** 전문을 볼 수 있는 항목. */
  hasDetail: boolean;
};

export type TermsAgreementKey = (typeof TERMS_AGREEMENT_ITEMS)[number]['key'];
export type TermsAgreementState = Record<TermsAgreementKey, boolean>;

function fill(value: boolean): TermsAgreementState {
  return Object.fromEntries(TERMS_AGREEMENT_ITEMS.map((item) => [item.key, value])) as TermsAgreementState;
}

/** 약관 동의 화면의 체크 상태. 화면에만 있는 상태라 useState 로 둔다. */
export function useTermsAgreements() {
  const [checked, setChecked] = useState<TermsAgreementState>(() => fill(false));

  const allChecked = TERMS_AGREEMENT_ITEMS.every((item) => checked[item.key]);
  const requiredChecked = TERMS_AGREEMENT_ITEMS.every((item) => !item.required || checked[item.key]);

  return {
    checked,
    /** 선택 항목까지 모두 동의했는가. */
    allChecked,
    /** 필수 항목을 모두 동의했는가 — 이때만 다음으로 넘어갈 수 있다. */
    requiredChecked,
    toggle: (key: TermsAgreementKey) => setChecked((prev) => ({ ...prev, [key]: !prev[key] })),
    toggleAll: () => setChecked(fill(!allChecked)),
  };
}
