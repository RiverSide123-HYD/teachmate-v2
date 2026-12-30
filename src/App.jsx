import { useState, useEffect } from 'react'
import { flushSync } from 'react-dom'
import { CLASSES, TEACHERS, SECTIONS, PATTERNS, DEMO, LESSONS } from './data.js'

const KEY = 'teachmate-v2'
const EMPTY = { lessons: [], questions: [], papers: [], assignments: [], submissions: [] }
const load = () => { try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return EMPTY } }
const shuffle = a => [...a].sort(() => Math.random() - 0.5)
const Select = ({ label, value, options, onChange }) => (
  <label>{label}<select value={value} onChange={e => onChange(e.target.value)}>{options.map(o => <option key={o}>{o}</option>)}</select></label>
)

export default function App() {
  const [user, setUser] = useState(null)
  const [data, setData] = useState(load)
  const [error, setError] = useState('')
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); setError('') }
    catch { setError('This browser could not save. Download a backup.') }
  }, [data])
  if (!user) return <Landing onLogin={setUser} />
  const out = () => setUser(null)
  return user.student ? <Student cls={user.student} data={data} setData={setData} out={out} />
    : <Teacher teacher={user} data={data} setData={setData} out={out} error={error} />
}

function Landing({ onLogin }) {
  const [name, setName] = useState(TEACHERS[0].name)
  const [pass, setPass] = useState('')
  const [cls, setCls] = useState('Class 8')
  const [err, setErr] = useState('')
  const teacher = e => {
    e.preventDefault()
    pass === 'demo' ? onLogin(TEACHERS.find(t => t.name === name)) : setErr('Wrong password. The demo password is: demo')
  }
  return (
    <div className="landing">
      <div className="hero">
        <div className="brand"><span className="logo">T</span><b>Teachmate</b></div>
        <h1>Question papers in minutes. You stay in charge.</h1>
        <p>Choose a lesson, create a paper, change any question and print it with answers.</p>
      </div>
      <div className="logins">
        <form className="card" onSubmit={teacher}>
          <h2>Teacher login</h2>
          <Select label="Teacher" value={name} options={TEACHERS.map(t => t.name)} onChange={setName} />
          <label>Password<input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="demo" /></label>
          <button className="primary">Log in as teacher</button>
          <p className="msg">{err}</p>
        </form>
        <div className="card yellow">
          <h2>Student login</h2>
          <Select label="Your class" value={cls} options={CLASSES} onChange={setCls} />
          <button className="primary" onClick={() => onLogin({ student: cls })}>Log in as student</button>
        </div>
        <p className="small">Demo login with sample data. It is not real security, so do not enter real details.</p>
      </div>
    </div>
  )
}

function Shell({ who, out, nav, children }) {
  return (
    <div className="shell">
      <aside className="side">
        <div className="brand"><span className="logo">T</span><b>Teachmate</b></div>
        {nav}
        <div className="who"><b>{who}</b><span>Demo login</span><button onClick={out}>Log out</button></div>
      </aside>
      <main>{children}</main>
    </div>
  )
}

function Student({ cls, data, setData, out }) {
  const [studentName, setStudentName] = useState('')
  const [active, setActive] = useState(null)
  const [answers, setAnswers] = useState({})
  const [message, setMessage] = useState('')
  const assigned = (data.assignments || []).filter(a => a.cls === cls)
  const submit = () => {
    if (!studentName.trim()) return setMessage('Enter your name before submitting.')
    const record = { id: Date.now(), assignmentId: active.id, cls, studentName: studentName.trim(), answers, submittedAt: new Date().toISOString() }
    setData({ ...data, submissions: [record, ...(data.submissions || [])] })
    setMessage('Your answers have been submitted.')
    setActive(null); setAnswers({})
  }
  return (
    <Shell who={`${cls} student`} out={out}>
      <h1>{cls} assessments</h1>
      <div className="card"><label>Your name<input value={studentName} onChange={e => setStudentName(e.target.value)} placeholder="Enter your name" /></label></div>
      {message && <p className="toast">{message}</p>}
      {active ? <div className="card">
        <button onClick={() => setActive(null)}>Back to assessments</button>
        <h2>{active.subject}: {active.lesson}</h2>
        <p>{active.items.reduce((n, q) => n + q.marks, 0)} marks</p>
        {active.items.map((q, i) => <label key={`${q.id}-${i}`}>{i + 1}. {q.q} ({q.marks} marks)
          <textarea value={answers[i] || ''} onChange={e => setAnswers({ ...answers, [i]: e.target.value })} rows={2} />
        </label>)}
        <button className="primary" onClick={submit}>Submit assessment</button>
      </div> : <>
        {!assigned.length && <div className="card yellow"><p>No assessments have been assigned to {cls} yet.</p></div>}
        {assigned.map(a => <div className="card line" key={a.id}>
          <div><b>{a.subject}: {a.lesson}</b><p>{a.items.length} questions · {a.items.reduce((n, q) => n + q.marks, 0)} marks</p></div>
          <button className="primary" onClick={() => { setActive(a); setAnswers({}); setMessage('') }}>Open assessment</button>
        </div>)}
      </>}
    </Shell>
  )
}

function Teacher({ teacher, data, setData, out, error }) {
  const [view, setView] = useState('classes')
  const [cls, setCls] = useState(null)
  const [subject, setSubject] = useState(teacher.subjects[0])
  const [lesson, setLesson] = useState(LESSONS[teacher.subjects[0]][0].title)
  const [level, setLevel] = useState('Mixed')
  const [total, setTotal] = useState('25')
  const [paper, setPaper] = useState(null)
  const [seen, setSeen] = useState([])
  const [swapAt, setSwapAt] = useState(null)
  const [editAt, setEditAt] = useState(null)
  const [msg, setMsg] = useState('')
  const [key, setKey] = useState(false)

  const subjectLessons = LESSONS[subject] || []
  const mine = data.lessons.filter(l => l.cls === cls && l.subject === subject)
  const lessons = [...subjectLessons.map(l => l.title), ...mine.map(l => l.name)]
  const selectedLesson = subjectLessons.find(l => l.title === lesson) || mine.find(l => l.name === lesson)
  const notes = selectedLesson?.notes
  const tag = `${cls}|${subject}|${lesson}`
  const bank = [...(selectedLesson?.questions || []), ...data.questions.filter(q => q.tag === tag)]
  const reset = () => { setPaper(null); setSeen([]); setSwapAt(null); setEditAt(null); setMsg('') }
  const go = v => { setView(v); reset(); if (v === 'classes') setCls(null) }
  const chooseSubject = s => { setSubject(s); setLesson(LESSONS[s][0].title); reset() }

  const create = () => {
    const notesOut = []
    const items = Object.entries(PATTERNS[total]).flatMap(([marks, n]) => {
      const pool = shuffle(bank.filter(q => q.marks === +marks))
      // Preferred level first, then questions not used in earlier versions
      const score = q => (level !== 'Mixed' && q.level !== level ? 2 : 0) + (seen.includes(q.id) ? 1 : 0)
      const chosen = pool.sort((a, b) => score(a) - score(b)).slice(0, n)
      if (chosen.length < n) notesOut.push(`Add ${n - chosen.length} more ${marks}-mark question(s).`)
      else if (level !== 'Mixed' && chosen.some(q => q.level !== level)) notesOut.push(`Not enough ${level.toLowerCase()} ${marks}-mark questions, so others were included.`)
      return chosen.map(q => ({ ...q }))
    })
    if (!items.length) return setMsg('This lesson has no questions yet. Add some below.')
    setPaper({ id: Date.now(), cls, subject, lesson, level, version: (paper?.version || 0) + 1, items, approved: false })
    setSeen([...seen, ...items.map(q => q.id)]); setSwapAt(null); setEditAt(null); setMsg(notesOut.join(' '))
  }
  const change = (i, patch) => setPaper({ ...paper, approved: false, items: paper.items.map((q, j) => (j === i ? { ...q, ...patch } : q)) })
  const approve = () => {
    const done = { ...paper, approved: true }
    setPaper(done); setSwapAt(null); setEditAt(null)
    setData({ ...data, papers: [done, ...data.papers.filter(p => p.id !== done.id)] })
    setMsg('Approved and saved to My papers.')
  }
  const print = withKey => { flushSync(() => setKey(withKey)); window.print() }
  const assign = () => {
    if (!paper?.approved) return setMsg('Approve the assessment before assigning it.')
    const assignment = { ...paper, id: Date.now(), assignedAt: new Date().toISOString() }
    setData({ ...data, assignments: [assignment, ...(data.assignments || [])] })
    setMsg(`Assessment assigned to ${paper.cls}. Students can see it after logging in to that class.`)
  }
  const backup = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }))
    a.download = 'teachmate-backup.json'; a.click()
  }
  const restore = async e => {
    const file = e.target.files[0]; e.target.value = ''
    if (!file) return
    try {
      const d = JSON.parse(await file.text())
      const ok = q => typeof q.q === 'string' && typeof q.a === 'string' && SECTIONS[q.marks]
      if (!d.questions.every(ok) || !d.papers.every(p => p.items.every(ok)) || !Array.isArray(d.lessons)) throw new Error()
      if (confirm('Replace all saved data with this backup?')) { setData(d); reset() }
    } catch { setMsg('That file is not a Teachmate backup.') }
  }

  const mineList = data.papers.filter(p => teacher.subjects.includes(p.subject) && teacher.classes.includes(p.cls))
  const teacherSubmissions = (data.submissions || []).map(submission => ({
    ...submission, assignment: (data.assignments || []).find(a => a.id === submission.assignmentId)
  })).filter(item => item.assignment && teacher.subjects.includes(item.assignment.subject) && teacher.classes.includes(item.cls))
  const total_ = paper?.items.reduce((s, q) => s + q.marks, 0)
  const nav = <nav>
    <button className={view === 'classes' ? 'on' : ''} onClick={() => go('classes')}>My classes</button>
    <button className={view === 'papers' ? 'on' : ''} onClick={() => go('papers')}>My papers ({mineList.length})</button>
    <button className={view === 'submissions' ? 'on' : ''} onClick={() => go('submissions')}>Student submissions ({teacherSubmissions.length})</button>
    <button onClick={backup}>Download backup</button>
    <label className="file">Restore backup<input type="file" accept=".json" onChange={restore} /></label>
  </nav>

  return (
    <Shell who={teacher.name} out={out} nav={nav}>
      {(error || msg) && <p className="toast" role="status">{error || msg}</p>}

      {view === 'classes' && !cls && <>
        <h1>Welcome, {teacher.name}</h1><p>Choose a class to begin.</p>
        <div className="grid">{teacher.classes.map(c => <button className="tile" key={c} onClick={() => setCls(c)}><strong>{c.slice(6)}</strong><b>{c}</b><span>{teacher.subjects.join(', ')}</span></button>)}</div>
      </>}

      {view === 'classes' && cls && <>
        <div className="noprint">
          <button onClick={() => go('classes')}>Back to classes</button>
          <h1>{cls} {subject}</h1>
          <div className="card">
            <div className="row">
              <Select label="Subject" value={subject} options={teacher.subjects} onChange={chooseSubject} />
              <Select label="Lesson" value={lesson} options={lessons} onChange={v => { setLesson(v); reset() }} />
              <Select label="Difficulty" value={level} options={['Easy', 'Mixed', 'Hard']} onChange={setLevel} />
              <Select label="Marks" value={total} options={Object.keys(PATTERNS)} onChange={setTotal} />
            </div>
            <div className="lesson-picks">
              {lessons.map(title => <button key={title} className={lesson === title ? 'lesson-selected' : ''} onClick={() => { setLesson(title); reset() }}>{title}</button>)}
            </div>
            <p className="notes">{notes}</p>
            <button className="primary" onClick={create}>{paper ? 'Try another paper' : 'Create paper'}</button>
          </div>
          <AddLesson onAdd={(name, text) => {
            if (lessons.includes(name)) return setMsg('A lesson with this name already exists.')
            setData({ ...data, lessons: [...data.lessons, { id: Date.now(), cls, subject, name, notes: text }] })
            setLesson(name); reset()
          }} />
          <details className="card"><summary>Add my own question to this lesson</summary>
            <Question onSave={q => { setData({ ...data, questions: [...data.questions, { ...q, tag }] }); setMsg('Question added.') }} />
          </details>
        </div>
      </>}

      {view === 'papers' && <div className="noprint">
        <h1>My papers</h1>
        {!mineList.length && <p>No papers yet. Approve a paper and it will appear here.</p>}
        {mineList.map(p => <div className="card line" key={p.id}>
          <div><b>{p.cls} {p.subject}</b><p>{p.lesson}, version {p.version}, {p.level}</p></div>
          <div><button onClick={() => { setPaper(p); setMsg('') }}>Open</button>
            <button onClick={() => { if (confirm('Delete this paper?')) { setData({ ...data, papers: data.papers.filter(x => x.id !== p.id) }); setPaper(null) } }}>Delete</button></div>
        </div>)}
      </div>}

      {view === 'submissions' && <div className="noprint">
        <h1>Student submissions</h1>
        <p>Review answers submitted by students in your classes.</p>
        {!teacherSubmissions.length && <div className="card yellow"><p>No student submissions yet. Once students submit an assigned assessment, their work will appear here.</p></div>}
        {teacherSubmissions.map(submission => {
          const assignment = submission.assignment
          return <details className="card" key={submission.id}>
            <summary>
              <b>{submission.studentName}</b> — {submission.cls} · {assignment.subject}: {assignment.lesson}
              <p>Submitted: {new Date(submission.submittedAt).toLocaleString()} · {assignment.items.length} questions</p>
            </summary>
            <div className="submission-review">
              {assignment.items.map((question, index) => <div className="card" key={`${question.id}-${index}`}>
                <b>Q{index + 1}. {question.q} ({question.marks} marks)</b>
                <p><strong>Student's answer:</strong> {submission.answers?.[index]?.trim() || 'Not answered'}</p>
                <p><strong>Answer key:</strong> {question.a}</p>
              </div>)}
            </div>
          </details>
        })}
      </div>}

      {paper && <section className="sheet">
        <h2>{paper.cls} {paper.subject}: {total_} marks</h2>
        <p>{paper.lesson} (version {paper.version}, {paper.level})</p>
        <p>Name: ______________ Section: ____ Date: ________</p>
        {key && <h3>Answer key (teacher copy)</h3>}
        <ol>{paper.items.map((q, i) => <li key={`${q.id}-${i}`}>
          {paper.items[i - 1]?.marks !== q.marks && <div className="sec">{SECTIONS[q.marks]}</div>}
          {editAt === i ? <><textarea aria-label="Question" value={q.q} onChange={e => change(i, { q: e.target.value })} /><textarea aria-label="Answer" value={q.a} onChange={e => change(i, { a: e.target.value })} /></>
            : <div>{q.q} <b>[{q.marks}]</b></div>}
          <div className={key ? 'answer show' : 'answer'}>Answer: {q.a}</div>
          {view === 'classes' && !paper.approved && <div className="noprint">
            <button onClick={() => { setEditAt(editAt === i ? null : i); setSwapAt(null) }}>{editAt === i ? 'Done' : 'Edit'}</button>
            <button onClick={() => { setSwapAt(swapAt === i ? null : i); setEditAt(null) }}>Swap</button>
          </div>}
          {swapAt === i && <div className="swap noprint">
            <b>Pick a replacement</b>
            {bank.filter(x => x.marks === q.marks && !paper.items.some(y => y.id === x.id)).map(x => <button key={x.id} onClick={() => { change(i, x); setSwapAt(null) }}>{x.q} ({x.level})</button>)}
            <p>Or write your own:</p>
            <Question marks={q.marks} onSave={n => { setData({ ...data, questions: [...data.questions, { ...n, tag }] }); change(i, n); setSwapAt(null) }} />
          </div>}
        </li>)}</ol>
        <div className="noprint">
          {!paper.approved ? <button className="primary" onClick={approve}>Approve paper</button> : <>
            <button className="primary" onClick={() => print(false)}>Print student paper</button>
            <button className="primary" onClick={() => print(true)}>Print answer key</button>
            {view === 'classes' && <button onClick={() => setPaper({ ...paper, approved: false })}>Edit again</button>}
          </>}
          <button onClick={assign}>Assign to students</button>
        </div>
      </section>}
    </Shell>
  )
}

function Question({ marks, onSave }) {
  const [d, setD] = useState({ q: '', a: '', marks: marks || 1, level: 'Easy' })
  const set = k => v => setD({ ...d, [k]: v })
  return <div>
    <label>Question<textarea value={d.q} onChange={e => set('q')(e.target.value)} /></label>
    <label>Answer<textarea value={d.a} onChange={e => set('a')(e.target.value)} /></label>
    <div className="row">
      {!marks && <Select label="Marks" value={String(d.marks)} options={['1', '2', '5']} onChange={v => set('marks')(+v)} />}
      <Select label="Level" value={d.level} options={['Easy', 'Hard']} onChange={set('level')} />
    </div>
    <button disabled={!d.q.trim() || !d.a.trim()} onClick={() => { onSave({ ...d, id: `u${Date.now()}` }); setD({ ...d, q: '', a: '' }) }}>Save question</button>
  </div>
}

function AddLesson({ onAdd }) {
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  return <details className="card"><summary>Add a new lesson</summary>
    <label>Lesson name<input value={name} onChange={e => setName(e.target.value)} /></label>
    <label>Lesson notes<textarea value={text} onChange={e => setText(e.target.value)} /></label>
    <button disabled={!name.trim()} onClick={() => { onAdd(name.trim(), text.trim()); setName(''); setText('') }}>Save lesson</button>
  </details>
}
