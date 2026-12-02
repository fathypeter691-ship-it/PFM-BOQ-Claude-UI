export default function MainLayout({ ribbon, sidebar, children }) {
  return (
    <div className="h-full flex flex-col">
      {ribbon}
      <div className="flex flex-1 min-h-0">{sidebar}<main className="flex-1 min-w-0 flex flex-col gap-2 p-2">{children}</main></div>
    </div>
  )
}
