
import { useState } from 'react'
import { initialTaskRecords } from '../../data/tasks'
import type { ReferralRecord } from '../../data/referrals'
import { initialPatientRecords } from '../../data/patients'

type TaskRecord = (typeof initialTaskRecords)[number]

type AssistantPageProps = {
  taskRecords: TaskRecord[]
  referralRecords: ReferralRecord[]
  onNavigate: (page: string) => void
}

function AssistantPage({
  taskRecords,
  referralRecords,
  onNavigate,
}: AssistantPageProps) {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(
    'I can help you understand what is happening across the practice. Ask about tasks, referrals, scheduling, or intake, and I’ll use the sample information currently in this workspace.',
  )
  const [activeTopic, setActiveTopic] = useState('Overview')

  const openTasks = taskRecords.filter((task) => !task.completed)
  const highPriorityTasks = openTasks.filter((task) => task.priority === 'High')
  const overdueTasks = openTasks.filter((task) => task.due < '2026-12-02')
  const intakeTasks = openTasks.filter((task) => task.category === 'Intake')

  const newReferrals = referralRecords.filter(
    (referral) => referral.status === 'New',
  )
  const reviewReferrals = referralRecords.filter(
    (referral) => referral.status === 'Under Review',
  )
  const readyReferrals = referralRecords.filter(
    (referral) => referral.status === 'Ready to Schedule',
  )
  const scheduledReferrals = referralRecords.filter(
    (referral) => referral.status === 'Scheduled',
  )

  const suggestions = [
    { label: 'What needs my attention today?' },
    { label: 'Show me our high-priority tasks.' },
    { label: 'Give me a referral pipeline update.' },
    { label: 'Summarize today’s schedule.' },
    { label: 'What intake work is still open?' },
  ]

  const formatTaskDue = (date: string) => {
    if (date === '2026-12-02') return 'due today'
    if (date === '2026-12-03') return 'due tomorrow'

    return `due ${new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })}`
  }

  const getResponse = (prompt: string) => {
    const normalized = prompt.toLowerCase()

    if (normalized.includes('referral')) {
      const newNames = newReferrals.map((item) => item.patient).join(', ')

      const nextStep = newReferrals.length
        ? `Start with ${newNames}, then review the ${reviewReferrals.length} referral${reviewReferrals.length === 1 ? '' : 's'} currently under review.`
        : 'There are no new referrals waiting for initial review right now.'

      const closedReferralCount = referralRecords.filter(
        (item) => item.status === 'Closed',
      ).length

      return `The sample pipeline contains ${referralRecords.length} referrals: ${newReferrals.length} new, ${reviewReferrals.length} under review, ${readyReferrals.length} ready to schedule, ${scheduledReferrals.length} scheduled, and ${closedReferralCount} closed. ${nextStep} There are also ${readyReferrals.length} referral${readyReferrals.length === 1 ? '' : 's'} marked ready to schedule. These are administrative workflow suggestions based on the demo records.`
    }

    if (
      normalized.includes('task') ||
      normalized.includes('overdue') ||
      normalized.includes('priority') ||
      normalized.includes('attention')
    ) {
      if (openTasks.length === 0) {
        return 'Nice work — there are no open tasks in the current sample task list. You can review completed work in the Tasks workspace or check the referral pipeline for other items that may need attention.'
      }

      const taskList = openTasks
        .slice()
        .sort((a, b) => {
          const priorityRank = { High: 0, Medium: 1, Low: 2 }

          return (
            priorityRank[a.priority as keyof typeof priorityRank] -
              priorityRank[b.priority as keyof typeof priorityRank] ||
            a.due.localeCompare(b.due)
          )
        })
        .slice(0, 3)
        .map(
          (task) =>
            `${task.title} (${task.priority.toLowerCase()} priority, ${formatTaskDue(task.due)}, assigned to ${task.assignee})`,
        )
        .join('; ')

      const overdueSummary = overdueTasks.length
        ? ` There ${overdueTasks.length === 1 ? 'is' : 'are'} ${overdueTasks.length} overdue open task${overdueTasks.length === 1 ? '' : 's'}.`
        : ' There are no overdue open tasks in the current sample data.'

      return `There ${openTasks.length === 1 ? 'is' : 'are'} ${openTasks.length} open task${openTasks.length === 1 ? '' : 's'}, including ${highPriorityTasks.length} high-priority item${highPriorityTasks.length === 1 ? '' : 's'}.${overdueSummary} The first items I’d review are: ${taskList}. You can mark tasks complete or reopen them in the Tasks workspace.`
    }

    if (
      normalized.includes('schedule') ||
      normalized.includes('appointment') ||
      normalized.includes('calendar')
    ) {
      return 'The sample schedule shows 18 appointments today, 4 open time slots, and 86% schedule utilization. The weekly calendar includes appointments from Monday, November 30 through Friday, December 4. A useful administrative check is to confirm upcoming appointment details and review the remaining open availability. Open the Schedule workspace to view the week.'
    }

    if (normalized.includes('intake') || normalized.includes('patient')) {
      const intakeSummary = intakeTasks.length
        ? intakeTasks
            .map(
              (task) =>
                `${task.title} (${task.priority.toLowerCase()} priority, assigned to ${task.assignee})`,
            )
            .join('; ')
        : 'There are no open intake tasks in the current sample task list.'

      const activePatients = initialPatientRecords.filter(
        (patient) => patient.status === 'Active',
      ).length

      return `The sample directory contains ${initialPatientRecords.length} patient records, including ${activePatients} marked active. Current open intake work: ${intakeSummary}. The next administrative step is to confirm that required intake paperwork is ready before the first visit. This demo contains no clinical records and does not provide diagnosis or treatment recommendations.`
    }

    const topTask = highPriorityTasks[0]
    const referralSummary = `${newReferrals.length} new referral${newReferrals.length === 1 ? '' : 's'} and ${reviewReferrals.length} awaiting review`

    const prioritySummary = topTask
      ? `I’d begin with “${topTask.title},” assigned to ${topTask.assignee}.`
      : 'The task list is clear of high-priority open items.'

    return `Here’s the current practice snapshot from the demo workspace: ${openTasks.length} open tasks, ${highPriorityTasks.length} high-priority tasks, ${referralSummary}, and 86% schedule utilization. ${prioritySummary} After that, review the newest referrals and confirm upcoming appointment details. Ask about tasks, referrals, scheduling, or intake for a closer look.`
  }

  const submitQuestion = (prompt = question) => {
    const trimmedPrompt = prompt.trim()

    if (!trimmedPrompt) return

    const normalized = trimmedPrompt.toLowerCase()

    setQuestion(trimmedPrompt)
    setAnswer(getResponse(trimmedPrompt))

    if (normalized.includes('referral')) setActiveTopic('Referrals')
    else if (
      normalized.includes('task') ||
      normalized.includes('priority') ||
      normalized.includes('overdue') ||
      normalized.includes('attention')
    ) {
      setActiveTopic('Tasks')
    } else if (
      normalized.includes('schedule') ||
      normalized.includes('appointment') ||
      normalized.includes('calendar')
    ) {
      setActiveTopic('Schedule')
    } else if (
      normalized.includes('intake') ||
      normalized.includes('patient')
    ) {
      setActiveTopic('Intake')
    } else {
      setActiveTopic('Overview')
    }
  }

  const priorityTaskList = highPriorityTasks.slice(0, 3)

  return (
    <div className="dashboard assistant-page">
      <section className="welcome-row assistant-welcome-row">
        <div>
          <div className="eyebrow">VEGA INTELLIGENCE</div>
          <h1>Assistant <span>✳</span></h1>
          <p>A clearer view of your practice, with helpful next steps.</p>
        </div>
        <span className="assistant-demo-label"><i /> DEMO ASSISTANT</span>
      </section>

      <section className="assistant-overview-grid" aria-label="Practice insights">
        <article className="assistant-insight-card">
          <span className="assistant-insight-icon amber">!</span>
          <div><strong>{highPriorityTasks.length}</strong><span>High-priority tasks</span></div>
          <small>Based on open tasks</small>
        </article>

        <article className="assistant-insight-card">
          <span className="assistant-insight-icon teal">↗</span>
          <div><strong>{newReferrals.length}</strong><span>New referrals</span></div>
          <small>Ready for initial review</small>
        </article>

        <article className="assistant-insight-card">
          <span className="assistant-insight-icon blue">◷</span>
          <div><strong>86%</strong><span>Schedule utilization</span></div>
          <small>Today's sample schedule</small>
        </article>

        <article className="assistant-insight-card">
          <span className="assistant-insight-icon sage">☷</span>
          <div><strong>{openTasks.length}</strong><span>Open tasks</span></div>
          <small>Across practice operations</small>
        </article>
      </section>

      <section className="assistant-workspace-grid">
        <article className="panel assistant-chat-panel">
          <div className="assistant-panel-heading">
            <div className="assistant-avatar-mark">✳</div>
            <div>
              <h2>Ask VEGA</h2>
              <p>Your practice operations assistant</p>
            </div>
            <span className="assistant-online"><i /> Ready</span>
          </div>

          <div className="assistant-response-area" aria-live="polite">
            <div className="assistant-message-mark">✳</div>
            <div className="assistant-message-content">
              <span className="assistant-message-label">
                VEGA ASSISTANT · {activeTopic.toUpperCase()}
              </span>
              <p>{answer}</p>
            </div>
          </div>

          <div className="assistant-suggestions">
            <span className="assistant-section-label">TRY ASKING</span>

            <div className="assistant-suggestion-list">
              {suggestions.map((suggestion) => (
                <button
                  type="button"
                  key={suggestion.label}
                  onClick={() => submitQuestion(suggestion.label)}
                >
                  {suggestion.label}<span>↗</span>
                </button>
              ))}
            </div>
          </div>

          <form
            className="assistant-question-form"
            onSubmit={(event) => {
              event.preventDefault()
              submitQuestion()
            }}
          >
            <input
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about tasks, referrals, scheduling, or intake..."
              aria-label="Ask VEGA a question"
            />

            <button type="submit" disabled={!question.trim()}>
              Ask VEGA <span>→</span>
            </button>
          </form>

          <div className="assistant-demo-disclaimer">
            Demo experience · Responses use fictional sample data. Task and
            referral updates carry across their workspaces during this session;
            nothing is saved to a database.
          </div>
        </article>

        <aside className="assistant-side-column">
          <article className="panel assistant-priorities-panel">
            <div className="panel-heading">
              <div>
                <h2>Worth a look</h2>
                <p>Items that may need attention.</p>
              </div>
            </div>

            {priorityTaskList.length > 0 ? (
              priorityTaskList.map((task) => (
                <div className="assistant-priority-item" key={task.id}>
                  <span className="assistant-priority-dot high" />
                  <div>
                    <strong>{task.title}</strong>
                    <span>
                      High priority · {formatTaskDue(task.due)} · {task.assignee}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="assistant-priority-item">
                <span className="assistant-priority-dot amber" />
                <div>
                  <strong>No high-priority tasks</strong>
                  <span>Your open task list is clear.</span>
                </div>
              </div>
            )}

            <div className="assistant-priority-item">
              <span className="assistant-priority-dot amber" />
              <div>
                <strong>{newReferrals.length} new referrals</strong>
                <span>Waiting for initial review</span>
              </div>
            </div>

            <button
              className="assistant-button"
              type="button"
              onClick={() => onNavigate('Tasks')}
            >
              Open task workspace <span>→</span>
            </button>
          </article>

          <article className="assistant-next-steps-card">
            <div className="assistant-next-steps-icon">✳</div>
            <span className="eyebrow">A GOOD PLACE TO START</span>

            <h2>
              {highPriorityTasks.length
                ? 'Clear the urgent items first.'
                : 'Keep the momentum going.'}
            </h2>

            <p>
              {highPriorityTasks.length
                ? 'Review the open high-priority tasks, then work through the newest referrals.'
                : 'Your high-priority task list is clear. Take a look at new referrals or upcoming appointments next.'}
            </p>

            <div className="assistant-next-steps-counts">
              <span><strong>{highPriorityTasks.length}</strong> priority tasks</span>
              <span><strong>{newReferrals.length}</strong> new referrals</span>
            </div>

            <button
              className="assistant-button"
              type="button"
              onClick={() => onNavigate('Referrals')}
            >
              View referrals <span>→</span>
            </button>
          </article>
        </aside>
      </section>

      <footer className="dashboard-footer">
        <span>VEGA <span className="footer-dot">·</span> Your practice, in sync.</span>
        <span>Demo workspace <span className="footer-dot">·</span> Sample data</span>
      </footer>
    </div>
  )
}

export default AssistantPage
