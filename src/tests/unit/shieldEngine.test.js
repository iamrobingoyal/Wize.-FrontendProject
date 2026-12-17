import {
  MAX_GUEST_SCANS,
  analyzeMessageText,
  getGuestQuotaStatus,
  recordGuestSuccessfulScan,
} from '../../services/shieldService.js';

describe('Wize Shield rule engine and guest scan limit', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('rejects empty or whitespace-only input without affecting guest quota', () => {
    const res = analyzeMessageText('   ');
    expect(res.ok).toBe(false);
    expect(getGuestQuotaStatus().used).toBe(0);
  });

  it('detects multiple scam categories and generates risk indicators', () => {
    const res = analyzeMessageText(
      'URGENT: Your KYC expired. Account blocked within 10 minutes. Visit http://verify-bank.xyz and share OTP.'
    );
    expect(res.ok).toBe(true);
    expect(res.result.resultLabel).toBe('Multiple suspicious indicators found');
    expect(res.result.detectedCategories).toEqual(
      expect.arrayContaining(['otp_pin', 'urgency', 'kyc', 'suspicious_link'])
    );
    expect(res.result.highlightedPhrases.length).toBeGreaterThan(0);
    expect(res.result.suggestEmergencyHelp).toBe(true);
  });

  it('returns clear label with disclaimer when no known indicators are found', () => {
    const res = analyzeMessageText('Dinner is ready at 8 PM.');
    expect(res.ok).toBe(true);
    expect(res.result.resultLabel).toBe('No known indicators detected');
  });

  it('enforces exactly 2 guest scans and blocks the 3rd', () => {
    const scan1 = analyzeMessageText('Share OTP urgently').result;
    const scan2 = analyzeMessageText('Scan QR to receive cashback').result;
    const scan3 = analyzeMessageText('Hello friend').result;

    const r1 = recordGuestSuccessfulScan(scan1, 'Share OTP urgently');
    expect(r1.ok).toBe(true);
    expect(r1.quota.used).toBe(1);

    const r2 = recordGuestSuccessfulScan(scan2, 'Scan QR to receive cashback');
    expect(r2.ok).toBe(true);
    expect(r2.quota.used).toBe(MAX_GUEST_SCANS);
    expect(r2.quota.limitReached).toBe(true);

    const r3 = recordGuestSuccessfulScan(scan3, 'Hello friend');
    expect(r3.ok).toBe(false);
    expect(r3.limitReached).toBe(true);
  });
});
