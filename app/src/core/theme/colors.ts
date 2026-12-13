/** Figma 변수(색)를 그대로 옮긴 토큰. 화면에서는 이 값만 쓴다. */
export const colors = {
  brandPrimary: '#2E6B4F',
  brandSoft: '#E4F2EA',

  inkPrimary: '#1E2622',
  inkSecondary: '#5F6B65',
  inkTertiary: '#98A39D',
  inkInverse: '#FFFFFF',

  bgCanvas: '#FBFAF7',
  bgSurface: '#FFFFFF',
  bgSubtle: '#F3F2ED',

  borderDefault: '#ECEAE4',

  aiPrimary: '#8A5A8F',
  aiSoft: '#F3E9F4',

  memberA: '#3F7D5E',
  memberASoft: '#DDEDE3',
  memberB: '#E07A5F',
  memberBSoft: '#FBE5DD',

  /** 카카오 로그인 버튼 (카카오 디자인 가이드의 고정 색). */
  kakao: '#FEE500',
  kakaoInk: '#191919',
} as const;

/** 멤버 색 한 쌍(진한 색 · 옅은 배경색). */
export const memberTones = {
  a: { color: colors.memberA, soft: colors.memberASoft },
  b: { color: colors.memberB, soft: colors.memberBSoft },
} as const;

export type MemberTone = keyof typeof memberTones;
