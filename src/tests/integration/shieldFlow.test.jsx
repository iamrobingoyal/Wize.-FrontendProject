import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWizeApp } from '../testUtils.jsx';
import { registerDemoAccount } from '../../services/authService.js';

describe('Wize Shield guest scan quota and registered unlimited flow', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('allows 2 guest scans, rejects empty input without consuming quota, and prompts on 3rd', async () => {
    const user = userEvent.setup();
    renderWizeApp({ initialEntries: ['/shield'] });

    const input = await screen.findByLabelText(/message to inspect/i);
    const analyseBtn = screen.getByRole('button', { name: /analyse message/i });

    // Empty submission rejected without consuming quota
    await user.click(analyseBtn);
    expect(await screen.findByText(/please paste or type a message/i)).toBeInTheDocument();
    expect(screen.getByText(/0 of 2 used/i)).toBeInTheDocument();

    // 1st successful scan
    await user.type(input, 'Share OTP immediately to prevent block');
    await user.click(analyseBtn);
    expect(await screen.findByText(/1 of 2 used/i)).toBeInTheDocument();
    expect(
      screen.getAllByText(/multiple suspicious indicators found/i).length
    ).toBeGreaterThan(0);

    // 2nd successful scan
    await user.clear(input);
    await user.type(input, 'Scan QR code to receive refund');
    await user.click(analyseBtn);
    expect(await screen.findByText(/2 of 2 used/i)).toBeInTheDocument();

    // 3rd attempt triggers registration modal
    await user.clear(input);
    await user.type(input, 'Another message after limit');
    await user.click(analyseBtn);

    expect(
      await screen.findByRole('heading', { name: /stay protected with wize\./i })
    ).toBeInTheDocument();
  });

  it('allows registered users unlimited local scans', async () => {
    const user = userEvent.setup();
    await registerDemoAccount({
      fullName: 'Meera Nair',
      email: 'meera@example.com',
      password: 'Password12',
      confirmPassword: 'Password12',
      acknowledgedDemo: true,
    });

    renderWizeApp({ initialEntries: ['/shield'] });

    expect(await screen.findByText(/unlimited local message checks enabled/i)).toBeInTheDocument();

    const input = screen.getByLabelText(/message to inspect/i);
    const analyseBtn = screen.getByRole('button', { name: /analyse message/i });

    for (const msg of ['First check OTP', 'Second check KYC', 'Third check QR code']) {
      await user.clear(input);
      await user.type(input, msg);
      await user.click(analyseBtn);
    }

    expect(screen.queryByRole('heading', { name: /stay protected with wize\./i })).not.toBeInTheDocument();
  });
});
