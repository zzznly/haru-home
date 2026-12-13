import { render, screen } from '@testing-library/react-native';

import { Checkbox } from '../checkbox';

describe('Checkbox', () => {
  it('checked 일 때만 체크 표시를 그린다', async () => {
    const view = await render(<Checkbox checked />);
    expect(screen.getByText('✓')).toBeTruthy();

    await view.rerender(<Checkbox checked={false} />);
    expect(screen.queryByText('✓')).toBeNull();
  });
});
