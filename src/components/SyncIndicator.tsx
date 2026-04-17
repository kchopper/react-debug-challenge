import { useEffect, useState } from 'react';

/**
 * Shows how long it has been since the last successful sync.
 * The user can click "Refresh" to simulate a new sync.
 */
export function SyncIndicator() {
  const [lastSync, setLastSync] = useState<number>(Date.now());
  const [secondsAgo, setSecondsAgo] = useState<number>(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      const delta = Math.floor((Date.now() - lastSync) / 1000);
      setSecondsAgo(delta);
    }, 1000);
    return () => window.clearInterval(id);
  }, [lastSync]);

  const refresh = () => {
    setLastSync(Date.now());
    setSecondsAgo(0);
  };

  return (
    <div className="sync">
      <span className="sync__dot" aria-hidden />
      <span className="sync__label">
        Last synced <strong>{secondsAgo}s</strong> ago
      </span>
      <button className="sync__btn" onClick={refresh}>
        Refresh
      </button>
    </div>
  );
}
