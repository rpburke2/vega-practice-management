
import { useState, type Dispatch, type SetStateAction } from 'react'
import { initialTaskRecords } from '../../data/tasks'

type TaskRecord = (typeof initialTaskRecords)[number]

type TasksPageProps = {
  taskRecords: TaskRecord[]
  setTaskRecords: Dispatch<SetStateAction<TaskRecord[]>>
}

function TasksPage({ taskRecords, setTaskRecords }: TasksPageProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('Open')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All')

  const openCount = taskRecords.filter((task) => !task.completed).length
  const completedCount = taskRecords.filter((task) => task.completed).length

  const highPriorityCount = taskRecords.filter(
    (task) => !task.completed && task.priority === 'High',
  ).length

  const overdueCount = taskRecords.filter(
    (task) => !task.completed && task.due < '2026-12-02',
  ).length

  const filteredTasks = taskRecords.filter((task) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search) ||
      task.assignee.toLowerCase().includes(search) ||
      task.id.toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Open' && !task.completed) ||
      (statusFilter === 'Completed' && task.completed)

    const matchesPriority =
      priorityFilter === 'All' || task.priority === priorityFilter

    const matchesCategory =
      categoryFilter === 'All' || task.category === categoryFilter

    return matchesSearch && matchesStatus && matchesPriority && matchesCategory
  })

  const toggleTask = (taskId: string) => {
    setTaskRecords((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task,
      ),
    )
  }

  const formatDueDate = (date: string) => {
    if (date === '2026-12-02') return 'Today'
    if (date === '2026-12-03') return 'Tomorrow'

    return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="dashboard tasks-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">PRACTICE OPERATIONS</div>
          <h1>Tasks</h1>
          <p>Keep the little things moving and the whole practice in sync.</p>
        </div>
        <span className="tasks-demo-label">SAMPLE WORKSPACE</span>
      </section>

      <section className="tasks-summary" aria-label="Task overview">
        <article className="tasks-summary-card">
          <span className="tasks-summary-icon teal">☷</span>
          <div>
            <strong>{openCount}</strong>
            <span>Open tasks</span>
          </div>
        </article>

        <article className="tasks-summary-card">
          <span className="tasks-summary-icon amber">!</span>
          <div>
            <strong>{highPriorityCount}</strong>
            <span>High priority</span>
          </div>
        </article>

        <article className="tasks-summary-card">
          <span className="tasks-summary-icon blue">◷</span>
          <div>
            <strong>{overdueCount}</strong>
            <span>Past due</span>
          </div>
        </article>

        <article className="tasks-summary-card">
          <span className="tasks-summary-icon sage">✓</span>
          <div>
            <strong>{completedCount}</strong>
            <span>Completed</span>
          </div>
        </article>
      </section>

      <section className="panel tasks-workspace-panel">
        <div className="panel-heading tasks-workspace-heading">
          <div>
            <h2>Task workspace</h2>
            <p>{filteredTasks.length} tasks in this view</p>
          </div>
          <span className="tasks-open-indicator">
            <i /> {openCount} open
          </span>
        </div>

        <div className="tasks-controls">
          <div className="tasks-search">
            <input
              type="search"
              placeholder="Search tasks, assignees, or task ID..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Search tasks"
            />
          </div>

          <div className="tasks-filter">
            <label htmlFor="task-status-filter">Status</label>
            <select
              id="task-status-filter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="Open">Open tasks</option>
              <option value="Completed">Completed</option>
              <option value="All">All tasks</option>
            </select>
          </div>

          <div className="tasks-filter">
            <label htmlFor="task-priority-filter">Priority</label>
            <select
              id="task-priority-filter"
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
            >
              <option value="All">All priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="tasks-filter">
            <label htmlFor="task-category-filter">Category</label>
            <select
              id="task-category-filter"
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
            >
              <option value="All">All categories</option>
              <option value="Intake">Intake</option>
              <option value="Referrals">Referrals</option>
              <option value="Scheduling">Scheduling</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
        </div>

        <div className="tasks-list">
          {filteredTasks.map((task) => (
            <article
              className={`workspace-task ${task.completed ? 'completed' : ''}`}
              key={task.id}
            >
              <button
                className={`workspace-task-checkbox ${task.completed ? 'checked' : ''}`}
                type="button"
                onClick={() => toggleTask(task.id)}
                aria-label={
                  task.completed
                    ? `Reopen ${task.title}`
                    : `Complete ${task.title}`
                }
                title={task.completed ? 'Reopen task' : 'Mark complete'}
              >
                {task.completed ? '✓' : ''}
              </button>

              <div className="workspace-task-main">
                <div className="workspace-task-title-row">
                  <strong>{task.title}</strong>
                  <span
                    className={`workspace-task-priority ${task.priority.toLowerCase()}`}
                  >
                    {task.priority}
                  </span>
                </div>

                <p>{task.description}</p>

                <div className="workspace-task-meta">
                  <span className="workspace-task-category">{task.category}</span>
                  <span>Assigned to {task.assignee}</span>
                  <span>{task.id}</span>
                </div>
              </div>

              <div className="workspace-task-due">
                <span
                  className={
                    task.due < '2026-12-02' && !task.completed
                      ? 'overdue'
                      : ''
                  }
                >
                  {task.completed ? 'Completed' : formatDueDate(task.due)}
                </span>
                <small>{task.completed ? 'Marked complete' : 'Due date'}</small>
              </div>
            </article>
          ))}

          {filteredTasks.length === 0 && (
            <div className="tasks-empty-state">
              <span>✓</span>
              <strong>No tasks found</strong>
              <p>Try adjusting your search or filters.</p>
            </div>
          )}
        </div>

        <div className="tasks-table-footer">
          <span>
            Showing {filteredTasks.length} of {taskRecords.length} sample tasks
          </span>
          <span>Changes are temporary in this demo</span>
        </div>
      </section>

      <footer className="dashboard-footer">
        <span>
          VEGA <span className="footer-dot">·</span> Your practice, in sync.
        </span>
        <span>
          Demo workspace <span className="footer-dot">·</span> Sample data
        </span>
      </footer>
    </div>
  )
}

export default TasksPage
