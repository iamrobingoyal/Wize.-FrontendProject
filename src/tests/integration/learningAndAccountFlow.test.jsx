import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWizeApp } from '../testUtils.jsx';
import { registerDemoAccount } from '../../services/authService.js';

describe('Academy lesson completion and My Wize scan history management', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('updates Academy and My Wize when a lesson is completed', async () => {
    const user = userEvent.setup();
    await registerDemoAccount({
      fullName: 'Devika Rao',
      email: 'devika@example.com',
      password: 'Password12',
      confirmPassword: 'Password12',
      acknowledgedDemo: true,
    });

    renderWizeApp({ initialEntries: ['/academy/qr-code-safety/lesson/qr-lesson-1'] });

    await user.click(
      await screen.findByRole('button', {
        name: /money will be deducted from your account/i,
      })
    );
    expect(await screen.findByText(/scanning a qr code \+ entering your pin/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /mark lesson complete/i }));
    // Navigate to My Wize
    await user.click(screen.getByRole('button', { name: /account menu for devika rao/i }));
    await user.click(screen.getByRole('menuitem', { name: /my wize/i }));

    expect(await screen.findByText(/1 \/ 7/i)).toBeInTheDocument();
    expect(screen.getByText(/1 lessons completed/i)).toBeInTheDocument();
  });

  it('allows deleting a scan history record in My Wize', async () => {
    const user = userEvent.setup();
    await registerDemoAccount({
      fullName: 'Rohan Joshi',
      email: 'rohan@example.com',
      password: 'Password12',
      confirmPassword: 'Password12',
      acknowledgedDemo: true,
    });

    renderWizeApp({ initialEntries: ['/shield'] });

    await user.type(await screen.findByLabelText(/message to inspect/i), 'Share OTP now');
    await user.type(screen.getByLabelText(/optional label/i), 'Suspicious Call');
    await user.click(screen.getByRole('button', { name: /analyse message/i }));

    await user.click(screen.getByRole('button', { name: /account menu for rohan joshi/i }));
    await user.click(screen.getByRole('menuitem', { name: /my wize/i }));
    await user.click(await screen.findByRole('link', { name: /activity & scans/i }));

    expect(await screen.findByText('Suspicious Call')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /delete suspicious call/i }));
    await user.click(await screen.findByRole('button', { name: /delete record/i }));

    expect(await screen.findByText(/no saved scan records yet/i)).toBeInTheDocument();
  });
});
