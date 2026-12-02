import { useLang } from '../i18n/LangContext.jsx'
const ITEMS = ['dashboard', 'projects', 'structural', 'architectural', 'finishing', 'doors', 'reports', 'backup', 'settings']
export default function Sidebar({ page, go }) {
  const { t } = useLang()
  return (
    <aside className="w-48 bg-navy text-white/80 shrink-0 py-2 overflow-y-auto">
      {ITEMS.map((k) => (
        <button key={k} onClick={() => go(k)}
          className={`w-full text-start px-4 py-2 border-s-4 ${page === k ? 'bg-sel text-navy font-semibold border-ok' : 'border-transparent hover:bg-white/10'}`}>
          {t(k)}
        </button>
      ))}
    </aside>
  )
}
