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

function Pulsekit() {
  return <img className="device" src="/pulsekit-overview.png" alt="" loading="lazy" width="1440" height="1179" style={{width:'min(94cqw, 108cqh)',height:'auto',maxHeight:'88cqh',objectFit:'contain',borderRadius:'8px',boxShadow:'0 1.5cqh 7cqh #0008'}} />
}
function PinFlow() {
  return <div className="browser device"><div className="browser-top"><i/><i/><i/><span>Pin Flow to Fix</span></div><div className="screen"><svg viewBox="0 0 420 217" width="100%" height="100%" aria-hidden="true"><rect fill="#e3e6e4" width="420" height="217"/><path d="M0 185L135 38L235 155L312 82L420 188" fill="#a7b6b2"/><rect x="20" y="17" width="380" height="183" fill="none" stroke="#818f8a" strokeDasharray="5 5"/><circle fill="#eb4b50" cx="226" cy="112" r="15"/><path d="M216 122L226 146L236 122" fill="#eb4b50"/><circle fill="white" cx="226" cy="112" r="5"/><rect x="240" y="22" width="162" height="36" rx="6" fill="white"/><text x="251" y="45" fontSize="12" fill="#273633">Issue 01 · Assigned</text><text x="24" y="206" fontSize="11" fill="#273633">Coordinate-based image annotation</text></svg></div></div>
}
function Namma() {
  return <div className="lead-board device"><div className="lead-nav"><b><i/>Namma Place</b><span>Contribution</span><span>UI & APIs</span></div><div className="lead-table"><strong>App improvements</strong><div className="query">Collaboration · Existing application</div>{[['UI','Layout','Improved'],['Design','Interface','Updated'],['API','Errors','Resolved']].map(([area,task,result])=><div className="lead-row" key={area}><span><i/>{area}</span><span>{task}</span><span>{result}</span></div>)}</div></div>
}

function FeaturePreview({name,sidebar,heading,sub,rows}: {name:string;sidebar:string[];heading:string;sub:string;rows:string[][]}) {
  return <div className="lead-board device"><div className="lead-nav"><b><i/>{name}</b>{sidebar.map(label=><span key={label}>{label}</span>)}</div><div className="lead-table"><strong>{heading}</strong><div className="query">{sub}</div>{rows.map(([area,task,result])=><div className="lead-row" key={area}><span><i/>{area}</span><span>{task}</span><span>{result}</span></div>)}</div></div>
}
function LastSeat() {
  return <FeaturePreview name="LastSeat" sidebar={['Simulation','Seat map','Queue history']} heading="Seat reservation" sub="10,000 simulated buyers · One seat" rows={ [['First buyer','Hold','Expired'],['Next buyer','Queue','Promoted'],['Seat D8','Booking','Confirmed']] }/>
}
function MetaLens() {
  return <FeaturePreview name="MetaLens" sidebar={['Inspect','Privacy','Clean image']} heading="Image metadata" sub="Synthetic sample · Local processing" rows={ [['EXIF','Camera','Review'],['GPS','Location','Remove'],['Image','Pixels','Verify']] }/>
}
function AutoQA() {
  return <FeaturePreview name="AutoQA" sidebar={['Test plans','Evidence','Reports']} heading="QA report" sub="Synthetic test run · Evidence summary" rows={ [['Browser','Smoke','Pass'],['Viewport','Mobile','Review'],['API','Contract','Pass']] }/>
}

export function Preview({ project }: { project: Project }) {
  const Device = { travel: Travel, finance: Finance, leads: Leads, pulsekit: Pulsekit, pinflow: PinFlow, namma: Namma, lastseat: LastSeat, metalens: MetaLens, autoqa: AutoQA }[project.id]
  return (
    <div className={`visual ${project.id}`} aria-hidden="true">
      {project.id === 'travel' && <img className="landscape" loading="lazy" alt="" src="/travel.webp" />}
      <div className="device-stage"><Device /></div>
      <span className="preview-label">{project.preview}</span>
    </div>
  )
}
