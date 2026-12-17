export function PageHeader({title,subtitle,action}) { return <div className="page-header"><div><h1>{title}</h1><p>{subtitle}</p></div>{action}</div>; }
export function StatCard({label,value,icon:Icon,tone="blue",hint}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20}/></div><div><p>{label}</p><strong>{value}</strong>{hint&&<small>{hint}</small>}</div></div>; }
export function Notice({message,type="error"}) { return message?<div className={`notice ${type}`}>{message}</div>:null; }
export function Empty({text="No records found."}) { return <div className="empty"><span>◎</span><strong>{text}</strong><small>Try changing your search or add a new record.</small></div>; }
