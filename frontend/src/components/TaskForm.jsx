import { useEffect, useState } from "react";
import { Plus, Save, X } from "lucide-react";
const blank = { title: "", description: "", dueDate: "" };
export default function TaskForm({ editing, onSave, onCancel, busy }) {
  const [form, setForm] = useState(blank);
  useEffect(() => {
    setForm(editing ? { title: editing.title, description: editing.description || "", dueDate: new Date(editing.dueDate).toISOString().slice(0,10) } : blank);
  }, [editing]);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); const ok = await onSave(form); if (ok) setForm(blank); };
  return <form className="form-card" onSubmit={submit}>
    <div className="section-kicker">{editing ? "UPDATE DETAILS" : "MAKE IT HAPPEN"}</div><h2>{editing ? "Refine a task" : "Add a new task"}</h2>
    <label>Task name<input name="title" value={form.title} onChange={change} maxLength="100" placeholder="e.g. Finish project outline" required/></label>
    <label>Notes <span className="muted">(optional)</span><textarea name="description" value={form.description} onChange={change} maxLength="500" rows="4" placeholder="Add a little context…"/></label>
    <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change} required/></label>
    <div className="form-actions"><button className="primary-button" disabled={busy}>{editing ? <Save size={17}/> : <Plus size={17}/>} {busy ? "Saving…" : editing ? "Save changes" : "Create task"}</button>{editing && <button type="button" className="secondary-button" onClick={onCancel}><X size={16}/> Cancel</button>}</div>
  </form>;
}
