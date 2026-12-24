import type { Project } from '../content'

function Travel() {
  return (
    <div className="browser device">
      <div className="browser-top"><i /><i /><i /><span>My Pakistan Trips</span></div>
      <div className="screen"><img loading="lazy" width="1536" height="1024" alt="" src="/travel.webp" /></div>
    </div>
  )
}

function Finance() {
  return (
    <div className="phones device">
      <div className="phone secondary-phone">
        <b>My Finance</b>
        <span>Insights</span>
        <div className="pie"><div>Spending</div></div>
        {['Transport', 'Groceries', 'Other'].map(k => <div key={k} className="expense">{k}</div>)}
      </div>
      <div className="phone primary-phone">
        <b>My Finance</b><span>Wallet overview</span>
        <strong>Rs 24,850</strong>
        <svg viewBox="0 0 240 122" fill="none">
          <path d="M0 24H240M0 60H240M0 96H240" stroke="currentColor" strokeOpacity=".15" strokeDasharray="4 4" />
          <path className="spark-line" pathLength="1" d="M1 102L20 72 42 82 58 48 84 63 106 21 126 56 158 76 178 33 193 47 218 19 238 13" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
        </svg>
        <b>Activity</b>
        {['Transfer', 'Groceries', 'Transport'].map(k => <div key={k} className="expense">{k}</div>)}
      </div>
    </div>
  )
}

function Leads() {
  return (
    <div className="lead-board device">
      <div className="lead-nav"><b><i />AI Lead Finder</b><span>Workspace</span><span>Import</span><span>Saved leads</span></div>
      <div className="lead-table">
        <strong>Prospect research</strong>
        <div className="query">⌕ &nbsp; Search websites</div>
        <div className="lead-row"><span>Company</span><span>Source</span><span>Status</span></div>
        {['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo'].map((item, i) =>
          <div className="lead-row" key={item}>
            <span><i />{item}</span><span>{i % 2 ? 'CSV' : 'Website'}</span><span>{i % 2 ? 'New' : 'Reviewed'}</span>
          </div>
        )}
      </div>
      <div className="scan" />
    </div>
  )
}

export function Preview({ project }: { project: Project }) {
  const Device = { travel: Travel, finance: Finance, leads: Leads }[project.id]
  return (
    <div className={`visual ${project.id}`} aria-hidden="true">
      {project.id === 'travel' && <img className="landscape" loading="lazy" alt="" src="/travel.webp" />}
      <div className="device-stage"><Device /></div>
      <span className="preview-label">{project.preview}</span>
    </div>
  )
}
