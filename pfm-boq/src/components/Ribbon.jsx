import { useLang } from '../i18n/LangContext.jsx'
import ProjectSelector from './ProjectSelector.jsx'
export default function Ribbon({ a, projects, pid, setPid, search, setSearch, canUndo, canRedo }) {
  const { t, toggle } = useLang()
  const B = ({ k, on, off }) => <button className="rbtn" onClick={on} disabled={off}>{t(k)}</button>
  const Sep = () => <span className="w-px h-5 bg-white/20 mx-1" />
  return (
    <header className="bg-navy text-white flex items-center gap-0.5 px-3 h-11 shrink-0 flex-wrap">
      <span className="font-bold tracking-wide me-3 text-[15px]">PFM-BOQ</span>
      <B k="newProject" on={a.newProject} /><B k="open" on={a.open} /><B k="save" on={a.save} />
      <Sep /><B k="undo" on={a.undo} off={!canUndo} /><B k="redo" on={a.redo} off={!canRedo} />
      <Sep /><B k="print" on={() => window.print()} /><B k="toExcel" on={a.exportCsv} /><B k="toPdf" on={() => window.print()} />
      <div className="flex-1" />
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t('search')}
        className="bg-navy-700 placeholder-white/50 rounded px-2 py-1 w-44 text-[12px] outline-none focus:bg-navy-800" />
      <ProjectSelector projects={projects} pid={pid} setPid={setPid} />
      <button className="rbtn border border-white/30" onClick={toggle}>{t('lang')}</button>
      <B k="settings" on={() => a.go('settings')} />
    </header>
  )
}
