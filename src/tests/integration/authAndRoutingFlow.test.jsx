import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWizeApp } from '../testUtils.jsx';
import { registerDemoAccount } from '../../services/authService.js';

describe('Authentication, onboarding, protected routing, and account separation', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('completes signup -> onboarding -> personalized homepage', async () => {
    const user = userEvent.setup();
    renderWizeApp({ initialEntries: ['/signup'] });

    await user.type(await screen.findByLabelText(/full name/i), 'Ananya Verma');
    await user.type(screen.getByLabelText(/email address/i), 'ananya@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'SafePass12');
    await user.type(screen.getByLabelText(/confirm password/i), 'SafePass12');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: /create free account/i }));

    expect(
      await screen.findByRole('heading', { name: /namaste, ananya!/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^continue$/i }));
    await user.click(screen.getByText(/learning upi safety/i));
    await user.click(screen.getByRole('button', { name: /next: comfort & language/i }));
    await user.click(screen.getByRole('button', { name: /finish setup/i }));

    expect(
      await screen.findByRole('heading', { name: /namaste, ananya\./i })
    ).toBeInTheDocument();
  });

  it('redirects guest from protected academy module to login and restores intended destination', async () => {
    const user = userEvent.setup();
    await registerDemoAccount({
      fullName: 'Karan Mehta',
      email: 'karan@example.com',
      password: 'Password12',
      confirmPassword: 'Password12',
      acknowledgedDemo: true,
    });
    // Mark onboarding done for Karan
    const accounts = JSON.parse(localStorage.getItem('wize_v1_accounts'));
    accounts[0].onboardingCompleted = true;
    localStorage.setItem('wize_v1_accounts', JSON.stringify(accounts));
    localStorage.removeItem('wize_v1_session');

    renderWizeApp({ initialEntries: ['/academy/understanding-upi'] });

    expect(
      await screen.findByText(/please sign in or create a free demonstration account/i)
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText(/email address/i), 'karan@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'Password12');
    await user.click(screen.getByRole('button', { name: /^sign in$/i }));

    expect(
      await screen.findByRole('heading', { name: /understanding upi/i })
    ).toBeInTheDocument();
  });

  it('isolates User A data from User B on logout and account switching', async () => {
    const user = userEvent.setup();
    renderWizeApp({ initialEntries: ['/signup'] });

    // User A signs up and scans a message
    await user.type(await screen.findByLabelText(/full name/i), 'User Alpha');
    await user.type(screen.getByLabelText(/email address/i), 'alpha@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'AlphaPass1');
    await user.type(screen.getByLabelText(/confirm password/i), 'AlphaPass1');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: /create free account/i }));

    await user.click(await screen.findByRole('button', { name: /skip onboarding/i }));
    await user.click(await screen.findByRole('link', { name: /open wize shield/i }));

    await user.type(
      await screen.findByLabelText(/message to inspect/i),
      'URGENT: Share OTP immediately'
    );
    await user.click(screen.getByRole('button', { name: /analyse message/i }));
    expect(await screen.findByText(/multiple suspicious indicators found/i)).toBeInTheDocument();

    // Logout User A via account dropdown
    await user.click(screen.getByRole('button', { name: /account menu for user alpha/i }));
    await user.click(screen.getByRole('menuitem', { name: /logout/i }));

    // Sign up User B
    await user.click(await screen.findByRole('link', { name: /^get started$/i }));
    await user.type(await screen.findByLabelText(/full name/i), 'User Beta');
    await user.type(screen.getByLabelText(/email address/i), 'beta@example.com');
    await user.type(screen.getByLabelText(/^password$/i), 'BetaPass12');
    await user.type(screen.getByLabelText(/confirm password/i), 'BetaPass12');
    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: /create free account/i }));
    await user.click(await screen.findByRole('button', { name: /skip onboarding/i }));

    expect(await screen.findByText(/saved shield checks: 0/i)).toBeInTheDocument();
  });
});
