import { calculateModuleCompletion } from '../../utils/progress.js';
import { getRecommendedContinuation } from '../../utils/recommendations.js';
import { filterAndSortScanHistory } from '../../store/selectors.js';
import { safeReadJSON } from '../../services/storageService.js';

describe('Progress, recommendations, history filtering, and storage recovery', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('calculates module completion percentage accurately from completed modules', () => {
    const zero = calculateModuleCompletion({ completedModuleIds: [] });
    expect(zero.percentage).toBe(0);

    const full = calculateModuleCompletion({
      completedModuleIds: [
        'digital-payment-basics',
        'understanding-upi',
        'pin-otp-safety',
        'qr-code-safety',
        'recognising-fraud',
        'safe-online-transactions',
        'what-to-do-after-fraud',
      ],
    });
    expect(full.percentage).toBe(100);
    expect(full.allCompleted).toBe(true);
  });

  it('maps continuation recommendations for new, in-progress, and completed learners', () => {
    const starter = getRecommendedContinuation(
      { completedLessonIds: [], completedModuleIds: [], lastVisitedLesson: null },
      ['upi-safety']
    );
    expect(starter.module.id).toBe('understanding-upi');

    const completedAll = getRecommendedContinuation({
      completedLessonIds: ['dpb-lesson-1'],
      completedModuleIds: [
        'digital-payment-basics',
        'understanding-upi',
        'pin-otp-safety',
        'qr-code-safety',
        'recognising-fraud',
        'safe-online-transactions',
        'what-to-do-after-fraud',
      ],
      lastVisitedLesson: null,
    });
    expect(completedAll.status).toBe('all_completed');
  });

  it('filters and sorts scan history records cleanly', () => {
    const records = [
      {
        scanId: '1',
        date: '2026-01-01T10:00:00Z',
        detectedCategory: 'Fake KYC',
        riskSummary: 'Multiple suspicious indicators found',
        label: 'Bank SMS',
      },
      {
        scanId: '2',
        date: '2026-02-01T10:00:00Z',
        detectedCategory: 'QR Code Payment Trap',
        riskSummary: 'Some suspicious indicators found',
        label: 'Sofa Buyer',
      },
    ];

    const filtered = filterAndSortScanHistory(records, {
      search: 'sofa',
      category: 'all',
      sortOrder: 'newest',
    });
    expect(filtered).toHaveLength(1);
    expect(filtered[0].scanId).toBe('2');

    const oldest = filterAndSortScanHistory(records, { sortOrder: 'oldest' });
    expect(oldest[0].scanId).toBe('1');
  });

  it('recovers safely from corrupted JSON in localStorage', () => {
    localStorage.setItem('wize_v1_accounts', '{bad-json');
    expect(safeReadJSON('accounts', [])).toEqual([]);
  });
});
