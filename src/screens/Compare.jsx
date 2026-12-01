import { useState } from 'react';
import { useApp } from '../context/AppContext';

const Select = ({ id, label, value, set, careers }) => (
  <div>
    <label htmlFor={id} className="mb-1 block text-sm font-semibold">{label}</label>
    <select id={id} className="input" value={value} onChange={(e) => set(e.target.value)}>
      {careers.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.title}</option>)}
    </select>
  </div>
);

export default function Compare() {
  const { t, careers, getC } = useApp();
  const [a, setA] = useState('software');
  const [b, setB] = useState('doctor');
  const ca = getC(a);
  const cb = getC(b);

  const rows = [
    ['cmp.field', (c) => t(`cat.${c.category}`)],
    ['cmp.salary', (c) => c.salary],
    ['cmp.education', (c) => c.education],
    ['cmp.outlook', (c) => c.outlook],
    ['cmp.difficulty', (c) => t('cd.outOf', { n: c.difficulty })],
    ['cmp.skills', (c) => c.skills.join(t('sep'))],
  ];

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Select id="cmp-a" label={t('cmp.a')} value={a} set={setA} careers={careers} />
        <Select id="cmp-b" label={t('cmp.b')} value={b} set={setB} careers={careers} />
      </div>
      <div className="overflow-x-auto">
        <table className="card w-full border-collapse !p-0 text-start text-sm">
          <caption className="sr-only">{t('cmp.caption', { a: ca.title, b: cb.title })}</caption>
          <thead>
            <tr className="border-b-2 border-line">
              <th scope="col" className="p-3 text-start"><span className="sr-only">{t('cmp.feature')}</span></th>
              <th scope="col" className="p-3 text-start">{ca.icon} {ca.title}</th>
              <th scope="col" className="p-3 text-start">{cb.icon} {cb.title}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([key, fn]) => (
              <tr key={key} className="border-b border-line align-top">
                <th scope="row" className="p-3 text-start font-semibold text-muted">{t(key)}</th>
                <td className="p-3">{fn(ca)}</td>
                <td className="p-3">{fn(cb)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
