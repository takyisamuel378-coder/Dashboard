import { useEffect, useMemo, useRef, useState } from 'react'

const controls = [
  { id: 'CTRL-1042', name: 'Privileged access review', area: 'Access control', framework: 'SOC 2', owner: 'Olivia Chen', initials: 'OC', date: 'Dec 18, 2026', status: 'Passed', color: 'violet' },
  { id: 'CTRL-1038', name: 'Encryption at rest', area: 'Data protection', framework: 'ISO 27001', owner: 'Marcus Reid', initials: 'MR', date: 'Dec 16, 2026', status: 'Passed', color: 'blue' },
  { id: 'CTRL-1031', name: 'Vendor security assessment', area: 'Third-party risk', framework: 'SOC 2', owner: 'Priya Shah', initials: 'PS', date: 'Dec 14, 2026', status: 'At risk', color: 'amber' },
  { id: 'CTRL-1026', name: 'Incident response plan', area: 'Incident response', framework: 'ISO 27001', owner: 'Ethan Brooks', initials: 'EB', date: 'Dec 12, 2026', status: 'In progress', color: 'green' },
  { id: 'CTRL-1019', name: 'Security awareness training', area: 'People & training', framework: 'SOC 2', owner: 'Nina Patel', initials: 'NP', date: 'Dec 10, 2026', status: 'Passed', color: 'pink' },
  { id: 'CTRL-1012', name: 'Backup restoration testing', area: 'Business continuity', framework: 'ISO 27001', owner: 'Daniel Kim', initials: 'DK', date: 'Dec 08, 2026', status: 'At risk', color: 'orange' },
  { id: 'CTRL-1008', name: 'Change management approval', area: 'Change management', framework: 'SOC 2', owner: 'Sofia Martinez', initials: 'SM', date: 'Dec 06, 2026', status: 'Passed', color: 'cyan' },
  { id: 'CTRL-1001', name: 'Endpoint protection coverage', area: 'Infrastructure', framework: 'ISO 27001', owner: 'Liam Foster', initials: 'LF', date: 'Dec 04, 2026', status: 'In progress', color: 'indigo' },
  { id: 'CTRL-0994', name: 'Data retention policy', area: 'Data protection', framework: 'SOC 2', owner: 'Ava Wilson', initials: 'AW', date: 'Dec 02, 2026', status: 'Passed', color: 'rose' },
  { id: 'CTRL-0988', name: 'Multi-factor authentication', area: 'Access control', framework: 'ISO 27001', owner: 'Noah Turner', initials: 'NT', date: 'Nov 30, 2026', status: 'Passed', color: 'teal' },
  { id: 'CTRL-0981', name: 'Disaster recovery tabletop', area: 'Business continuity', framework: 'SOC 2', owner: 'Mia Thompson', initials: 'MT', date: 'Nov 28, 2026', status: 'At risk', color: 'purple' },
  { id: 'CTRL-0975', name: 'Log monitoring and alerting', area: 'Infrastructure', framework: 'ISO 27001', owner: 'Lucas Gray', initials: 'LG', date: 'Nov 26, 2026', status: 'Passed', color: 'lime' },
]

const navGroups = [
  {
    label: 'WORKSPACE',
    links: [
      { icon: 'grid', text: 'Overview', active: true },
      { icon: 'shield', text: 'Controls', count: '138' },
      { icon: 'warning', text: 'Risk register', count: '8' },
      { icon: 'clipboard', text: 'Audits' },
    ],
  },
  {
    label: 'MANAGE',
    links: [
      { icon: 'folder', text: 'Documents' },
      { icon: 'users', text: 'Team' },
      { icon: 'settings', text: 'Settings' },
    ],
  },
]

function Icon({ name, size = 18, className = '' }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    warning: <><path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3l-8-14a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4m0 4h.01" /></>,
    clipboard: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5a3 3 0 0 1 6 0V6H9V4.5ZM9 11h6m-6 4h6" /></>,
    folder: <><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" /><path d="M3 10h18" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87m-1-12.13a4 4 0 0 1 0 7.75" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4L7.3 15a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 2Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    plus: <><path d="M12 5v14m-7-7h14" /></>,
    chevronDown: <path d="m7 10 5 5 5-5" />,
    chevronLeft: <path d="m15 18-6-6 6-6" />,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    arrowUp: <><path d="M7 17 17 7M7 7h10v10" /></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5m-5 5V3" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && <button className="fixed inset-0 z-30 bg-slate-950/40 md:hidden" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`} aria-label="Main navigation">
        <div className="flex h-[76px] items-center gap-3 px-6">
          <div className="brand-mark"><Icon name="shield" size={21} /></div>
          <span className="text-[17px] font-semibold tracking-[-0.03em] text-white">clearpath<span className="text-[#8295b4]">.</span></span>
          <button className="ml-auto rounded-lg p-2 text-slate-400 hover:bg-white/10 md:hidden" onClick={onClose} aria-label="Close navigation">
            <Icon name="close" />
          </button>
        </div>
        <div className="mx-4 mb-7 rounded-xl border border-white/[0.08] bg-white/[0.045] p-3">
          <div className="flex items-center gap-3">
            <div className="org-avatar">A</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-medium text-slate-100">Acme Corporation</p>
              <p className="mt-0.5 text-[10px] text-slate-400">Enterprise plan</p>
            </div>
            <Icon name="chevronDown" size={15} className="text-slate-400" />
          </div>
        </div>
        <nav className="space-y-7 px-3">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-[9px] font-bold tracking-[0.13em] text-[#7b8ba5]">{group.label}</p>
              <ul className="space-y-1">
                {group.links.map((link) => (
                  <li key={link.text}>
                    <a
                      href={link.text === 'Overview' ? '#overview' : '#controls'}
                      onClick={onClose}
                      aria-current={link.active ? 'page' : undefined}
                      className={`nav-link ${link.active ? 'nav-link-active' : ''}`}
                    >
                      <Icon name={link.icon} size={17} />
                      <span className="flex-1">{link.text}</span>
                      {link.count && <span className={`rounded-md px-1.5 py-0.5 text-[10px] ${link.text === 'Risk register' ? 'bg-[#573b34] text-[#ffbf9d]' : 'bg-white/10 text-slate-300'}`}>{link.count}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="mb-4 rounded-xl border border-white/[0.08] bg-white/[0.04] p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[10px] font-medium text-slate-300">SOC 2 readiness</span>
              <span className="text-[10px] font-semibold text-[#9eafff]">84%</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[84%] rounded-full bg-[#8b9cff]" />
            </div>
            <p className="mt-2 text-[9px] text-slate-400">12 of 14 requirements complete</p>
          </div>
          <a className="nav-link" href="#help"><span className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-slate-500 text-[11px]">?</span><span>Help center</span></a>
          <div className="mt-4 flex items-center gap-3 border-t border-white/[0.08] px-3 pt-4">
            <div className="profile-avatar">JD</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-medium text-slate-100">Jordan Davis</p>
              <p className="truncate text-[9px] text-slate-400">Security admin</p>
            </div>
            <Icon name="settings" size={15} className="text-slate-400" />
          </div>
        </div>
      </aside>
    </>
  )
}

function TrendChart({ period }) {
  const allMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const allValues = [72, 74, 73, 78, 76, 81, 79, 84, 82, 89, 87, 92]
  const months = period === '6 months' ? allMonths.slice(-6) : allMonths
  const values = period === '6 months' ? allValues.slice(-6) : allValues
  const xStart = 30
  const xEnd = 580
  const xStep = (xEnd - xStart) / (values.length - 1)
  const points = values.map((value, index) => {
    const x = xStart + index * xStep
    const y = 190 - (value - 60) * 3.8
    return `${x},${y}`
  }).join(' ')
  const area = `30,190 ${points} 580,190`

  return (
    <svg className="h-[210px] w-full overflow-visible" viewBox="0 0 610 220" role="img" aria-labelledby="trend-title trend-description">
      <title id="trend-title">Compliance score trend</title>
      <desc id="trend-description">Compliance score increased from 72 percent in January to 92 percent in December 2026.</desc>
      <defs>
        <linearGradient id="trend-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#526df3" stopOpacity=".16" />
          <stop offset="100%" stopColor="#526df3" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[38, 76, 114, 152, 190].map((y, index) => (
        <g key={y}>
          <line x1="30" x2="585" y1={y} y2={y} stroke="#edf0f5" strokeDasharray={index === 4 ? '0' : '3 5'} />
          <text x="0" y={y + 3} className="chart-label">{[100, 90, 80, 70, 60][index]}%</text>
        </g>
      ))}
      <polygon points={area} fill="url(#trend-fill)" />
      <polyline points={points} fill="none" stroke="#526df3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {values.map((value, index) => {
        const x = xStart + index * xStep
        const y = 190 - (value - 60) * 3.8
        return <circle key={index} cx={x} cy={y} r={index === values.length - 1 ? 5 : 3.2} fill="white" stroke="#526df3" strokeWidth={index === values.length - 1 ? 3 : 2} />
      })}
      {months.map((month, index) => (
        <text key={month} x={xStart + index * xStep} y="211" textAnchor="middle" className="chart-label">{month}</text>
      ))}
    </svg>
  )
}

function StatusChart() {
  const segments = [
    { label: 'Passed', count: 124, color: '#18a889' },
    { label: 'Needs attention', count: 9, color: '#f2a94a' },
    { label: 'In progress', count: 5, color: '#8997f5' },
  ]
  const total = segments.reduce((sum, item) => sum + item.count, 0)
  let offset = 0

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-9">
      <svg className="h-[154px] w-[154px] shrink-0" viewBox="0 0 120 120" role="img" aria-labelledby="status-title status-description">
        <title id="status-title">Control status distribution</title>
        <desc id="status-description">124 controls passed, 9 need attention, and 5 are in progress, out of 138 total.</desc>
        <circle cx="60" cy="60" r="47" fill="none" stroke="#edf0f5" strokeWidth="12" />
        {segments.map((segment) => {
          const length = (segment.count / total) * 295.3
          const circle = <circle key={segment.label} cx="60" cy="60" r="47" fill="none" stroke={segment.color} strokeWidth="12" strokeDasharray={`${length} ${295.3 - length}`} strokeDashoffset={-offset} transform="rotate(-90 60 60)" strokeLinecap="round" />
          offset += length
          return circle
        })}
        <text x="60" y="57" textAnchor="middle" className="donut-total">{total}</text>
        <text x="60" y="72" textAnchor="middle" className="donut-caption">controls</text>
      </svg>
      <ul className="w-full space-y-4 sm:w-auto">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: segment.color }} />
            <span className="flex-1 text-[11px] text-slate-500 sm:w-[102px]">{segment.label}</span>
            <span className="text-[11px] font-semibold text-ink">{segment.count}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function StatCard({ title, value, detail, icon, tone, trend }) {
  return (
    <article className="stat-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-[28px] font-semibold leading-none tracking-[-0.045em] text-ink">{value}</p>
        </div>
        <div className={`stat-icon ${tone}`}><Icon name={icon} size={18} /></div>
      </div>
      <div className="mt-4 flex items-center gap-1.5">
        {trend && <span className="flex items-center gap-0.5 text-[10px] font-semibold text-teal-700"><Icon name="arrowUp" size={12} />{trend}</span>}
        <span className="text-[10px] text-slate-400">{detail}</span>
      </div>
    </article>
  )
}

function exportCsv(rows) {
  const escapeCell = (value) => `"${String(value).replaceAll('"', '""')}"`
  const csv = [
    ['Control ID', 'Control', 'Area', 'Framework', 'Owner', 'Review date', 'Status'],
    ...rows.map(({ id, name, area, framework, owner, date, status }) => [id, name, area, framework, owner, date, status]),
  ].map((row) => row.map(escapeCell).join(',')).join('\r\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'clearpath-controls.csv'
  link.click()
  URL.revokeObjectURL(url)
}

function App() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [frameworkFilter, setFrameworkFilter] = useState('All frameworks')
  const [page, setPage] = useState(1)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [trendPeriod, setTrendPeriod] = useState('12 months')
  const globalSearchRef = useRef(null)
  const pageSize = 5

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        globalSearchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  const filteredControls = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return controls.filter((control) => {
      const matchesQuery = !normalizedQuery || [control.id, control.name, control.area, control.framework, control.owner].some((value) => value.toLowerCase().includes(normalizedQuery))
      const matchesStatus = statusFilter === 'All statuses' || control.status === statusFilter
      const matchesFramework = frameworkFilter === 'All frameworks' || control.framework === frameworkFilter
      return matchesQuery && matchesStatus && matchesFramework
    })
  }, [query, statusFilter, frameworkFilter])
  const pageCount = Math.max(1, Math.ceil(filteredControls.length / pageSize))
  const visibleControls = filteredControls.slice((page - 1) * pageSize, page * pageSize)
  const rangeStart = filteredControls.length ? (page - 1) * pageSize + 1 : 0
  const rangeEnd = Math.min(page * pageSize, filteredControls.length)

  const updateQuery = (value) => {
    setQuery(value)
    setPage(1)
  }

  const updateStatus = (value) => {
    setStatusFilter(value)
    setPage(1)
  }

  const updateFramework = (value) => {
    setFrameworkFilter(value)
    setPage(1)
  }

  return (
    <div className="min-h-screen bg-canvas">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="dashboard-shell">
        <header className="topbar">
          <button className="mr-3 rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
            <Icon name="menu" />
          </button>
          <div className="relative hidden w-full max-w-[340px] sm:block">
            <label htmlFor="global-search" className="sr-only">Search controls</label>
            <Icon name="search" size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input ref={globalSearchRef} id="global-search" value={query} onChange={(event) => updateQuery(event.target.value)} className="search-input" placeholder="Search anything..." />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-slate-200 px-1.5 py-0.5 text-[9px] font-medium text-slate-400" aria-hidden="true">Ctrl K</kbd>
          </div>
          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <div className="hidden items-center gap-1.5 rounded-full bg-[#f0f3f8] px-3 py-1.5 text-[10px] font-medium text-slate-500 lg:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              All systems operational
            </div>
            <button type="button" className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Notifications, 2 unread">
              <Icon name="bell" size={18} />
              <span className="absolute right-[5px] top-[5px] h-1.5 w-1.5 rounded-full border border-white bg-rose-500" />
            </button>
            <div className="hidden h-7 w-px bg-slate-200 sm:block" />
            <button type="button" className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-1.5 hover:bg-slate-50" aria-label="Account menu for Jordan Davis">
              <span className="profile-avatar profile-avatar-light">JD</span>
              <span className="hidden text-left sm:block">
                <span className="block text-[10px] font-semibold text-slate-700">Jordan Davis</span>
                <span className="block text-[9px] text-slate-400">Admin</span>
              </span>
              <Icon name="chevronDown" size={14} className="hidden text-slate-400 sm:block" />
            </button>
          </div>
        </header>

        <main id="main-content" className="main-content">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[10px] font-medium text-slate-400">
                <span>Workspace</span><span className="text-slate-300">/</span><span className="text-slate-500">Overview</span>
              </div>
              <h1 id="overview" className="text-[25px] font-semibold tracking-[-0.04em] text-ink sm:text-[28px]">Compliance overview</h1>
              <p className="mt-1.5 text-[12px] text-slate-500">Here’s how your organization is tracking this month.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="button-secondary" onClick={() => exportCsv(filteredControls)}><Icon name="download" size={15} /> <span>Export</span></button>
              <button type="button" className="button-primary"><Icon name="plus" size={16} /> <span>Add control</span></button>
            </div>
          </div>

          <section aria-label="Compliance metrics" className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Compliance score" value="92.4%" detail="vs. last month" trend="+2.8%" icon="shield" tone="blue" />
            <StatCard title="Open risks" value="08" detail="2 high priority" icon="warning" tone="amber" />
            <StatCard title="Controls passed" value="124" detail="of 138 total" trend="+6 this month" icon="check" tone="green" />
            <StatCard title="Audits due" value="04" detail="Next one in 12 days" icon="calendar" tone="purple" />
          </section>

          <section aria-label="Compliance analytics" className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-[1.65fr_1fr]">
            <article className="panel">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="panel-title">Compliance trend</h2>
                  <p className="panel-subtitle">Your score over the last 12 months</p>
                </div>
                <label className="sr-only" htmlFor="trend-period">Trend period</label>
                <select id="trend-period" className="select-small" value={trendPeriod} onChange={(event) => setTrendPeriod(event.target.value)}>
                  <option>12 months</option>
                  <option>6 months</option>
                </select>
              </div>
              <div className="mt-4 overflow-hidden">
                <TrendChart period={trendPeriod} />
              </div>
            </article>
            <article className="panel">
              <div className="mb-5">
                <h2 className="panel-title">Control status</h2>
                <p className="panel-subtitle">Current status across all frameworks</p>
              </div>
              <StatusChart />
              <div className="mt-5 flex items-center justify-center gap-1.5 border-t border-slate-100 pt-4 text-[10px] text-slate-400">
                <Icon name="clock" size={13} /> Last updated 8 minutes ago
              </div>
            </article>
          </section>

          <section id="controls" aria-labelledby="controls-heading" className="panel mb-8 scroll-mt-5">
            <div className="mb-4 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 id="controls-heading" className="panel-title">Controls</h2>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-semibold text-slate-500">{filteredControls.length}</span>
                </div>
                <p className="panel-subtitle mt-1">Monitor and manage your compliance controls.</p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative min-w-0 sm:w-[190px]">
                  <label htmlFor="table-search" className="sr-only">Search controls table</label>
                  <Icon name="search" size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="table-search" value={query} onChange={(event) => updateQuery(event.target.value)} className="table-search" placeholder="Search controls..." />
                </div>
                <label htmlFor="status-filter" className="sr-only">Filter by status</label>
                <select id="status-filter" className="select-filter" value={statusFilter} onChange={(event) => updateStatus(event.target.value)}>
                  <option>All statuses</option>
                  <option>Passed</option>
                  <option>At risk</option>
                  <option>In progress</option>
                </select>
                <label htmlFor="framework-filter" className="sr-only">Filter by framework</label>
                <select id="framework-filter" className="select-filter" value={frameworkFilter} onChange={(event) => updateFramework(event.target.value)}>
                  <option>All frameworks</option>
                  <option>SOC 2</option>
                  <option>ISO 27001</option>
                </select>
              </div>
            </div>
            <div className="scrollbar-hidden -mx-5 overflow-x-auto sm:mx-0">
              <table className="controls-table">
                <caption className="sr-only">Compliance controls with owners, review dates, and current status</caption>
                <thead>
                  <tr>
                    <th scope="col">CONTROL</th>
                    <th scope="col">FRAMEWORK</th>
                    <th scope="col">OWNER</th>
                    <th scope="col">NEXT REVIEW</th>
                    <th scope="col">STATUS</th>
                    <th scope="col"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {visibleControls.map((control) => (
                    <tr key={control.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <span className={`control-icon control-${control.color}`}><Icon name="shield" size={15} /></span>
                          <span>
                            <span className="block text-[11px] font-medium text-slate-700">{control.name}</span>
                            <span className="mt-0.5 block text-[9px] text-slate-400">{control.id} <span className="mx-1 text-slate-300">·</span> {control.area}</span>
                          </span>
                        </div>
                      </td>
                      <td><span className="framework-tag">{control.framework}</span></td>
                      <td>
                        <div className="flex items-center gap-2">
                          <span className={`owner-avatar owner-${control.color}`}>{control.initials}</span>
                          <span className="whitespace-nowrap text-[10px] text-slate-600">{control.owner}</span>
                        </div>
                      </td>
                      <td><span className="whitespace-nowrap text-[10px] text-slate-500">{control.date}</span></td>
                      <td><span className={`status-pill status-${control.status.toLowerCase().replace(' ', '-')}`}><span className="status-dot" />{control.status}</span></td>
                      <td><button type="button" className="rounded-md p-1.5 text-[16px] leading-none text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label={`More actions for ${control.name}`}>···</button></td>
                    </tr>
                  ))}
                  {visibleControls.length === 0 && (
                    <tr>
                      <td colSpan="6" className="py-12 text-center text-[12px] text-slate-500">No controls match your search and filters.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-3 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row">
              <p className="text-[10px] text-slate-400" aria-live="polite">
                Showing <span className="font-medium text-slate-600">{rangeStart}–{rangeEnd}</span> of <span className="font-medium text-slate-600">{filteredControls.length}</span> controls
              </p>
              <nav className="flex items-center gap-1" aria-label="Controls table pagination">
                <button type="button" className="pagination-button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} aria-label="Previous page">
                  <Icon name="chevronLeft" size={15} />
                </button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                  <button type="button" key={pageNumber} className={`pagination-button ${page === pageNumber ? 'pagination-current' : ''}`} onClick={() => setPage(pageNumber)} aria-label={`Page ${pageNumber}`} aria-current={page === pageNumber ? 'page' : undefined}>{pageNumber}</button>
                ))}
                <button type="button" className="pagination-button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount} aria-label="Next page">
                  <Icon name="chevronRight" size={15} />
                </button>
              </nav>
            </div>
          </section>
          <footer id="help" className="pb-5 text-center text-[9px] text-slate-400">© 2026 Clearpath · Compliance, made clear.</footer>
        </main>
      </div>
    </div>
  )
}

export default App
