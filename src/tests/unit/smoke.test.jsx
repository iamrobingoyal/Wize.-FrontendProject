import { renderWizeApp } from '../testUtils.jsx';
import { screen } from '@testing-library/react';

describe('Wize app shell', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('renders the Wize primary tagline and supporting copy', async () => {
    renderWizeApp();

    expect(
      await screen.findByRole('heading', { name: /digital duniya\. ab bina darr ke\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/digital duniya mein, aapke saath\./i)
    ).toBeInTheDocument();
  });
});
