import { fireEvent, render, screen } from '@testing-library/react-native';

import { Button } from '../button';

describe('Button', () => {
  it('누르면 onPress 를 부른다', async () => {
    const onPress = jest.fn();
    await render(<Button label="가구 만들기" onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button', { name: '가구 만들기' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('disabled 면 눌러도 onPress 를 부르지 않는다', async () => {
    const onPress = jest.fn();
    await render(<Button label="참여하기" onPress={onPress} disabled />);

    await fireEvent.press(screen.getByRole('button', { name: '참여하기' }));

    expect(onPress).not.toHaveBeenCalled();
  });
});
