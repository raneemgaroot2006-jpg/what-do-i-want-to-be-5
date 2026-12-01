import { useApp } from '../context/AppContext';

const TYPE_STYLE = {
  dwell: 'bg-soft',
  error: 'bg-soft',
  'auto-contrast': 'bg-soft',
  manual: 'bg-soft',
  choice: 'bg-soft',
};
const TYPE_LABEL = {
  dwell: '⏱ DWELL', dwell_exceeded: '⏱ DWELL', error: '⚠ ERROR', input_error: '⚠ ERROR',
  'auto-contrast': '◐ AUTO-CONTRAST', high_contrast_on: '◐ AUTO-CONTRAST', manual: '✋ MANUAL', choice: '🧪 SIM CHOICE',
};
const STATUS = {
  off: 'Local only (Firebase not configured)',
  connecting: 'Connecting to Firestore…',
  live: 'Live from Firestore (latest 40)',
  error: 'Firestore unreachable: showing local log',
};

/** Real-time Friction Log: evaluator overlay showing every hesitation / error event. */
export default function FrictionPanel() {
  const { panelOpen, setPanelOpen, log, setLog, counts, settings, setSettings, resetAdaptive, highContrast, remoteLog, remoteStatus } = useApp();
  if (!panelOpen) return null;

  // Persisted events (survive reloads) when Firestore is live; otherwise this session's local log.
  const useRemote = remoteStatus === 'live';
  const rows = useRemote ? remoteLog : [...log].reverse();

  const exportLog = () => {
    const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'friction-log.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <aside
      dir="ltr"
      aria-label="Real-time friction log"
      className="fixed inset-x-0 bottom-0 z-40 mx-auto max-h-[60vh] w-full max-w-2xl animate-pop overflow-hidden rounded-t-2xl border-2 border-brand bg-card shadow-2xl"
    >
      <div className="flex items-center justify-between gap-2 border-b border-line p-3">
        <h2 className="text-base font-bold">Real-time Friction Log</h2>
        <button className="btn btn-ghost !min-h-[36px] !px-3 !py-1 text-sm" onClick={() => setPanelOpen(false)} aria-label="Close friction log">
          Close ✕
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 p-3 text-center text-sm">
        <div className="card !p-2"><div className="text-xl font-bold">{counts.errors}</div>errors</div>
        <div className="card !p-2"><div className="text-xl font-bold">{counts.hesitations}</div>hesitations</div>
        <div className="card !p-2"><div className="text-xl font-bold">{highContrast ? 'ON' : 'OFF'}</div>high contrast</div>
      </div>

      <p className="px-3 pb-1 text-xs text-muted" role="status">
        <span aria-hidden="true">{remoteStatus === 'live' ? '🟢' : remoteStatus === 'error' ? '🔴' : '⚪'} </span>
        {STATUS[remoteStatus]}
      </p>

      <div className="flex flex-wrap items-center gap-3 px-3 pb-2 text-sm">
        <label className="flex items-center gap-2">
          Dwell threshold
          <select
            className="input !w-auto !py-1"
            value={settings.dwellMs}
            onChange={(e) => setSettings((s) => ({ ...s, dwellMs: Number(e.target.value) }))}
          >
            <option value={3000}>3 s (demo)</option>
            <option value={6000}>6 s (default)</option>
            <option value={8000}>8 s</option>
          </select>
        </label>
        <span className="text-muted">Auto-contrast at {settings.errorLimit} errors or {settings.hesitationLimit} hesitations</span>
      </div>

      <div className="flex gap-2 px-3 pb-2">
        <button className="btn btn-ghost !min-h-[36px] !px-3 !py-1 text-sm" onClick={exportLog} disabled={!rows.length}>Export JSON</button>
        <button className="btn btn-ghost !min-h-[36px] !px-3 !py-1 text-sm" onClick={() => setLog([])} disabled={!log.length}>Clear local</button>
        <button className="btn btn-ghost !min-h-[36px] !px-3 !py-1 text-sm" onClick={resetAdaptive}>Reset adaptive state</button>
      </div>

      <div className="max-h-[28vh] overflow-auto px-3 pb-3">
        {rows.length === 0 ? (
          <p className="text-sm text-muted">No friction yet. Try leaving a field idle, or enter a wrong password.</p>
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-line">
                <th className="py-1 pr-2">Time</th>
                <th className="pr-2">Event</th>
                <th className="pr-2">Task / field</th>
                <th className="pr-2">Err</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.id} className={`border-b border-line align-top ${TYPE_STYLE[e.type] || ''}`}>
                  <td className="py-1 pr-2 whitespace-nowrap">{e.time}</td>
                  <td className="pr-2 whitespace-nowrap font-semibold">{TYPE_LABEL[e.type] || e.type}</td>
                  <td className="pr-2">{e.form} / {e.field}{e.session && <span className="block text-[10px] text-muted">#{e.session.slice(0, 4)}{e.pending ? ' ⏳' : ''}</span>}</td>
                  <td className="pr-2">{e.errorsSoFar}</td>
                  <td>{e.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </aside>
  );
}
