import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useDebounce } from '../hooks/useDebounce.js';
import {
  clearScanRecords,
  deleteScanRecord,
  renameScanLabel,
} from '../store/scanSlice.js';
import { addActivityRecord } from '../store/activitySlice.js';
import {
  filterAndSortScanHistory,
  selectActivities,
  selectLearningState,
  selectScans,
} from '../store/selectors.js';
import { ACADEMY_MODULES } from '../data/modules.js';
import { useToast } from '../components/common/ToastContext.jsx';
import { Tabs } from '../components/common/Tabs.jsx';
import { ConfirmDialog } from '../components/common/ConfirmDialog.jsx';
import { EmptyState } from '../components/common/LoadingSpinner.jsx';
import { Button } from '../components/common/Button.jsx';
import { SelectDropdown } from '../components/common/SelectDropdown.jsx';
import { TrashIcon } from '../components/common/Icons.jsx';

const PAGE_SIZE = 5;

export function AccountHistory() {
  const dispatch = useDispatch();
  const { showToast } = useToast();

  const scans = useSelector(selectScans);
  const activities = useSelector(selectActivities);
  const learningState = useSelector(selectLearningState);

  const [activeTab, setActiveTab] = useState('scans');
  const [searchInput, setSearchInput] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');
  const [page, setPage] = useState(1);

  const [editingScanId, setEditingScanId] = useState(null);
  const [editingLabel, setEditingLabel] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const debouncedSearch = useDebounce(searchInput, 200);

  const scanCategories = useMemo(() => {
    const unique = new Set(scans.map((s) => s.detectedCategory).filter(Boolean));
    return ['all', ...Array.from(unique)];
  }, [scans]);

  const filteredScans = useMemo(
    () =>
      filterAndSortScanHistory(scans, {
        search: debouncedSearch,
        category: categoryFilter,
        sortOrder,
      }),
    [scans, debouncedSearch, categoryFilter, sortOrder]
  );

  const totalPages = Math.max(1, Math.ceil(filteredScans.length / PAGE_SIZE));

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const pagedScans = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredScans.slice(start, start + PAGE_SIZE);
  }, [filteredScans, page]);

  const handleSaveLabel = (scanId) => {
    const clean = editingLabel.trim();
    if (!clean) return;
    dispatch(renameScanLabel({ scanId, label: clean }));
    setEditingScanId(null);
    setEditingLabel('');
    showToast('Scan label updated.');
  };

  const handleDeleteOne = () => {
    if (!pendingDeleteId) return;
    dispatch(deleteScanRecord(pendingDeleteId));
    dispatch(
      addActivityRecord({
        type: 'account',
        title: 'Deleted a scan record',
        detail: 'Removed selected record from personal scan history.',
      })
    );
    showToast('Scan record deleted.');
    setPendingDeleteId(null);
  };

  const handleClearAll = () => {
    dispatch(clearScanRecords());
    dispatch(
      addActivityRecord({
        type: 'account',
        title: 'Cleared scan history',
        detail: 'Removed all saved message analysis summaries.',
      })
    );
    showToast('All scan history records cleared.');
  };

  return (
    <div className="surface-card">
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        ariaLabel="History sections"
        tabs={[
          { id: 'scans', label: `Scan History (${scans.length})` },
          { id: 'learning', label: `Learning History (${learningState.completedLessonIds.length})` },
          { id: 'activity', label: `Activity Log (${activities.length})` },
        ]}
      />

      {activeTab === 'scans' && (
        <div role="tabpanel" id="panel-scans" aria-labelledby="tab-scans">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-end', marginBottom: '1.25rem' }}>
            <div className="form-field" style={{ flex: '1 1 13rem' }}>
              <label htmlFor="scan-history-search" className="form-label">
                Search scan history
              </label>
              <input
                id="scan-history-search"
                type="search"
                className="form-input"
                placeholder="Search label or category..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="form-field" style={{ minWidth: '12rem' }}>
              <SelectDropdown
                id="scan-history-category"
                label="Category"
                value={categoryFilter}
                onChange={(val) => {
                  setCategoryFilter(val);
                  setPage(1);
                }}
                options={scanCategories.map((cat) => ({
                  value: cat,
                  label: cat === 'all' ? 'All Categories' : cat,
                }))}
              />
            </div>

            <div className="form-field" style={{ minWidth: '10.5rem' }}>
              <SelectDropdown
                id="scan-history-sort"
                label="Sort by date"
                value={sortOrder}
                onChange={setSortOrder}
                options={[
                  { value: 'newest', label: 'Newest first' },
                  { value: 'oldest', label: 'Oldest first' },
                ]}
              />
            </div>

            {scans.length > 0 && (
              <Button variant="danger" size="sm" onClick={() => setConfirmClearAll(true)}>
                Clear All
              </Button>
            )}
          </div>

          {scans.length === 0 ? (
            <EmptyState
              title="No saved scan records yet"
              description="Messages you inspect in Wize Shield while signed in will appear here as privacy-safe category summaries."
              action={
                <Link to="/shield" className="btn btn--primary">
                  Open Wize Shield
                </Link>
              }
            />
          ) : filteredScans.length === 0 ? (
            <EmptyState
              title="No matching scan records"
              description="Try clearing your search or category filter."
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSearchInput('');
                    setCategoryFilter('all');
                  }}
                >
                  Reset Filters
                </Button>
              }
            />
          ) : (
            <>
              <div style={{ display: 'grid', gap: '0.85rem', marginBottom: '1.25rem' }}>
                {pagedScans.map((scan) => {
                  const isEditing = editingScanId === scan.scanId;
                  return (
                    <div
                      key={scan.scanId}
                      style={{
                        padding: '1rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '1rem',
                        flexWrap: 'wrap',
                      }}
                    >
                      <div style={{ flex: '1 1 16rem' }}>
                        {isEditing ? (
                          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                            <label htmlFor={`edit-${scan.scanId}`} className="sr-only">
                              New label
                            </label>
                            <input
                              id={`edit-${scan.scanId}`}
                              type="text"
                              className="form-input"
                              style={{ maxWidth: '16rem', minHeight: '2.25rem' }}
                              value={editingLabel}
                              onChange={(e) => setEditingLabel(e.target.value)}
                            />
                            <Button size="sm" onClick={() => handleSaveLabel(scan.scanId)}>
                              Save
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setEditingScanId(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <>
                            <div style={{ fontWeight: 700 }}>{scan.label}</div>
                            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                              {scan.riskSummary} • {scan.detectedCategory} •{' '}
                              {new Date(scan.date).toLocaleString()}
                            </div>
                          </>
                        )}
                      </div>

                      {!isEditing && (
                        <div style={{ display: 'flex', gap: '0.45rem' }}>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => {
                              setEditingScanId(scan.scanId);
                              setEditingLabel(scan.label);
                            }}
                          >
                            Rename
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setPendingDeleteId(scan.scanId)}
                            aria-label={`Delete ${scan.label}`}
                          >
                            <TrashIcon size={16} />
                          </Button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    Page {page} of {totalPages}
                  </span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      Previous
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={page >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {activeTab === 'learning' && (
        <div role="tabpanel" id="panel-learning" aria-labelledby="tab-learning">
          {learningState.completedLessonIds.length === 0 ? (
            <EmptyState
              title="No completed lessons yet"
              description="Start with Module 1 in Wize Academy to track completed lessons and modules."
              action={
                <Link to="/academy" className="btn btn--primary">
                  Go to Wize Academy
                </Link>
              }
            />
          ) : (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {ACADEMY_MODULES.map((mod) => {
                const doneLessons = mod.lessons.filter((l) =>
                  learningState.completedLessonIds.includes(l.id)
                );
                if (doneLessons.length === 0) return null;
                return (
                  <div
                    key={mod.id}
                    style={{
                      padding: '0.9rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ fontWeight: 700, marginBottom: '0.35rem' }}>{mod.title}</div>
                    <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {doneLessons.map((l) => (
                        <li key={l.id}>{l.title}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'activity' && (
        <div role="tabpanel" id="panel-activity" aria-labelledby="tab-activity">
          {activities.length === 0 ? (
            <EmptyState
              title="No activity recorded yet"
              description="Your recent lessons, simulations, and Shield checks will show here."
            />
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.65rem' }}>
              {activities.map((act) => (
                <li
                  key={act.id}
                  style={{
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--bg-secondary)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <strong>{act.title}</strong>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {new Date(act.timestamp).toLocaleString()}
                    </span>
                  </div>
                  {act.detail && (
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {act.detail}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(pendingDeleteId)}
        onClose={() => setPendingDeleteId(null)}
        onConfirm={handleDeleteOne}
        title="Delete scan record?"
        message="This will remove the selected summary record from your personal scan history."
        confirmLabel="Delete Record"
      />

      <ConfirmDialog
        isOpen={confirmClearAll}
        onClose={() => setConfirmClearAll(false)}
        onConfirm={handleClearAll}
        title="Clear all scan history?"
        message="All saved scan labels and summaries for this account will be permanently deleted."
        confirmLabel="Clear All"
      />
    </div>
  );
}

export default AccountHistory;
