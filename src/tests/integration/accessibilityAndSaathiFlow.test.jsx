import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWizeApp } from '../testUtils.jsx';

describe('Accessibility preferences and Wize Saathi API integration', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-font-scale');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('updates text size, theme, and language globally via Accessibility menu', async () => {
    const user = userEvent.setup();
    renderWizeApp({ initialEntries: ['/'] });

    await user.click(await screen.findByRole('button', { name: /accessibility/i }));
    await user.click(screen.getByRole('button', { name: /increase text size/i }));
    await user.click(screen.getByRole('button', { name: /^dark$/i }));
    await user.click(screen.getByRole('button', { name: /^hinglish$/i }));

    expect(document.documentElement.getAttribute('data-font-scale')).toBe('110');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(screen.getByText(/aaj hum aapki kya madad kar sakte hain/i)).toBeInTheDocument();
  });

  it('handles Saathi API success and graceful fallback on API failure', async () => {
    const user = userEvent.setup();
    globalThis.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({
          title: 'Unified Payments Interface',
          extract: 'UPI is an instant real-time payment system.',
          content_urls: { desktop: { page: 'https://en.wikipedia.org/wiki/Unified_Payments_Interface' } },
        }),
      })
      .mockRejectedValueOnce(new Error('Network down'));

    renderWizeApp({ initialEntries: ['/'] });

    await user.click(await screen.findByRole('button', { name: /open wize saathi assistant/i }));

    const input = await screen.findByLabelText(/ask a digital safety question/i);
    await user.type(input, 'Do I need my UPI PIN to receive money?');
    await user.click(screen.getByRole('button', { name: /^send$/i }));

    expect(await screen.findByText(/you never need to enter your upi pin/i)).toBeInTheDocument();
    expect(await screen.findByText(/background reference: unified payments interface/i)).toBeInTheDocument();

    // Second query triggers mocked fetch failure -> graceful fallback
    await user.type(input, 'What about QR refund?');
    await user.click(screen.getByRole('button', { name: /^send$/i }));

    expect(
      await screen.findByText(/scanning a qr code and entering your pin always sends money out/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/external reference lookup was unavailable; showing built-in wize guidance\./i)
    ).toBeInTheDocument();
  });

  it('shows a helpful message when browser voice recognition is unavailable', async () => {
    const user = userEvent.setup();
    renderWizeApp({ initialEntries: ['/'] });

    await user.click(await screen.findByRole('button', { name: /open wize saathi assistant/i }));
    await user.click(await screen.findByRole('button', { name: /start voice input/i }));

    expect(
      await screen.findByText(/voice input is not supported in this browser/i)
    ).toBeInTheDocument();
  });

  it('navigates directly when asked via guided navigation command', async () => {
    const user = userEvent.setup();
    renderWizeApp({ initialEntries: ['/'] });

    await user.click(await screen.findByRole('button', { name: /open wize saathi assistant/i }));
    const input = await screen.findByLabelText(/ask a digital safety question/i);
    await user.type(input, 'open shield');
    await user.click(screen.getByRole('button', { name: /^send$/i }));

    expect(
      await screen.findByText(/taking you to wize shield/i)
    ).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', { name: /pehle samjho, phir bharosa karo\./i })
    ).toBeInTheDocument();
  });
});
