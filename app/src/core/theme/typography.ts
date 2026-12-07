import type { TextStyle } from 'react-native';

import { colors } from './colors';

/**
 * 글자 토큰. 시안은 Noto Sans KR(본문) · Inter(큰 숫자)를 쓴다.
 * 폰트 파일은 아직 번들하지 않았다 — 추가하면 fontFamily 만 채우면 된다.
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
  display: style(26, '700', { lineHeight: 34 }),
  headline: style(22, '700'),
  title: style(20, '700'),
  headerTitle: style(17, '700'),
  button: style(16, '700'),
  section: style(15, '700'),
  bodyStrong: style(15, '500'),
  body: style(15, '400'),
  description: style(14, '400', { color: colors.inkSecondary }),
  label: style(13, '500', { color: colors.inkSecondary }),
  labelStrong: style(13, '700'),
  caption: style(12, '400', { color: colors.inkSecondary }),
  captionStrong: style(12, '500', { color: colors.inkSecondary }),
  micro: style(11, '400', { color: colors.inkSecondary }),
  /** 분담 비율 같은 큰 숫자. */
  number: style(44, '700', { fontFamily: numberFontFamily }),
} as const satisfies Record<string, TextStyle>;
