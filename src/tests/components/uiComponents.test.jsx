import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWizeApp } from '../testUtils.jsx';
import { registerDemoAccount } from '../../services/authService.js';
import { getUserRecord, saveUserRecord } from '../../services/storageService.js';

describe('UI component interactions, pagination, simulations, and 404 page', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('toggles password visibility and displays inline validation errors on login', async () => {
    const user = userEvent.setup();
    renderWizeApp({ initialEntries: ['/login'] });

    const passwordInput = await screen.findByLabelText(/^password$/i);
    expect(passwordInput).toHaveAttribute('type', 'password');

    await user.click(screen.getByRole('button', { name: /show password/i }));
    expect(passwordInput).toHaveAttribute('type', 'text');

    await user.click(screen.getByRole('button', { name: /^sign in$/i }));
    expect(await screen.findByText(/please enter your email address/i)).toBeInTheDocument();
  });

  it('opens and closes mobile navigation menu on Escape', async () => {
    const user = userEvent.setup();
    renderWizeApp({ initialEntries: ['/'] });

    await user.click(await screen.findByRole('button', { name: /open navigation menu/i }));
    expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('navigation', { name: /mobile navigation/i })).not.toBeInTheDocument();
  });

  it('filters Academy modules by search and category', async () => {
    const user = userEvent.setup();
    renderWizeApp({ initialEntries: ['/academy'] });

    const search = await screen.findByLabelText(/search modules/i);
    await user.type(search, 'QR Code');
    expect(await screen.findByRole('heading', { name: /qr code safety/i })).toBeInTheDocument();

    await user.clear(search);
    await user.click(screen.getByRole('button', { name: /category/i }));
    await user.click(screen.getByRole('option', { name: 'Credentials' }));
    expect(await screen.findByRole('heading', { name: /pin and otp safety/i })).toBeInTheDocument();
  });

  it('paginates scan history records in My Wize', async () => {
    const user = userEvent.setup();
    const res = await registerDemoAccount({
      fullName: 'Pagination User',
      email: 'page@example.com',
      password: 'Password12',
      confirmPassword: 'Password12',
      acknowledgedDemo: true,
    });
    const record = getUserRecord(res.user.userId);
    record.scans = Array.from({ length: 7 }, (_, i) => ({
      scanId: `scn_${i + 1}`,
      date: new Date(2026, 0, i + 1).toISOString(),
      detectedCategory: 'Fake KYC',
      detectedCategories: ['kyc'],
      riskSummary: 'Some suspicious indicators found',
      label: `Scan Item ${i + 1}`,
    }));
    saveUserRecord(res.user.userId, record);

    renderWizeApp({ initialEntries: ['/account/history'] });

    expect(await screen.findByText(/page 1 of 2/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^next$/i }));
    expect(await screen.findByText(/page 2 of 2/i)).toBeInTheDocument();
  });

  it('provides educational feedback in interactive UPI simulation', async () => {
    const user = userEvent.setup();
    await registerDemoAccount({
      fullName: 'Sim Learner',
      email: 'sim@example.com',
      password: 'Password12',
      confirmPassword: 'Password12',
      acknowledgedDemo: true,
    });

    renderWizeApp({ initialEntries: ['/academy/understanding-upi/simulation'] });

    await user.click(await screen.findByRole('button', { name: /decline request/i }));
    expect(await screen.findByText(/safe decision! you noticed/i)).toBeInTheDocument();
  });

  it('renders 404 page for unknown routes', async () => {
    renderWizeApp({ initialEntries: ['/some/unknown/route'] });
    expect(
      await screen.findByRole('heading', { name: /we could not find that page/i })
    ).toBeInTheDocument();
  });
});
