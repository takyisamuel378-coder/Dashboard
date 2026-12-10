function SettingsIcon({ name }) {
  const shapes = {
    appearance: <><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 0 0 18V3Z" /></>,
    preferences: <><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2" /><circle cx="15" cy="12" r="2" /><circle cx="11" cy="18" r="2" /></>,
    notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  }

  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {shapes[name]}
    </svg>
  )
}

function SettingsView({ preferences, onPreferenceChange, storageAvailable }) {
  const appearanceOptions = [
    { value: 'light', label: 'Light', description: 'A bright, clear workspace' },
    { value: 'dark', label: 'Dark', description: 'A softer low-light workspace' },
    { value: 'system', label: 'System', description: 'Follow this device’s appearance' },
  ]

  const notifications = [
    {
      key: 'weeklySummary',
      title: 'Weekly compliance summary',
      description: 'A local preference for a weekly portfolio overview.',
    },
    {
      key: 'highRiskUpdates',
      title: 'High-risk control updates',
      description: 'A local preference for controls marked high or critical.',
    },
    {
      key: 'reviewReminders',
      title: 'Upcoming review reminders',
      description: 'A local preference for approaching control review dates.',
    },
  ]

  return (
    <main id="main-content" className="main-content">
      <div className="mb-6">
        <div className="mb-2 flex items-center gap-2 text-[10px] font-medium text-slate-400">
          <span>Workspace</span><span className="text-slate-300">/</span><span className="text-slate-500">Settings</span>
        </div>
        <h1 id="settings-heading" className="text-[25px] font-semibold tracking-[-0.04em] text-ink sm:text-[28px]">Settings</h1>
        <p className="mt-1.5 text-[12px] text-slate-500">Tune your dashboard to fit the way you work.</p>
      </div>

      <div id="settings" className="settings-notice" role="status">
        <span className="settings-notice-mark" aria-hidden="true">i</span>
        <span>
          <strong>Personal preferences</strong>
          <span> are saved in this browser only. They don’t change account settings or send notifications.</span>
        </span>
      </div>

      <div className="settings-grid">
        <section className="settings-card" aria-labelledby="appearance-heading">
          <div className="settings-card-heading">
            <span className="settings-card-icon"><SettingsIcon name="appearance" /></span>
            <div>
              <h2 id="appearance-heading" className="settings-title">Appearance</h2>
              <p className="settings-description">Choose how Clearpath looks on this device.</p>
            </div>
          </div>
          <fieldset className="settings-fieldset">
            <legend className="settings-label">Color theme</legend>
            <div className="appearance-options">
              {appearanceOptions.map((option) => (
                <label key={option.value} className="appearance-option">
                  <input
                    className="appearance-radio"
                    type="radio"
                    name="appearance"
                    value={option.value}
                    checked={preferences.appearance === option.value}
                    onChange={() => onPreferenceChange('appearance', option.value)}
                  />
                  <span className="appearance-option-content">
                    <span className="appearance-option-title">{option.label}</span>
                    <span className="appearance-option-description">{option.description}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <section className="settings-card" aria-labelledby="workspace-preferences-heading">
          <div className="settings-card-heading">
            <span className="settings-card-icon settings-icon-blue"><SettingsIcon name="preferences" /></span>
            <div>
              <h2 id="workspace-preferences-heading" className="settings-title">Workspace preferences</h2>
              <p className="settings-description">Set the default view for charts and control reviews.</p>
            </div>
          </div>
          <div className="settings-fields">
            <div className="settings-field">
              <label className="settings-label" htmlFor="default-date-range">Default trend period</label>
              <p className="settings-help" id="default-date-range-help">The reporting window used by the compliance trend.</p>
              <select
                id="default-date-range"
                aria-describedby="default-date-range-help"
                className="settings-select"
                value={preferences.dateRange}
                onChange={(event) => onPreferenceChange('dateRange', event.target.value)}
              >
                <option>6 months</option>
                <option>12 months</option>
              </select>
            </div>
            <div className="settings-field">
              <label className="settings-label" htmlFor="table-page-size">Rows per table page</label>
              <p className="settings-help" id="table-page-size-help">Choose how many controls appear before pagination.</p>
              <select
                id="table-page-size"
                aria-describedby="table-page-size-help"
                className="settings-select"
                value={preferences.pageSize}
                onChange={(event) => onPreferenceChange('pageSize', Number(event.target.value))}
              >
                <option value={8}>8 rows</option>
                <option value={12}>12 rows</option>
                <option value={20}>20 rows</option>
              </select>
            </div>
          </div>
        </section>

        <section className="settings-card settings-card-wide" aria-labelledby="notifications-heading">
          <div className="settings-card-heading">
            <span className="settings-card-icon settings-icon-amber"><SettingsIcon name="notifications" /></span>
            <div>
              <h2 id="notifications-heading" className="settings-title">Notification preferences</h2>
              <p className="settings-description">Choose which updates you’d like to see in this demo.</p>
            </div>
          </div>
          <div className="notification-list">
            {notifications.map((notification) => (
              <label key={notification.key} className="notification-row">
                <span className="notification-copy">
                  <span className="notification-title">{notification.title}</span>
                  <span className="notification-description">{notification.description}</span>
                </span>
                <input
                  className="preference-switch"
                  type="checkbox"
                  role="switch"
                  checked={preferences[notification.key]}
                  onChange={(event) => onPreferenceChange(notification.key, event.target.checked)}
                  aria-label={notification.title}
                />
              </label>
            ))}
          </div>
        </section>
      </div>

      <p className="settings-save-status" aria-live="polite">
        {storageAvailable
          ? 'Preferences are saved on this device.'
          : 'Browser storage is unavailable. Changes will last for this tab only.'}
      </p>
      <footer id="help" className="pb-5 text-center text-[9px] text-slate-400">© 2026 Clearpath · Compliance, made clear.</footer>
    </main>
  )
}

export default SettingsView
