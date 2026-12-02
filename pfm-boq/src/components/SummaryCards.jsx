import { useLang } from '../i18n/LangContext.jsx'
const f = (v) => v.toLocaleString('en-US', { maximumFractionDigits: 2 })
export default function SummaryCards({ s }) {
  const { t } = useLang()
  const C = ({ k, v, cls = '' }) => (
    <div className="bg-white border border-slate-200 rounded px-3 py-1 min-w-[120px]">
      <div className="text-[11px] text-slate-500">{t(k)}</div><div className={`font-bold tabular-nums ${cls}`}>{v}</div>
    </div>
  )
  return (
    <div className="flex gap-2 flex-wrap noprint">
      <C k="gross" v={f(s.gross)} /><C k="deductions" v={f(s.ded)} cls={s.ded > s.gross ? 'text-warn' : ''} />
      <C k="net" v={f(s.net)} cls="text-ok" /><C k="items" v={s.items} />
      <div className="bg-white border border-slate-200 rounded px-3 py-1 min-w-[160px]">
        <div className="text-[11px] text-slate-500">{t('progress')} — {s.progress}%</div>
        <div className="h-2 bg-slate-200 rounded mt-1.5"><div className="h-2 bg-ok rounded" style={{ width: `${s.progress}%` }} /></div>
      </div>
    </div>
  )
}
