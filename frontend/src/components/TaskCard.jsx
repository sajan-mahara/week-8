import { CalendarDays, Check, Pencil, Trash2 } from "lucide-react";
export default function TaskCard({ task, onEdit, onToggle, onDelete, busy }) {
  return <article className={`task-card ${task.isCompleted ? "is-done" : ""}`}>
    <div className="task-top"><button className={`check-circle ${task.isCompleted ? "checked" : ""}`} onClick={() => onToggle(task)} disabled={busy} aria-label="Toggle completion">{task.isCompleted && <Check size={15}/>}</button><span className={`status ${task.isCompleted ? "done" : "pending"}`}>{task.isCompleted ? "Finished" : "In progress"}</span></div>
    <h3>{task.title}</h3><p>{task.description || "No additional notes for this task."}</p>
    <div className="task-bottom"><span className="due"><CalendarDays size={15}/>{new Date(task.dueDate).toLocaleDateString()}</span><div className="actions"><button onClick={() => onEdit(task)} disabled={busy} aria-label="Edit"><Pencil size={16}/></button><button onClick={() => onDelete(task)} disabled={busy} aria-label="Delete"><Trash2 size={16}/></button></div></div>
  </article>;
}
