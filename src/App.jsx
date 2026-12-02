import { useMemo, useState } from 'react'
import { useLang } from './i18n/LangContext.jsx'
import { WORKSPACES, SAMPLE, calc } from './data/model.js'
import MainLayout from './components/MainLayout.jsx'
import Ribbon from './components/Ribbon.jsx'
import Sidebar from './components/Sidebar.jsx'
import SummaryCards from './components/SummaryCards.jsx'
import SpreadsheetTable from './components/SpreadsheetTable.jsx'

const n = (v) => parseFloat(v) || 0
export default function App() {
  const { t } = useLang()
  const [projects, setProjects] = useState([{ id: 'p1', name: 'Sokhna — Sinoma' }, { id: 'p2', name: 'Sample 2' }])
  const [pid, setPid] = useState('p1')
  const [data, setData] = useState({ p1: SAMPLE, p2: {} })
  const [hist, setHist] = useState({ past: [], future: [] })
  const [page, setPage] = useState('structural')
  const [tab, setTab] = useState({ structural: 'rc', architectural: 'block', finishing: 'plasterIn', doors: 'doorsWin' })
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState('')

  const flash = (m) => { setToast(m); setTimeout(() => setToast(''), 1500) }
  const commit = (next) => { setHist((h) => ({ past: [...h.past, data], future: [] })); setData(next) }
  const tabs = WORKSPACES[page]
  const cur = tabs ? tab[page] : null
  const rows = (cur && data[pid]?.[cur]) || []
  const setRows = (r) => commit({ ...data, [pid]: { ...data[pid], [cur]: r } })

  const all = useMemo(() => Object.values(data[pid] || {}).flat(), [data, pid])
  const sum = useMemo(() => {
    const c = all.map((r) => ({ ...calc(r), ded: n(r.ded), done: r.done }))
    return { gross: c.reduce((a, b) => a + b.gross, 0), ded: c.reduce((a, b) => a + b.ded, 0), net: c.reduce((a, b) => a + b.net, 0),
      items: c.length, progress: c.length ? Math.round((c.filter((x) => x.done).length / c.length) * 100) : 0 }
  }, [all])

  const actions = {
    go: setPage,
    newProject: () => { const id = 'p' + Date.now(); setProjects([...projects, { id, name: `${t('project')} ${projects.length + 1}` }]); setData({ ...data, [id]: {} }); setPid(id) },
    open: () => flash(t('open')),
    save: () => { localStorage.setItem('pfm-boq', JSON.stringify({ projects, data })); flash(t('saved')) },
    undo: () => hist.past.length && (setHist({ past: hist.past.slice(0, -1), future: [data, ...hist.future] }), setData(hist.past.at(-1))),
    redo: () => hist.future.length && (setHist({ past: [...hist.past, data], future: hist.future.slice(1) }), setData(hist.future[0])),
    exportCsv: () => {
      const head = ['tab', 'code', 'desc', 'unit', 'count', 'l', 'w', 'h', 'gross', 'ded', 'net', 'waste', 'final', 'notes']
      const lines = Object.entries(data[pid] || {}).flatMap(([k, rs]) => rs.map((r) => { const c = calc(r); return [k, r.code, r.desc, r.unit, r.count, r.l, r.w, r.h, c.gross, r.ded, c.net, r.waste, c.final, r.notes] }))
      const csv = [head, ...lines].map((l) => l.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' })); a.download = 'PFM-BOQ.csv'; a.click()
    }
  }

  return (
    <MainLayout
      ribbon={<Ribbon a={actions} projects={projects} pid={pid} setPid={setPid} search={search} setSearch={setSearch} canUndo={!!hist.past.length} canRedo={!!hist.future.length} />}
      sidebar={<Sidebar page={page} go={setPage} />}>
      <SummaryCards s={sum} />
      {tabs ? (
        <>
          <div className="flex gap-1 flex-wrap noprint">
            {tabs.map((k) => (
              <button key={k} onClick={() => setTab({ ...tab, [page]: k })}
                className={`px-3 py-1 rounded-t border ${cur === k ? 'bg-white border-slate-300 border-b-white font-semibold text-navy' : 'border-transparent text-slate-600 hover:bg-white/60'}`}>{t(k)}</button>
            ))}
          </div>
          <SpreadsheetTable key={pid + cur} rows={rows} onChange={setRows} search={search} />
        </>
      ) : (
        <div className="bg-white border border-slate-200 rounded p-6 text-slate-500">{t(page)} — {t('soon')}</div>
      )}
      {toast && <div className="fixed bottom-4 start-1/2 bg-ok text-white rounded px-4 py-1.5 shadow">{toast}</div>}
    </MainLayout>
  )
}
