import type { TextStyle } from 'react-native';

import { colors } from './colors';

/**
 * 글자 토큰. 시안은 Noto Sans KR(본문) · Inter(큰 숫자)를 쓴다.
 * 본문 폰트 파일은 아직 번들하지 않았다 — 추가하면 fontFamily 만 채우면 된다.
 * 워드마크의 Nunito 는 `src/app/_layout.tsx` 에서 불러온다.
 */
const fontFamily: string | undefined = undefined;
const numberFontFamily: string | undefined = undefined;

function style(fontSize: number, fontWeight: TextStyle['fontWeight'], extra: TextStyle = {}): TextStyle {
  return {
    fontFamily,
    fontSize,
    fontWeight,
    lineHeight: Math.round(fontSize * 1.4),
    color: colors.inkPrimary,
    ...extra,
  };
}

export const typography = {
  hero: style(28, '700', { lineHeight: 38 }),
  display: style(26, '700', { lineHeight: 34 }),
  headline: style(22, '700'),
  title: style(20, '700'),
  headerTitle: style(17, '700'),
  button: style(16, '700'),
  section: style(15, '700'),
  bodyStrong: style(15, '500'),
  body: style(15, '400'),
  description: style(14, '400', { color: colors.inkSecondary }),
  rowStrong: style(14, '700'),
  row: style(14, '500'),
  label: style(13, '500', { color: colors.inkSecondary }),
  labelStrong: style(13, '700'),
  caption: style(12, '400', { color: colors.inkSecondary }),
  captionStrong: style(12, '500', { color: colors.inkSecondary }),
  micro: style(11, '400', { color: colors.inkSecondary }),
  /** 로고 옆 워드마크 (Nunito ExtraBold). 굵기는 폰트 파일에 들어 있어 fontWeight 를 주지 않는다. */
  wordmark: style(17, 'normal', { fontFamily: 'Nunito_800ExtraBold', letterSpacing: -0.17 }),
  /** 분담 비율 같은 큰 숫자. */
  number: style(44, '700', { fontFamily: numberFontFamily }),
} as const satisfies Record<string, TextStyle>;
