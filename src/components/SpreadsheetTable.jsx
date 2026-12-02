import { useMemo, useState, useRef } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { COLS, calc, newRow } from '../data/model.js'
const fmt = (v) => (v === 0 ? '0' : v.toLocaleString('en-US', { maximumFractionDigits: 3 }))
export default function SpreadsheetTable({ rows, onChange, search }) {
  const { t, dir } = useLang()
  const rtl = dir === 'rtl'
  const [sel, setSel] = useState(new Set())
  const [sort, setSort] = useState(null)
  const [filter, setFilter] = useState('')
  const [widths, setWidths] = useState(COLS.map((c) => c.w))
  const [menu, setMenu] = useState(null)
  const tbl = useRef()
  const q = (filter + ' ' + search).trim().toLowerCase()
  const view = useMemo(() => {
    let v = rows.map((r) => ({ ...r, ...calc(r) }))
    if (q) v = v.filter((r) => [r.code, r.desc, r.notes].join(' ').toLowerCase().includes(q))
    if (sort) v = [...v].sort((a, b) => (isNaN(a[sort.k]) || a[sort.k] === '' ? String(a[sort.k]).localeCompare(String(b[sort.k])) : a[sort.k] - b[sort.k]) * sort.d)
    return v
  }, [rows, q, sort])
  const set = (id, k, val) => onChange(rows.map((r) => (r.id === id ? { ...r, [k]: val } : r)))
  const ids = [...sel]
  const idx = (id) => rows.findIndex((r) => r.id === id)
  const add = (at = rows.length) => { const c = [...rows]; c.splice(at, 0, newRow()); onChange(c) }
  const del = (list) => { onChange(rows.filter((r) => !list.includes(r.id))); setSel(new Set()) }
  const dup = (list) => { const c = []; rows.forEach((r) => { c.push(r); if (list.includes(r.id)) c.push({ ...r, id: newRow().id }) }); onChange(c) }
  const move = (id, d) => { const i = idx(id), j = i + d; if (j < 0 || j >= rows.length) return; const c = [...rows]; [c[i], c[j]] = [c[j], c[i]]; onChange(c) }
  const toggle = (id, multi) => setSel((s) => { const n = new Set(multi ? s : []); n.has(id) && s.has(id) ? n.delete(id) : n.add(id); return n })
  const focus = (r, c) => tbl.current.querySelector(`[data-r="${r}"][data-c="${c}"]`)?.focus()
  const keys = (e, r, c) => {
    const step = { ArrowDown: [1, 0], Enter: [1, 0], ArrowUp: [-1, 0] }[e.key]
    if (step) { e.preventDefault(); return focus(r + step[0], c) }
    if (e.target.dataset.num && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault(); focus(r, c + (e.key === 'ArrowLeft' ? (rtl ? 1 : -1) : rtl ? -1 : 1))
    }
  }
  const resize = (i, e) => {
    const x0 = e.clientX, w0 = widths[i]
    const mv = (ev) => setWidths((w) => w.map((v, j) => (j === i ? Math.max(40, w0 + (rtl ? -1 : 1) * (ev.clientX - x0)) : v)))
    const up = () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseup', up) }
    window.addEventListener('mousemove', mv); window.addEventListener('mouseup', up)
  }
  const Btn = ({ k, on, off }) => <button disabled={off} onClick={on} className="px-2 py-0.5 border border-slate-300 rounded bg-white hover:bg-sel disabled:opacity-40 text-[12px]">{t(k)}</button>
  return (
    <div className="flex flex-col flex-1 min-h-0 bg-white border border-slate-300 rounded" onClick={() => setMenu(null)}>
      <div className="flex items-center gap-1.5 p-1.5 border-b border-slate-200 bg-ws noprint flex-wrap">
        <Btn k="addRow" on={() => add()} /><Btn k="dupRows" on={() => dup(ids)} off={!ids.length} /><Btn k="delRows" on={() => del(ids)} off={!ids.length} />
        <Btn k="up" on={() => ids.length === 1 && move(ids[0], -1)} off={ids.length !== 1} /><Btn k="down" on={() => ids.length === 1 && move(ids[0], 1)} off={ids.length !== 1} />
        <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={t('filter')} className="border border-slate-300 rounded px-2 py-0.5 w-44 text-[12px]" />
        <span className="text-[11px] text-slate-500 ms-auto">{ids.length ? `${ids.length} ${t('selected')} · ` : ''}{t('legend')}</span>
      </div>
      <div className="flex-1 overflow-auto" ref={tbl}>
        <table className="border-collapse table-fixed" style={{ width: widths.reduce((a, b) => a + b, 0) + 32 }}>
          <colgroup><col style={{ width: 32 }} />{widths.map((w, i) => <col key={i} style={{ width: w }} />)}</colgroup>
          <thead className="sticky top-0 z-10">
            <tr className="bg-navy text-white">
              <th className="h-8 border border-navy-700">#</th>
              {COLS.map((c, i) => (
                <th key={c.k} onClick={() => setSort((s) => (s?.k === c.k ? { k: c.k, d: -s.d } : { k: c.k, d: 1 }))}
                  className="relative h-8 px-2 font-semibold text-start cursor-pointer select-none border border-navy-700 truncate">
                  {t(c.k === 'final' ? 'final' : c.k)}{sort?.k === c.k ? (sort.d > 0 ? ' ▲' : ' ▼') : ''}
                  <span onMouseDown={(e) => { e.stopPropagation(); resize(i, e) }} onClick={(e) => e.stopPropagation()}
                    className={`absolute top-0 bottom-0 w-1.5 cursor-col-resize hover:bg-white/40 ${rtl ? 'left-0' : 'right-0'}`} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {view.map((r, ri) => {
              const warn = r.ded > r.gross && r.gross > 0
              return (
                <tr key={r.id} onContextMenu={(e) => { e.preventDefault(); setSel(new Set([r.id])); setMenu({ x: e.clientX, y: e.clientY, id: r.id }) }}
                  className={sel.has(r.id) ? 'bg-sel' : ''}>
                  <td onClick={(e) => toggle(r.id, e.ctrlKey || e.shiftKey || e.metaKey)} className="h-7 text-center text-[11px] text-slate-500 bg-ws border border-slate-200 cursor-pointer select-none">{ri + 1}</td>
                  {COLS.map((c, ci) => (
                    <td key={c.k} className={`h-7 p-0 border border-slate-200 ${c.type === 'calc' ? 'bg-calc font-semibold tabular-nums text-end px-2' : ''} ${c.type === 'calc' && c.k === 'net' ? (warn ? 'text-warn' : 'text-ok') : ''}`}>
                      {c.type === 'calc' ? fmt(r[c.k])
                        : c.type === 'check' ? <input type="checkbox" className="mx-auto block accent-[#1f8a4c]" checked={r.done} onChange={(e) => set(r.id, 'done', e.target.checked)} />
                        : <input className={`cell ${c.type === 'num' ? 'tabular-nums text-end' : ''}`} data-r={ri} data-c={ci} data-num={c.type === 'num' ? 1 : undefined}
                            value={r[c.k]} inputMode={c.type === 'num' ? 'decimal' : 'text'} onKeyDown={(e) => keys(e, ri, ci)}
                            onFocus={(e) => e.target.select()} onChange={(e) => set(r.id, c.k, e.target.value)} />}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {menu && (
        <div className="fixed z-50 bg-white border border-slate-300 shadow-lg rounded py-1 min-w-[160px]" style={{ top: menu.y, left: menu.x }}>
          {[['insertAbove', () => add(idx(menu.id))], ['dup', () => dup([menu.id])], ['moveUp', () => move(menu.id, -1)], ['moveDown', () => move(menu.id, 1)], ['del', () => del([menu.id])]].map(([k, fn]) => (
            <button key={k} onClick={fn} className={`block w-full text-start px-3 py-1 hover:bg-sel ${k === 'del' ? 'text-warn' : ''}`}>{t(k)}</button>
          ))}
        </div>
      )}
    </div>
  )
}
