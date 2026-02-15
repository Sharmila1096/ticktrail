export type Task = {
  id: number
  title: string
  is_completed: boolean
  is_important?: boolean
  priority?: string
  due_date?: string
  category?: string
  position?: number
  reminder_date?: string
}
