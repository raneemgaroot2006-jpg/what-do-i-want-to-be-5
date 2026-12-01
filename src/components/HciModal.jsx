import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { HCI_MAPPING } from '../data/hci';

export default function HciModal({ open, onClose }) {
  const { t, lang } = useApp();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  const rows = HCI_MAPPING.map((r) => (lang === 'ar' ? { ...r, ...r.ar } : r));

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hci-title"
        className="max-h-[90vh] w-full max-w-4xl overflow-auto rounded-t-2xl border border-line bg-card p-5 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h2 id="hci-title" className="text-xl font-bold">{t('hci.title')}</h2>
            <p className="text-sm text-muted">{t('hci.sub')}</p>
          </div>
          <button ref={closeRef} onClick={onClose} className="btn btn-ghost !min-h-[40px] !px-3 !py-1">{t('hci.close')}</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-start text-sm">
            <thead>
              <tr className="border-b-2 border-line text-start">
                <th scope="col" className="p-2 text-start">{t('hci.c1')}</th>
                <th scope="col" className="p-2 text-start">{t('hci.c2')}</th>
                <th scope="col" className="p-2 text-start">{t('hci.c3')}</th>
                <th scope="col" className="p-2 text-start">{t('hci.c4')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.feature} className="border-b border-line align-top">
                  <th scope="row" className="p-2 text-start font-semibold">{r.feature}</th>
                  <td className="p-2">{r.logic}</td>
                  <td className="p-2">{r.principle}</td>
                  <td className="p-2">{r.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
