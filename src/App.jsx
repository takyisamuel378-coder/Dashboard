import { useEffect, useMemo, useRef, useState } from 'react'
import { controls } from './controlData.js'
import SettingsView from './SettingsView.jsx'

const preferenceKey = 'clearpath.dashboard.preferences'
const defaultPreferences = {
  appearance: 'light',
  dateRange: '12 months',
  pageSize: 8,
  weeklySummary: true,
  highRiskUpdates: true,
  reviewReminders: false,
}

function readPreferences() {
  let stored
  try {
    stored = window.localStorage.getItem(preferenceKey)
  } catch {
    return { ...defaultPreferences }
  }
  if (!stored) return { ...defaultPreferences }

  let saved
  try {
    saved = JSON.parse(stored)
  } catch {
    return { ...defaultPreferences }
  }
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return { ...defaultPreferences }

  return {
    appearance: ['light', 'dark', 'system'].includes(saved.appearance) ? saved.appearance : defaultPreferences.appearance,
    dateRange: ['6 months', '12 months'].includes(saved.dateRange) ? saved.dateRange : defaultPreferences.dateRange,
    pageSize: [8, 12, 20].includes(saved.pageSize) ? saved.pageSize : defaultPreferences.pageSize,
    weeklySummary: typeof saved.weeklySummary === 'boolean' ? saved.weeklySummary : defaultPreferences.weeklySummary,
    highRiskUpdates: typeof saved.highRiskUpdates === 'boolean' ? saved.highRiskUpdates : defaultPreferences.highRiskUpdates,
    reviewReminders: typeof saved.reviewReminders === 'boolean' ? saved.reviewReminders : defaultPreferences.reviewReminders,
  }
}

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

function Sidebar({ mobileOpen, onClose, activeView, onNavigate }) {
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
                      href={link.text === 'Settings' ? '#settings' : link.text === 'Overview' ? '#overview' : '#controls'}
                      onClick={(event) => {
                        onClose()
                        if (link.text === 'Overview' || link.text === 'Settings') {
                          event.preventDefault()
                          onNavigate(link.text === 'Settings' ? 'settings' : 'overview')
                        } else if (activeView === 'settings') {
                          event.preventDefault()
                          onNavigate('overview')
                        }
                      }}
                      aria-current={(link.text === 'Overview' && activeView === 'overview') || (link.text === 'Settings' && activeView === 'settings') ? 'page' : undefined}
                      className={`nav-link ${(link.text === 'Overview' && activeView === 'overview') || (link.text === 'Settings' && activeView === 'settings') ? 'nav-link-active' : ''}`}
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

const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

function formatDate(date) {
  return dateFormatter.format(new Date(`${date}T12:00:00`))
}

function SortableHeader({ label, column, sort, onSort }) {
  const active = sort.key === column
  const direction = active ? sort.direction : null
  const nextDirection = direction === 'asc' ? 'descending' : 'ascending'

  return (
    <th scope="col" aria-sort={active ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'}>
      <button
        type="button"
        className="sort-button"
        onClick={() => onSort(column)}
        aria-label={`${label}, ${active ? `currently ${direction === 'asc' ? 'ascending' : 'descending'}` : 'not sorted'}; activate to sort ${nextDirection}`}
      >
        <span>{label}</span>
        <span aria-hidden="true" className={`sort-indicator ${active ? 'sort-indicator-active' : ''}`}>
          {active ? (direction === 'asc' ? '↑' : '↓') : '↕'}
        </span>
      </button>
    </th>
  )
}

function exportCsv(rows) {
  const escapeCell = (value) => `"${String(value).replaceAll('"', '""')}"`
  const csv = [
    ['Control ID', 'Control Name', 'Category', 'Owner', 'Status', 'Risk Level', 'Last Checked'],
    ...rows.map(({ id, name, category, owner, status, risk, lastChecked }) => [id, name, category, owner, status, risk, lastChecked]),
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
  const [riskFilter, setRiskFilter] = useState('All risk levels')
  const [page, setPage] = useState(1)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [currentView, setCurrentView] = useState('overview')
  const [preferences, setPreferences] = useState(readPreferences)
  const [storageAvailable, setStorageAvailable] = useState(true)
  const [sort, setSort] = useState({ key: 'lastChecked', direction: 'desc' })
  const globalSearchRef = useRef(null)
  const tableSearchRef = useRef(null)
  const pageSize = preferences.pageSize

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        const searchField = globalSearchRef.current?.offsetParent ? globalSearchRef.current : tableSearchRef.current
        searchField?.focus()
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(preferenceKey, JSON.stringify(preferences))
      setStorageAvailable(true)
    } catch {
      setStorageAvailable(false)
    }
  }, [preferences])

  useEffect(() => {
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
    const applyTheme = () => {
      const theme = preferences.appearance === 'system'
        ? (systemTheme.matches ? 'dark' : 'light')
        : preferences.appearance
      document.documentElement.dataset.theme = theme
    }
    applyTheme()
    systemTheme.addEventListener('change', applyTheme)
    return () => systemTheme.removeEventListener('change', applyTheme)
  }, [preferences.appearance])

  const filteredControls = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const filtered = controls.filter((control) => {
      const matchesQuery = !normalizedQuery || [
        control.id,
        control.name,
        control.category,
        control.owner,
        control.status,
        control.risk,
        control.lastChecked,
        formatDate(control.lastChecked),
      ].some((value) => value.toLowerCase().includes(normalizedQuery))
      const matchesStatus = statusFilter === 'All statuses' || control.status === statusFilter
      const matchesRisk = riskFilter === 'All risk levels' || control.risk === riskFilter
      return matchesQuery && matchesStatus && matchesRisk
    })
    const multiplier = sort.direction === 'asc' ? 1 : -1
    filtered.sort((left, right) => left[sort.key].localeCompare(right[sort.key], undefined, { numeric: true, sensitivity: 'base' }) * multiplier)
    return filtered
  }, [query, statusFilter, riskFilter, sort])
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

  const updateRisk = (value) => {
    setRiskFilter(value)
    setPage(1)
  }

  const updateSort = (column) => {
    setSort((current) => ({
      key: column,
      direction: current.key === column && current.direction === 'asc' ? 'desc' : 'asc',
    }))
    setPage(1)
  }

  const updatePreference = (key, value) => {
    setPreferences((current) => ({ ...current, [key]: value }))
    if (key === 'pageSize') setPage(1)
  }

  return (
    <div className="min-h-screen bg-canvas app-root">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeView={currentView}
        onNavigate={(view) => {
          setCurrentView(view)
          window.scrollTo(0, 0)
        }}
      />
      <div className="dashboard-shell">
        <header className="topbar">
          <button className="mr-3 rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
            <Icon name="menu" />
          </button>
          {currentView === 'overview' && (
            <div className="relative hidden w-full max-w-[340px] sm:block">
              <label htmlFor="global-search" className="sr-only">Search controls</label>
              <Icon name="search" size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input ref={globalSearchRef} id="global-search" value={query} onChange={(event) => updateQuery(event.target.value)} className="search-input" placeholder="Search anything..." />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-slate-200 px-1.5 py-0.5 text-[9px] font-medium text-slate-400" aria-hidden="true">Ctrl K</kbd>
            </div>
          )}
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

        {currentView === 'settings' ? (
          <SettingsView preferences={preferences} onPreferenceChange={updatePreference} storageAvailable={storageAvailable} />
        ) : (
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
                  <p className="panel-subtitle">Your score over the last {preferences.dateRange.toLowerCase()}</p>
                </div>
                <label className="sr-only" htmlFor="trend-period">Trend period</label>
                <select id="trend-period" className="select-small" value={preferences.dateRange} onChange={(event) => updatePreference('dateRange', event.target.value)}>
                  <option>12 months</option>
                  <option>6 months</option>
                </select>
              </div>
              <div className="mt-4 overflow-hidden">
                <TrendChart period={preferences.dateRange} />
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
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <div className="relative min-w-0 sm:w-[190px]">
                  <label htmlFor="table-search" className="sr-only">Search controls table</label>
                  <Icon name="search" size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input ref={tableSearchRef} id="table-search" value={query} onChange={(event) => updateQuery(event.target.value)} className="table-search" placeholder="Search controls..." />
                </div>
                <label htmlFor="status-filter" className="sr-only">Filter by status</label>
                <select id="status-filter" className="select-filter" value={statusFilter} onChange={(event) => updateStatus(event.target.value)}>
                  <option>All statuses</option>
                  <option>Passed</option>
                  <option>At risk</option>
                  <option>In progress</option>
                  <option>Failed</option>
                  <option>Not started</option>
                </select>
                <label htmlFor="risk-filter" className="sr-only">Filter by risk level</label>
                <select id="risk-filter" className="select-filter" value={riskFilter} onChange={(event) => updateRisk(event.target.value)}>
                  <option>All risk levels</option>
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>
            <div className="table-scroll -mx-5 sm:mx-0" tabIndex={0} role="region" aria-label="Scrollable controls results">
              <table className="controls-table">
                <caption className="sr-only">Compliance controls with category, owner, status, risk level, and last checked date. Use the sortable column buttons to change order.</caption>
                <thead>
                  <tr>
                    <SortableHeader label="Control ID" column="id" sort={sort} onSort={updateSort} />
                    <SortableHeader label="Control Name" column="name" sort={sort} onSort={updateSort} />
                    <SortableHeader label="Category" column="category" sort={sort} onSort={updateSort} />
                    <SortableHeader label="Owner" column="owner" sort={sort} onSort={updateSort} />
                    <SortableHeader label="Status" column="status" sort={sort} onSort={updateSort} />
                    <SortableHeader label="Risk Level" column="risk" sort={sort} onSort={updateSort} />
                    <SortableHeader label="Last Checked" column="lastChecked" sort={sort} onSort={updateSort} />
                  </tr>
                </thead>
                <tbody>
                  {visibleControls.map((control) => (
                    <tr key={control.id}>
                      <td>
                        <code className="control-id">{control.id}</code>
                      </td>
                      <td><span className="control-name">{control.name}</span></td>
                      <td><span className="category-label">{control.category}</span></td>
                      <td>
                        <div className="owner-cell">
                          <span className="owner-avatar owner-default">{control.initials}</span>
                          <span className="owner-name">{control.owner}</span>
                        </div>
                      </td>
                      <td><span className={`status-pill status-${control.status.toLowerCase().replaceAll(' ', '-')}`}><span className="status-dot" />{control.status}</span></td>
                      <td><span className={`risk-pill risk-${control.risk.toLowerCase()}`}>{control.risk}</span></td>
                      <td><time className="last-checked" dateTime={control.lastChecked}>{formatDate(control.lastChecked)}</time></td>
                    </tr>
                  ))}
                  {visibleControls.length === 0 && (
                    <tr>
                      <td colSpan="7" className="py-12 text-center text-[12px] text-slate-500">No controls match your search and filters.</td>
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
        )}
      </div>
    </div>
  )
}

export default App
