import { useEffect, useMemo, useState } from 'react'
import {
  CATEGORIES,
  TERMS,
  allCourses,
  termCredits,
  type Category,
  type Course,
} from './data/plan'

const STORAGE_KEY = 'cs-degree-plan:v1'

type Filter = 'all' | Category

function loadDone(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return new Set()
    return new Set(parsed.filter((id): id is string => typeof id === 'string'))
  } catch {
    return new Set()
  }
}

function App() {
  const [done, setDone] = useState<Set<string>>(loadDone)
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]))
  }, [done])

  const courses = useMemo(() => allCourses(), [])
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0)
  const doneCredits = courses
    .filter((course) => done.has(course.id))
    .reduce((sum, course) => sum + course.credits, 0)
  const doneCount = courses.filter((course) => done.has(course.id)).length
  const percent = totalCredits === 0 ? 0 : Math.round((doneCredits / totalCredits) * 100)

  function toggle(id: string) {
    setDone((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function reset() {
    setDone(new Set())
  }

  return (
    <div className="page">
      <header className="masthead">
        <p className="kicker">Computer Science</p>
        <div className="masthead-row">
          <h1>Degree plan</h1>
          <p className="lede">
            Four remaining terms. Mark a course when you finish it. Progress
            stays in this browser.
          </p>
        </div>
        <dl className="stats" aria-live="polite">
          <div>
            <dt>Credits done</dt>
            <dd>
              {doneCredits}
              <span> / {totalCredits}</span>
            </dd>
          </div>
          <div>
            <dt>Courses</dt>
            <dd>
              {doneCount}
              <span> / {courses.length}</span>
            </dd>
          </div>
          <div>
            <dt>Terms</dt>
            <dd>4</dd>
          </div>
        </dl>
        <div
          className="meter"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label="Credit completion"
        >
          <span style={{ width: `${percent}%` }} />
        </div>
      </header>

      <div className="toolbar">
        <div className="filters" role="tablist" aria-label="Course filters">
          <FilterButton
            active={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            All
          </FilterButton>
          {CATEGORIES.map((category) => (
            <FilterButton
              key={category.id}
              active={filter === category.id}
              onClick={() => setFilter(category.id)}
              tone={category.id}
            >
              {category.label}
            </FilterButton>
          ))}
        </div>
        <button type="button" className="reset" onClick={reset} disabled={done.size === 0}>
          Clear progress
        </button>
      </div>

      <main className="board">
        {TERMS.map((term) => {
          const visible = term.courses.filter(
            (course) => filter === 'all' || course.category === filter,
          )
          if (visible.length === 0) return null

          const earned = term.courses
            .filter((course) => done.has(course.id))
            .reduce((sum, course) => sum + course.credits, 0)
          const total = termCredits(term)

          return (
            <section className="term" key={term.id} aria-labelledby={`${term.id}-title`}>
              <header className="term-head">
                <p className="term-index">{String(term.number).padStart(2, '0')}</p>
                <h2 id={`${term.id}-title`}>{term.label}</h2>
                <p className="term-credits">
                  {earned} / {total} cr
                </p>
              </header>
              <ul>
                {visible.map((course) => (
                  <li key={course.id}>
                    <CourseCard
                      course={course}
                      complete={done.has(course.id)}
                      onToggle={() => toggle(course.id)}
                    />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </main>

      <footer className="colophon">
        <p>
          Placeholders for approved electives and minor courses are split into
          3-credit slots so you can check them off one at a time.
        </p>
      </footer>
    </div>
  )
}

function FilterButton({
  active,
  onClick,
  children,
  tone,
}: {
  active: boolean
  onClick: () => void
  children: string
  tone?: Category
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className={tone ? `chip chip-${tone}` : 'chip'}
      data-active={active}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

function CourseCard({
  course,
  complete,
  onToggle,
}: {
  course: Course
  complete: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      className={`course course-${course.category}`}
      data-done={complete}
      aria-pressed={complete}
      onClick={onToggle}
    >
      <span className="check" aria-hidden="true" />
      <span className="course-body">
        <span className="course-top">
          <span className="code">{course.code}</span>
          <span className="cr">{course.credits} cr</span>
        </span>
        <span className="title">{course.title}</span>
        {course.note ? <span className="note">{course.note}</span> : null}
      </span>
    </button>
  )
}

export default App
