import { useState, useEffect } from 'react'
import { flushSync } from 'react-dom'
import { CLASSES, TEACHERS, SECTIONS, PATTERNS, DEMO } from './data.js'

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
  const [active, setActive] = useState(null)
  const [answers, setAnswers] = useState({})
  const [name, setName] = useState('')
  const assignments = (data.assignments || []).filter(a => a.cls === cls)
  const submit = () => {
    if (!name.trim()) return alert('Enter your name first.')
    const submission = { id: Date.now(), assignmentId: active.id, cls, studentName: name.trim(), answers, submittedAt: new Date().toISOString(), status: 'Submitted' }
    setData({ ...data, submissions: [...(data.submissions || []), submission] })
    setActive(null); setAnswers({}); alert('Your answers have been submitted.')
  }
  return (
    <Shell who={`${cls} student`} out={out}>
      <h1>{cls} student area</h1>
      {!active ? <>
        <div className="card yellow"><h2>Assigned tests</h2>
          {!assignments.length ? <p>No tests have been assigned to this class yet.</p> : assignments.map(a =>
            <div className="line" key={a.id}><div><b>{a.subject}: {a.lesson}</b><p>{a.items.length} questions · {a.totalMarks} marks</p></div>
              <button className="primary" onClick={() => { setActive(a); setAnswers({}) }}>Start test</button></div>
          )}
        </div>
      </> : <>
        <button onClick={() => setActive(null)}>Back</button>
        <div className="card"><h2>{active.subject}: {active.lesson}</h2>
          <label>Student name<input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" /></label>
          {active.items.map((q,i) => <label key={i}>{i+1}. {q.q} ({q.marks} marks)
            <textarea value={answers[i] || ''} onChange={e => setAnswers({ ...answers, [i]: e.target.value })} /></label>
          )}
          <button className="primary" onClick={submit}>Submit answers</button>
        </div>
      </>}
    </Shell>
  )
}
function Teacher({ teacher, data, setData, out, error }) {
  const [view, setView] = useState('classes')
  const [cls, setCls] = useState(null)
  const [subject, setSubject] = useState(teacher.subjects[0])
  const [lesson, setLesson] = useState(DEMO[teacher.subjects[0]].lesson)
  const [level, setLevel] = useState('Mixed')
  const [total, setTotal] = useState('25')
  const [paper, setPaper] = useState(null)
  const [seen, setSeen] = useState([])
  const [swapAt, setSwapAt] = useState(null)
  const [editAt, setEditAt] = useState(null)
  const [msg, setMsg] = useState('')
  const [key, setKey] = useState(false)

  const demo = DEMO[subject]
  const mine = data.lessons.filter(l => l.cls === cls && l.subject === subject)
  const lessons = [demo.lesson, ...mine.map(l => l.name)]
  const notes = lesson === demo.lesson ? demo.notes : mine.find(l => l.name === lesson)?.notes
  const tag = `${cls}|${subject}|${lesson}`
  const bank = [...(lesson === demo.lesson ? demo.questions : []), ...data.questions.filter(q => q.tag === tag)]
  const reset = () => { setPaper(null); setSeen([]); setSwapAt(null); setEditAt(null); setMsg('') }
  const go = v => { setView(v); reset(); if (v === 'classes') setCls(null) }
  const chooseSubject = s => { setSubject(s); setLesson(DEMO[s].lesson); reset() }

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
  const total_ = paper?.items.reduce((s, q) => s + q.marks, 0)
  const nav = <nav>
    <button className={view === 'classes' ? 'on' : ''} onClick={() => go('classes')}>My classes</button>
    <button className={view === 'papers' ? 'on' : ''} onClick={() => go('papers')}>My papers ({mineList.length})</button>
    <button className={view === 'results' ? 'on' : ''} onClick={() => go('results')}>Evaluation ({(data.submissions || []).length})</button>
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

      {view === 'results' && <div className="noprint">
        <h1>Student submissions</h1>
        {!(data.submissions || []).length && <p>No student submissions yet.</p>}
        {(data.submissions || []).map(sub => {
          const assigned = (data.assignments || []).find(a => a.id === sub.assignmentId)
          if (!assigned || !teacher.subjects.includes(assigned.subject) || !teacher.classes.includes(assigned.cls)) return null
          return <SubmissionReview key={sub.id} submission={sub} assignment={assigned} onSave={score => {
            setData({ ...data, submissions: data.submissions.map(x => x.id === sub.id ? { ...x, score, status: 'Evaluated' } : x) })
          }} />
        })}
      </div>}

      {view === 'papers' && <div className="noprint">
        <h1>My papers</h1>
        {!mineList.length && <p>No papers yet. Approve a paper and it will appear here.</p>}
        {mineList.map(p => <div className="card line" key={p.id}>
          <div><b>{p.cls} {p.subject}</b><p>{p.lesson}, version {p.version}, {p.level}</p></div>
          <div><button onClick={() => { setPaper(p); setMsg('') }}>Open</button>
            <button onClick={() => { if (confirm('Delete this paper?')) { setData({ ...data, papers: data.papers.filter(x => x.id !== p.id) }); setPaper(null) } }}>Delete</button></div>
        </div>)}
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
            <button className="primary" onClick={() => print(true)}>Print with answers</button>
            {view === 'classes' && <button onClick={() => setPaper({ ...paper, approved: false })}>Edit again</button>}
          </>}
          <button onClick={() => {
            if (!paper.approved) return setMsg('Approve the paper before assigning it.')
            const assignment = { ...paper, id: Date.now(), assignedAt: new Date().toISOString(), totalMarks: paper.items.reduce((sum,q) => sum + q.marks, 0) }
            setData({ ...data, assignments: [...(data.assignments || []), assignment] })
            setMsg(`Test assigned to ${paper.cls}. Students can see it in Student login.`)
          }}>Assign to {paper.cls}</button>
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


function SubmissionReview({ submission, assignment, onSave }) {
  const [score, setScore] = useState(submission.score ?? '')
  return <div className="card">
    <div className="line"><div><b>{submission.studentName} · {submission.cls}</b><p>{assignment.subject}: {assignment.lesson} · {submission.status}</p></div>
      <span>{assignment.totalMarks} marks</span></div>
    {assignment.items.map((q,i) => <div key={i} className="notes">
      <b>{i+1}. {q.q}</b><p>Student answer: {submission.answers[i] || 'Not answered'}</p>
      <p>Expected answer: {q.a}</p>
    </div>)}
    <label>Marks awarded (out of {assignment.totalMarks})
      <input type="number" min="0" max={assignment.totalMarks} value={score} onChange={e => setScore(e.target.value)} />
    </label>
    <button className="primary" disabled={score === '' || +score < 0 || +score > assignment.totalMarks} onClick={() => onSave(+score)}>Save evaluation</button>
  </div>
}
