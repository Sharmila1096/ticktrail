"use client"
import { addTask } from "./clientActions"

export default function AddTaskForm() {
  return (
    <form action={addTask} style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
      <input
        name="title"
        placeholder="Enter task..."
        required
        className="input"
        style={{ flex:2 }}
      />

      <select name="category" className="input">
        <option value="">General</option>
        <option value="Work">Work</option>
        <option value="Study">Study</option>
        <option value="Personal">Personal</option>
      </select>

      <input type="date" name="due_date" className="input" />

      <button className="btn btn-primary">
        Add Task
      </button>
    </form>
  )
}
