"use client"

import { useState } from "react"
import { toggleTaskClient, deleteTaskClient } from "./clientActions"
import EditModal from "./EditModal"
import type { Task } from "../../lib/types"

export default function TaskList({ tasks }: { tasks: Task[] }) {
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  function badgeClass(cat?: string) {
    if (cat === "Work") return "badge badge-work"
    if (cat === "Study") return "badge badge-study"
    if (cat === "Personal") return "badge badge-personal"
    return "badge"
  }

  return (
    <div>
      {tasks.map(task => (
        <div key={task.id} className="task-row">

          <div>
            <div style={{ fontWeight:600 }}>
              {task.is_important && "⭐ "}
              {task.title}
            </div>

            <div style={{ marginTop:6, display:"flex", gap:8 }}>
              {task.category && (
                <span className={badgeClass(task.category)}>
                  {task.category}
                </span>
              )}

              {task.due_date && (
                <span className="badge">
                  📅 {task.due_date}
                </span>
              )}
            </div>
          </div>

          <div style={{ display:"flex", gap:8 }}>
            <button
              onClick={() => toggleTaskClient(task.id)}
              className="btn btn-soft"
            >
              ✓
            </button>

            <button
              onClick={() => setEditingTask(task)}
              className="btn btn-soft"
            >
              Edit
            </button>

            <button
              onClick={() => deleteTaskClient(task.id)}
              className="btn btn-soft"
            >
              ✕
            </button>
          </div>
        </div>
      ))}

      {editingTask && (
        <EditModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
        />
      )}
    </div>
  )
}
