"use client"

import { updateTaskClient } from "./clientActions"
import type { Task } from "../../lib/types"

export default function EditModal({
  task,
  onClose,
}: {
  task: Task
  onClose: () => void
}) {
  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.7)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>

      <form
        action={updateTaskClient}
        className="card"
        style={{ width: 420 }}
      >
        <input type="hidden" name="id" value={task.id} />

        <h3>Edit Task</h3>

        <input
          name="title"
          defaultValue={task.title}
          className="input space"
        />

        <select
          name="priority"
          defaultValue={task.priority ?? ""}
          className="input space"
        >
          <option value="">Priority</option>
          <option>low</option>
          <option>medium</option>
          <option>high</option>
        </select>

        <input
          type="date"
          name="due_date"
          defaultValue={task.due_date ?? ""}
          className="input space"
        />

        <label className="space">
          <input
            type="checkbox"
            name="is_important"
            defaultChecked={!!task.is_important}
          />
          Important
        </label>

        <div className="row space">
          <button className="button btn-blue">
            Save
          </button>

          <button
            type="button"
            onClick={onClose}
            className="button btn-gray"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  )
}
