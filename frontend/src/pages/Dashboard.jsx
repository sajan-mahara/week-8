import { useEffect, useMemo, useState } from "react";
import { LogOut, Layers3, ListTodo, CircleCheck, Clock3, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import Notice from "../components/Notice";
export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState(null);
  const [filter, setFilter] = useState("all");
  const load = async () => { try { const r = await api.get("/tasks"); setTasks(r.data.tasks); } catch (e) { setNotice({ type:"error", message:e.response?.data?.message || "Could not load tasks." }); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const completed = tasks.filter(t => t.isCompleted).length;
  const visible = useMemo(() => tasks.filter(t => filter === "all" || (filter === "open" ? !t.isCompleted : t.isCompleted)), [tasks, filter]);
  const save = async form => {
    setBusy(true);
    try {
      if (editing) { const r = await api.put(`/tasks/${editing._id}`, form); setTasks(ts => ts.map(t => t._id === editing._id ? r.data.task : t)); setEditing(null); setNotice({type:"success",message:"Your changes have been saved."}); }
      else { const r = await api.post("/tasks", form); setTasks(ts => [r.data.task, ...ts]); setNotice({type:"success",message:"A new task has been added."}); }
      return true;
    } catch(e) { setNotice({type:"error",message:e.response?.data?.message || "Unable to save this task."}); return false; }
    finally { setBusy(false); }
  };
  const toggle = async task => { setBusy(true); try { const r = await api.patch(`/tasks/${task._id}`, {isCompleted:!task.isCompleted}); setTasks(ts=>ts.map(t=>t._id===task._id?r.data.task:t)); } catch(e) { setNotice({type:"error",message:e.response?.data?.message || "Could not update status."}); } finally { setBusy(false); } };
  const remove = async task => { if (!window.confirm(`Remove “${task.title}” from your list?`)) return; setBusy(true); try { await api.delete(`/tasks/${task._id}`); setTasks(ts=>ts.filter(t=>t._id!==task._id)); if(editing?._id===task._id)setEditing(null); setNotice({type:"success",message:"Task removed."}); } catch(e) { setNotice({type:"error",message:e.response?.data?.message || "Could not remove task."}); } finally { setBusy(false); } };
  const signOut = async () => { try { await logout(); } catch { setNotice({type:"error",message:"Sign out failed. Please try again."}); } };
  return <div className="dashboard"><header className="topbar"><div className="brand"><span className="brand-mark"><Layers3 size={20}/></span>taskflow</div><div className="top-actions"><span className="user-greeting">Hello, {user?.name?.split(" ")[0]}</span><button className="logout-button" onClick={signOut}><LogOut size={16}/> Sign out</button></div></header>
  <main className="dashboard-main"><div className="welcome-row"><div><span className="section-kicker">YOUR PERSONAL WORKSPACE</span><h1>Good day, {user?.name?.split(" ")[0]} <span>✦</span></h1><p className="muted">Small steps make meaningful progress. What’s on your list?</p></div><div className="date-chip">{new Date().toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"})}</div></div>
  <div className="stats-grid"><div className="stat-card"><span className="stat-icon navy"><ListTodo/></span><div><strong>{tasks.length}</strong><span>Total tasks</span></div></div><div className="stat-card"><span className="stat-icon teal"><CircleCheck/></span><div><strong>{completed}</strong><span>Completed</span></div></div><div className="stat-card"><span className="stat-icon amber"><Clock3/></span><div><strong>{tasks.length-completed}</strong><span>In progress</span></div></div><div className="stat-card progress-card"><div className="progress-heading"><span>Completion</span><strong>{tasks.length?Math.round(completed/tasks.length*100):0}%</strong></div><div className="progress-track"><span style={{width:`${tasks.length?completed/tasks.length*100:0}%`}}/></div><small>{completed} of {tasks.length} tasks finished</small></div></div>
  <Notice notice={notice} onClose={()=>setNotice(null)}/><div className="workspace-grid"><aside><TaskForm editing={editing} onSave={save} onCancel={()=>setEditing(null)} busy={busy}/><div className="tip-card"><Sparkles size={18}/><div><strong>One thing at a time</strong><p>Focus on the next small action. Momentum follows.</p></div></div></aside><section className="task-section"><div className="task-heading"><div><span className="section-kicker">YOUR PLAN</span><h2>My tasks <span className="count-pill">{tasks.length}</span></h2></div><div className="filters"><button className={filter==="all"?"active":""} onClick={()=>setFilter("all")}>All</button><button className={filter==="open"?"active":""} onClick={()=>setFilter("open")}>Open</button><button className={filter==="done"?"active":""} onClick={()=>setFilter("done")}>Done</button></div></div>
  {loading ? <div className="task-grid">{[1,2,3].map(n=><div className="skeleton" key={n}/>)}</div> : visible.length ? <div className="task-grid">{visible.map(task=><TaskCard key={task._id} task={task} busy={busy} onEdit={setEditing} onToggle={toggle} onDelete={remove}/>)}</div> : <div className="empty-state"><span className="empty-icon"><ListTodo size={26}/></span><h3>{tasks.length?"Nothing in this view":"Your list is ready for a first task"}</h3><p>{tasks.length?"Try another filter to see your tasks.":"Add one priority on the left and build from there."}</p></div>}</section></div></main><footer className="dashboard-footer">TASKFLOW · MAKE TODAY COUNT</footer></div>;
}
