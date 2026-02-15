"use client"

import {
  addTaskAction,
  toggleTaskAction,
  deleteTaskAction,
  updateTaskAction,
  reorderTaskAction,
} from "./actions"

export async function addTask(fd: FormData) {
  await addTaskAction(fd)
}

export async function toggleTaskClient(id: number) {
  const fd = new FormData()
  fd.append("id", String(id))
  await toggleTaskAction(fd)
}

export async function deleteTaskClient(id: number) {
  const fd = new FormData()
  fd.append("id", String(id))
  await deleteTaskAction(fd)
}

export async function updateTaskClient(fd: FormData) {
  await updateTaskAction(fd)
}

export async function reorderTask(id: number, position: number) {
  const fd = new FormData()
  fd.append("id", String(id))
  fd.append("position", String(position))
  await reorderTaskAction(fd)
}
