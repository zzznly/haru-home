import { fireEvent, render, screen } from '@testing-library/react-native';

import TermsScreen from '@/app/terms';

const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace, back: jest.fn() }),
}));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));

const REQUIRED = [
  '[필수] 서비스 이용약관',
  '[필수] 개인정보 수집 · 이용',
  '[필수] AI 답변을 위한 대화 처리 위탁',
  '[필수] 만 14세 이상이에요',
];
const OPTIONAL = '[선택] 새 기능 · 소식 알림';

const checkbox = (name: string) => screen.getByRole('checkbox', { name });
const startButton = () => screen.getByRole('button', { name: '동의하고 시작하기' });

describe('L-1 약관 동의', () => {
  beforeEach(() => mockReplace.mockClear());

  it('처음에는 아무것도 체크되어 있지 않고 시작 버튼이 막혀 있다', async () => {
    await render(<TermsScreen />);

    expect(checkbox('전체 동의')).not.toBeChecked();
    expect(startButton()).toBeDisabled();

    await fireEvent.press(startButton());
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it('필수 항목을 모두 체크하면 선택 항목 없이도 시작할 수 있다', async () => {
    await render(<TermsScreen />);

    for (const name of REQUIRED.slice(0, 3)) {
      await fireEvent.press(checkbox(name));
    }
    expect(startButton()).toBeDisabled();

    await fireEvent.press(checkbox(REQUIRED[3]));
    expect(startButton()).toBeEnabled();
    expect(checkbox('전체 동의')).not.toBeChecked();

    await fireEvent.press(startButton());
    expect(mockReplace).toHaveBeenCalledWith('/household');
  });

  it('전체 동의는 모든 항목을 한 번에 켜고 끈다', async () => {
    await render(<TermsScreen />);

    await fireEvent.press(checkbox('전체 동의'));
    for (const name of [...REQUIRED, OPTIONAL]) {
      expect(checkbox(name)).toBeChecked();
    }

    await fireEvent.press(checkbox(OPTIONAL));
    expect(checkbox('전체 동의')).not.toBeChecked();
    expect(startButton()).toBeEnabled();

    await fireEvent.press(checkbox(OPTIONAL));
    await fireEvent.press(checkbox('전체 동의'));
    for (const name of [...REQUIRED, OPTIONAL]) {
      expect(checkbox(name)).not.toBeChecked();
    }
    expect(startButton()).toBeDisabled();
  });
});
