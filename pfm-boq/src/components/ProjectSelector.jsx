import { useLang } from '../i18n/LangContext.jsx'
export default function ProjectSelector({ projects, pid, setPid }) {
  const { t } = useLang()
  return (
    <select value={pid} onChange={(e) => setPid(e.target.value)} title={t('project')}
      className="bg-navy-700 text-[12px] rounded px-2 py-1 outline-none max-w-[200px]">
      {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
    </select>
  )
}
