/**
 * Simple mini-game engines — click/reflex/quiz/chance. Each component is
 * parameterized via extra props; `bind(Engine, props)` produces a
 * `ComponentType<GameProps>` the registry accepts.
 *
 * @module @huanlin/dsh-plugin-d399/client/games/mini/engines-simple
 */
import {
  type ComponentType,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { GameProps } from '../types.ts'
import css from './mini.module.css'
import {
  PALETTE,
  QUIZ_CODEBASE,
  RIDDLES_CLASSIC,
  TYPING_PANGRAMS,
  TYPING_PHRASES_LONG,
  TYPING_PHRASES_SHORT,
  TRIVIA_CODEBASE,
  TRIVIA_GEOGRAPHY,
  TRIVIA_HISTORY,
  TRIVIA_LITERATURE,
  TRIVIA_MOVIES,
  TRIVIA_SCIENCE,
  TRIVIA_SPORTS,
  WORDS_ANIMALS,
  WORDS_COUNTRIES,
  WORDS_FOOD,
  WORDS_MOVIES,
  WORDS_TECH,
  pick,
  randInt,
  range,
  shuffle,
} from './shared.ts'

/** Wrap an engine with bound props, producing a GameProps-only component. */
export function bind<P extends object>(
  Engine: ComponentType<GameProps & P>,
  props: P,
): ComponentType<GameProps> {
  function Bound(gameProps: GameProps) {
    return <Engine {...gameProps} {...props} />
  }
  Bound.displayName = `Bound(${Engine.displayName ?? Engine.name})`
  return Bound
}

/** Standard game header with title and close button. */
function Header({ title, onClose, children }: { title: string; onClose: () => void; children?: ReactNode }) {
  return (
    <div className={css.header}>
      <h2 className={css.title}>{title}</h2>
      {children}
      <button type="button" className={css.closeBtn} onClick={onClose} aria-label="close">✕</button>
    </div>
  )
}

/** Banner shown when game ends. */
function Banner({ kind, text }: { kind: 'win' | 'lose' | 'info'; text: string }) {
  return <div className={`${css.banner} ${css[kind]}`}>{text}</div>
}

// ─── Clicker ───────────────────────────────────────────────
export interface ClickerProps { target: number; label: string }
/** Click N times as fast as possible; measures elapsed time. */
export function Clicker({ target, label, onClose }: GameProps & ClickerProps) {
  const [count, setCount] = useState(0)
  const [elapsed, setElapsed] = useState<number | null>(null)
  const startRef = useRef<number | null>(null)
  const click = useCallback(() => {
    if (elapsed !== null) return
    if (startRef.current === null) startRef.current = Date.now()
    const next = count + 1
    if (next >= target) {
      setElapsed((Date.now() - (startRef.current ?? Date.now())) / 1000)
      setCount(target)
    } else {
      setCount(next)
    }
  }, [count, elapsed, target])
  const reset = useCallback(() => {
    setCount(0); setElapsed(null); startRef.current = null
  }, [])
  return (
    <div className={css.wrap}>
      <Header title={`连点 ${target} ${label}`} onClose={onClose} />
      {elapsed === null ? (
        <>
          <div className={css.huge}>{count} / {target}</div>
          <button type="button" className={css.btn} onClick={click}>点我！</button>
        </>
      ) : (
        <>
          <Banner kind="win" text={`完成！用时 ${elapsed.toFixed(2)}s`} />
          <button type="button" className={css.btn} onClick={reset}>再来</button>
        </>
      )}
    </div>
  )
}

// ─── Reaction ──────────────────────────────────────────────
export interface ReactionProps { rounds: number }
/** Wait for green, then click; measures reaction time over N rounds. */
export function Reaction({ rounds, onClose }: GameProps & ReactionProps) {
  const [state, setState] = useState<'idle' | 'waiting' | 'go' | 'tooEarly' | 'done'>('idle')
  const [times, setTimes] = useState<number[]>([])
  const goAtRef = useRef<number>(0)
  const timerRef = useRef<number | null>(null)

  const arm = useCallback(() => {
    setState('waiting')
    const delay = 1000 + Math.random() * 3000
    timerRef.current = window.setTimeout(() => {
      goAtRef.current = Date.now()
      setState('go')
    }, delay)
  }, [])

  useEffect(() => () => { if (timerRef.current !== null) window.clearTimeout(timerRef.current) }, [])

  const handleClick = useCallback(() => {
    if (state === 'idle' || state === 'tooEarly') {
      arm()
    } else if (state === 'waiting') {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      setState('tooEarly')
    } else if (state === 'go') {
      const rt = Date.now() - goAtRef.current
      const next = [...times, rt]
      setTimes(next)
      if (next.length >= rounds) {
        setState('done')
      } else {
        setState('idle')
      }
    }
  }, [state, times, rounds, arm])

  const reset = useCallback(() => {
    setTimes([]); setState('idle')
  }, [])

  const bg = state === 'go' ? '#2ecc71' : state === 'waiting' ? '#e74c3c' : '#2a2d36'
  const label = state === 'idle' ? `第 ${times.length + 1} / ${rounds} 轮 · 点击开始`
    : state === 'waiting' ? '等待绿色…'
    : state === 'go' ? '点！'
    : state === 'tooEarly' ? '太早了！点击重试'
    : '完成'
  const avg = times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0

  return (
    <div className={css.wrap}>
      <Header title="反应速度" onClose={onClose} />
      {state === 'done' ? (
        <>
          <Banner kind="win" text={`平均 ${avg}ms`} />
          <div className={css.hint}>各轮: {times.map(t => `${t}ms`).join(' · ')}</div>
          <button type="button" className={css.btn} onClick={reset}>再来</button>
        </>
      ) : (
        <>
          <button
            type="button"
            className={css.btn}
            style={{ background: bg, padding: '40px 20px', fontSize: '16px', width: '100%' }}
            onClick={handleClick}
          >
            {label}
          </button>
          <div className={css.hint}>看到绿色立即点击；红时点算违规</div>
        </>
      )}
    </div>
  )
}

// ─── Aim Trainer ───────────────────────────────────────────
export interface AimProps { targets: number }
/** Click N moving targets; measures total time. */
export function Aim({ targets, onClose }: GameProps & AimProps) {
  const [hit, setHit] = useState(0)
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const [elapsed, setElapsed] = useState<number | null>(null)
  const startRef = useRef<number | null>(null)
  const move = useCallback(() => {
    setPos({ x: 5 + Math.random() * 90, y: 5 + Math.random() * 90 })
  }, [])
  const click = useCallback(() => {
    if (elapsed !== null) return
    if (startRef.current === null) startRef.current = Date.now()
    const next = hit + 1
    if (next >= targets) {
      setElapsed((Date.now() - (startRef.current ?? Date.now())) / 1000)
      setHit(targets)
    } else {
      setHit(next)
      move()
    }
  }, [hit, targets, elapsed, move])
  const reset = useCallback(() => {
    setHit(0); setElapsed(null); startRef.current = null; move()
  }, [move])
  useEffect(() => { move() }, [move])
  return (
    <div className={css.wrap}>
      <Header title={`瞄准 ${targets} 目标`} onClose={onClose} />
      {elapsed === null ? (
        <>
          <div className={css.stats}><span>命中: <b>{hit}</b> / {targets}</span></div>
          <div className={css.canvasWrap}>
            <div className={css.canvas} style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={click}
                aria-label="target"
                style={{
                  position: 'absolute',
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: 'translate(-50%, -50%)',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: '#e74c3c',
                  border: '3px solid #fff',
                  cursor: 'crosshair',
                  padding: 0,
                }}
              />
            </div>
          </div>
        </>
      ) : (
        <>
          <Banner kind="win" text={`完成！用时 ${elapsed.toFixed(2)}s`} />
          <button type="button" className={css.btn} onClick={reset}>再来</button>
        </>
      )}
    </div>
  )
}

// ─── Whack-a-Mole ──────────────────────────────────────────
export interface WhackProps { durationSec: number }
/** Whack moles for N seconds; counts hits. */
export function WhackAMole({ durationSec, onClose }: GameProps & WhackProps) {
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(durationSec)
  const [moleAt, setMoleAt] = useState<number | null>(null)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const moleTimerRef = useRef<number | null>(null)
  const tickTimerRef = useRef<number | null>(null)

  const stop = useCallback(() => {
    if (moleTimerRef.current !== null) { window.clearTimeout(moleTimerRef.current); moleTimerRef.current = null }
    if (tickTimerRef.current !== null) { window.clearInterval(tickTimerRef.current); tickTimerRef.current = null }
  }, [])

  const startGame = useCallback(() => {
    setScore(0); setTimeLeft(durationSec); setRunning(true); setDone(false)
    const pop = (): void => {
      setMoleAt(Math.floor(Math.random() * 9))
      moleTimerRef.current = window.setTimeout(() => {
        setMoleAt(null)
        moleTimerRef.current = window.setTimeout(pop, 400 + Math.random() * 600)
      }, 600 + Math.random() * 500)
    }
    pop()
    tickTimerRef.current = window.setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          stop(); setRunning(false); setDone(true); setMoleAt(null)
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [durationSec, stop])

  useEffect(() => () => stop(), [stop])

  const whack = (i: number): void => {
    if (!running || moleAt !== i) return
    setScore(s => s + 1)
    setMoleAt(null)
  }

  return (
    <div className={css.wrap}>
      <Header title="打地鼠" onClose={onClose} />
      <div className={css.stats}>
        <span>得分: <b>{score}</b></span>
        <span>剩余: <b>{timeLeft}s</b></span>
      </div>
      <div className={css.grid} style={{ gridTemplateColumns: 'repeat(3, 1fr)', width: 'min(240px, 70vw)' }}>
        {range(9).map(i => (
          <button
            key={i}
            type="button"
            className={css.cell}
            onClick={() => whack(i)}
            disabled={!running}
          >
            {moleAt === i ? '🐹' : ''}
          </button>
        ))}
      </div>
      {done ? (
        <Banner kind="info" text={`时间到！得分 ${score}`} />
      ) : null}
      <button type="button" className={css.btn} onClick={startGame} disabled={running}>
        {done ? '再来' : '开始'}
      </button>
    </div>
  )
}

// ─── Bubble Wrap ───────────────────────────────────────────
export interface BubbleWrapProps { size: number }
/** Pop all bubbles; measures satisfaction (no time pressure). */
export function BubbleWrap({ size, onClose }: GameProps & BubbleWrapProps) {
  const total = size * size
  const [popped, setPopped] = useState<Set<number>>(() => new Set())
  const toggle = (i: number): void => {
    setPopped(prev => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }
  const reset = (): void => setPopped(new Set())
  const allPopped = popped.size === total
  return (
    <div className={css.wrap}>
      <Header title={`泡泡纸 ${size}×${size}`} onClose={onClose} />
      <div className={css.stats}>
        <span>已戳: <b>{popped.size}</b> / {total}</span>
      </div>
      <div className={css.grid} style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
        {range(total).map(i => (
          <button
            key={i}
            type="button"
            className={css.cell}
            style={popped.has(i) ? { background: '#1a1d24', color: '#444' } : undefined}
            onClick={() => toggle(i)}
          >
            {popped.has(i) ? '·' : '○'}
          </button>
        ))}
      </div>
      {allPopped && <Banner kind="win" text="全部戳完！治愈~" />}
      <button type="button" className={css.btn} onClick={reset}>重置</button>
    </div>
  )
}

// ─── Etch-a-Sketch ─────────────────────────────────────────
export interface EtchProps { size: number }
/** Drawing canvas with clear button. */
export function Etch({ size, onClose }: GameProps & EtchProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawingRef = useRef<boolean>(false)
  const cellSize = 320 / size

  const drawCell = (cx: number, cy: number): void => {
    const canvas = canvasRef.current
    if (canvas === null) return
    const ctx = canvas.getContext('2d')
    if (ctx === null) return
    const rect = canvas.getBoundingClientRect()
    const sx = canvas.width / rect.width
    const sy = canvas.height / rect.height
    const x = (cx - rect.left) * sx
    const y = (cy - rect.top) * sy
    ctx.fillStyle = '#4a9eff'
    ctx.fillRect(x - cellSize / 2, y - cellSize / 2, cellSize, cellSize)
  }

  const clear = (): void => {
    const canvas = canvasRef.current
    if (canvas === null) return
    const ctx = canvas.getContext('2d')
    if (ctx === null) return
    ctx.fillStyle = '#1a1d24'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  useEffect(() => { clear() }, [size])

  return (
    <div className={css.wrap}>
      <Header title={`画板 ${size}×${size}`} onClose={onClose} />
      <div className={css.canvasWrap}>
        <canvas
          ref={canvasRef}
          className={css.canvas}
          width={320}
          height={320}
          onPointerDown={(e) => { drawingRef.current = true; drawCell(e.clientX, e.clientY) }}
          onPointerMove={(e) => { if (drawingRef.current) drawCell(e.clientX, e.clientY) }}
          onPointerUp={() => { drawingRef.current = false }}
          onPointerLeave={() => { drawingRef.current = false }}
        />
      </div>
      <div className={css.row}>
        <button type="button" className={css.btn} onClick={clear}>清空</button>
      </div>
    </div>
  )
}

// ─── Pixel Art ─────────────────────────────────────────────
export interface PixelArtProps { size: number }
/** Pixel editor with palette. */
export function PixelArt({ size, onClose }: GameProps & PixelArtProps) {
  const [grid, setGrid] = useState<number[]>(() => new Array(size * size).fill(-1))
  const [color, setColor] = useState(0)
  const paint = (i: number): void => {
    setGrid(prev => {
      const next = [...prev]
      next[i] = color
      return next
    })
  }
  const reset = (): void => setGrid(new Array(size * size).fill(-1))
  return (
    <div className={css.wrap}>
      <Header title={`像素画 ${size}×${size}`} onClose={onClose} />
      <div className={css.row}>
        {PALETTE.slice(0, 6).map((c, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setColor(i)}
            style={{ background: c, width: '24px', height: '24px', borderRadius: '4px', border: color === i ? '2px solid #fff' : '2px solid transparent', cursor: 'pointer' }}
            aria-label={`color ${i}`}
          />
        ))}
        <button type="button" onClick={() => setColor(-1)} style={{ width: '24px', height: '24px', borderRadius: '4px', background: '#1a1d24', border: color === -1 ? '2px solid #fff' : '2px solid transparent', cursor: 'pointer' }} aria-label="eraser">E</button>
      </div>
      <div className={css.grid} style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
        {grid.map((c, i) => (
          <button
            key={i}
            type="button"
            className={css.cell}
            style={{ background: c === -1 ? '#1a1d24' : PALETTE[c] }}
            onClick={() => paint(i)}
          />
        ))}
      </div>
      <button type="button" className={css.btn} onClick={reset}>清空</button>
    </div>
  )
}

// ─── Number Guess ──────────────────────────────────────────
export interface NumberGuessProps { min: number; max: number }
/** Guess a number with higher/lower feedback. */
export function NumberGuess({ min, max, onClose }: GameProps & NumberGuessProps) {
  const [answer, setAnswer] = useState<number>(() => randInt(min, max))
  const [guesses, setGuesses] = useState<number>(0)
  const [input, setInput] = useState('')
  const [hint, setHint] = useState<string | null>(null)
  const [won, setWon] = useState(false)
  const submit = (): void => {
    const g = Number.parseInt(input, 10)
    if (!Number.isFinite(g)) { setHint('请输入数字'); return }
    if (g < min || g > max) { setHint(`范围 ${min}-${max}`); return }
    const n = guesses + 1
    setGuesses(n)
    if (g === answer) { setWon(true); setHint(null) }
    else if (g < answer) setHint(`${g} 太小`)
    else setHint(`${g} 太大`)
    setInput('')
  }
  const reset = (): void => {
    setAnswer(randInt(min, max)); setGuesses(0); setInput(''); setHint(null); setWon(false)
  }
  return (
    <div className={css.wrap}>
      <Header title={`猜数字 ${min}-${max}`} onClose={onClose} />
      {won ? (
        <>
          <Banner kind="win" text={`猜对！答案是 ${answer}（${guesses} 次）`} />
          <button type="button" className={css.btn} onClick={reset}>再来</button>
        </>
      ) : (
        <>
          <div className={css.stats}><span>已猜: <b>{guesses}</b></span></div>
          {hint !== null && <div className={css.result}>{hint}</div>}
          <div className={css.row}>
            <input
              className={css.input}
              type="number"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') submit() }}
              placeholder={`${min}-${max}`}
            />
            <button type="button" className={css.btn} onClick={submit}>猜</button>
          </div>
        </>
      )}
    </div>
  )
}

// ─── Math Quiz ─────────────────────────────────────────────
export type MathOp = '+' | '-' | '*' | '/'
export interface MathQuizProps { op: MathOp; maxOperand: number; questions: number }
/** Solve N math problems; counts correct. */
export function MathQuiz({ op, maxOperand, questions, onClose }: GameProps & MathQuizProps) {
  const makeProblem = useCallback((): { text: string; answer: number } => {
    if (op === '+') {
      const a = randInt(0, maxOperand); const b = randInt(0, maxOperand)
      return { text: `${a} + ${b}`, answer: a + b }
    }
    if (op === '-') {
      const a = randInt(0, maxOperand); const b = randInt(0, a)
      return { text: `${a} - ${b}`, answer: a - b }
    }
    if (op === '*') {
      const a = randInt(0, maxOperand); const b = randInt(0, maxOperand)
      return { text: `${a} × ${b}`, answer: a * b }
    }
    const b = randInt(1, maxOperand); const r = randInt(0, maxOperand); const a = b * r
    return { text: `${a} ÷ ${b}`, answer: r }
  }, [op, maxOperand])
  const [problem, setProblem] = useState(makeProblem)
  const [correct, setCorrect] = useState(0)
  const [done, setDone] = useState(0)
  const [input, setInput] = useState('')
  const [finished, setFinished] = useState(false)
  const submit = (): void => {
    const g = Number.parseInt(input, 10)
    if (!Number.isFinite(g)) return
    if (g === problem.answer) setCorrect(c => c + 1)
    const nextDone = done + 1
    setDone(nextDone)
    setInput('')
    if (nextDone >= questions) setFinished(true)
    else setProblem(makeProblem())
  }
  const reset = (): void => {
    setProblem(makeProblem()); setCorrect(0); setDone(0); setInput(''); setFinished(false)
  }
  const opLabel = op === '+' ? '加法' : op === '-' ? '减法' : op === '*' ? '乘法' : '除法'
  return (
    <div className={css.wrap}>
      <Header title={`${opLabel}测验`} onClose={onClose} />
      {finished ? (
        <>
          <Banner kind="info" text={`${questions} 题对 ${correct} 题`} />
          <button type="button" className={css.btn} onClick={reset}>再来</button>
        </>
      ) : (
        <>
          <div className={css.stats}><span>第 <b>{done + 1}</b>/{questions} 题</span><span>对 <b>{correct}</b></span></div>
          <div className={css.huge}>{problem.text} = ?</div>
          <div className={css.row}>
            <input
              className={css.input}
              type="number"
              value={input}
              autoFocus
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') submit() }}
            />
            <button type="button" className={css.btn} onClick={submit}>提交</button>
          </div>
        </>
      )}
    </div>
  )
}

// ─── Trivia ────────────────────────────────────────────────
export type TriviaCategory = 'history' | 'science' | 'geography' | 'sports' | 'movies' | 'literature' | 'codebase'
export interface TriviaProps { category: TriviaCategory; questions: number }
/** Multiple-choice trivia. */
export function Trivia({ category, questions, onClose }: GameProps & TriviaProps) {
  const pool = useMemo<ReadonlyArray<{ q: string; options: readonly string[]; answer: number }>>(() => {
    const src = category === 'history' ? TRIVIA_HISTORY
      : category === 'science' ? TRIVIA_SCIENCE
      : category === 'geography' ? TRIVIA_GEOGRAPHY
      : category === 'sports' ? TRIVIA_SPORTS
      : category === 'movies' ? TRIVIA_MOVIES
      : category === 'literature' ? TRIVIA_LITERATURE
      : TRIVIA_CODEBASE
    return shuffle(src).slice(0, Math.min(questions, src.length))
  }, [category, questions])
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)
  const q = pool[idx]
  const catLabel = category === 'history' ? '历史' : category === 'science' ? '科学'
    : category === 'geography' ? '地理' : category === 'sports' ? '体育'
    : category === 'movies' ? '电影' : category === 'literature' ? '文学'
    : '代码库'
  const choose = (i: number): void => {
    if (chosen !== null || q === undefined) return
    setChosen(i)
    if (i === q.answer) setScore(s => s + 1)
  }
  const next = (): void => {
    if (idx + 1 >= pool.length) { setFinished(true); return }
    setIdx(idx + 1); setChosen(null)
  }
  const reset = (): void => { setIdx(0); setScore(0); setChosen(null); setFinished(false) }
  if (q === undefined || finished) {
    return (
      <div className={css.wrap}>
        <Header title={`${catLabel}问答`} onClose={onClose} />
        <Banner kind="info" text={`完成 ${pool.length} 题，对 ${score} 题`} />
        <button type="button" className={css.btn} onClick={reset}>再来</button>
      </div>
    )
  }
  return (
    <div className={css.wrap}>
      <Header title={`${catLabel}问答`} onClose={onClose} />
      <div className={css.stats}><span>第 <b>{idx + 1}</b>/{pool.length}</span><span>对 <b>{score}</b></span></div>
      <div className={css.big}>{q.q}</div>
      <div className={css.col}>
        {q.options.map((opt, i) => (
          <button
            key={i}
            type="button"
            className={css.btn}
            style={
              chosen !== null && i === q.answer ? { background: '#2ecc71' }
              : chosen === i ? { background: '#e74c3c' }
              : { background: '#2a2d36' }
            }
            onClick={() => choose(i)}
            disabled={chosen !== null}
          >
            {opt}
          </button>
        ))}
      </div>
      {chosen !== null && (
        <button type="button" className={css.btn} onClick={next}>{idx + 1 >= pool.length ? '查看结果' : '下一题'}</button>
      )}
    </div>
  )
}

// ─── Hangman ───────────────────────────────────────────────
export interface HangmanProps { words: readonly string[]; lives: number }
/** Hangman: guess letters to reveal the word. */
export function Hangman({ words, lives, onClose }: GameProps & HangmanProps) {
  const [answer, setAnswer] = useState<string>(() => pick(words))
  const [guessed, setGuessed] = useState<Set<string>>(() => new Set())
  const [wrong, setWrong] = useState<number>(0)
  const display = [...answer].map(ch => ch === ' ' ? ' ' : (guessed.has(ch) || !/[A-Z]/.test(ch) ? ch : '_')).join(' ')
  const lost = wrong >= lives
  const won = !lost && [...answer].every(ch => !/[A-Z]/.test(ch) || guessed.has(ch))
  const guess = (letter: string): void => {
    if (lost || won || guessed.has(letter)) return
    const next = new Set(guessed); next.add(letter)
    setGuessed(next)
    if (!answer.includes(letter)) setWrong(w => w + 1)
  }
  const reset = (): void => { setAnswer(pick(words)); setGuessed(new Set()); setWrong(0) }
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  return (
    <div className={css.wrap}>
      <Header title="猜单词" onClose={onClose} />
      <div className={css.stats}><span>剩余: <b>{lives - wrong}</b></span></div>
      <div className={css.huge} style={{ fontFamily: 'ui-monospace, monospace', letterSpacing: '4px' }}>{display}</div>
      {(lost || won) && (
        <Banner kind={won ? 'win' : 'lose'} text={won ? '猜对了！' : `答案是 ${answer}`} />
      )}
      <div className={css.kbdRow} style={{ flexWrap: 'wrap' }}>
        {letters.map(l => (
          <button
            key={l}
            type="button"
            className={css.key}
            disabled={guessed.has(l) || lost || won}
            onClick={() => guess(l)}
            style={guessed.has(l) ? (answer.includes(l) ? { background: '#2ecc71', color: '#fff' } : { background: '#3a1a1a', color: '#e74c3c' }) : undefined}
          >
            {l}
          </button>
        ))}
      </div>
      {(lost || won) && <button type="button" className={css.btn} onClick={reset}>再来</button>}
    </div>
  )
}

// ─── Word Scramble ─────────────────────────────────────────
export interface WordScrambleProps { words: readonly string[] }
/** Unscramble a shuffled word. */
export function WordScramble({ words, onClose }: GameProps & WordScrambleProps) {
  const [answer, setAnswer] = useState<string>(() => pick(words))
  const [input, setInput] = useState('')
  const [solved, setSolved] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const scrambled = useMemo(() => {
    const arr = answer.split('')
    let s: string
    do {
      s = shuffle(arr).join('')
    } while (s === answer && arr.length > 1)
    return s
  }, [answer])
  const submit = (): void => {
    if (input.trim().toUpperCase() === answer) setSolved(true)
    setInput('')
  }
  const reset = (): void => { setAnswer(pick(words)); setInput(''); setSolved(false); setRevealed(false) }
  return (
    <div className={css.wrap}>
      <Header title="字母重组" onClose={onClose} />
      <div className={css.huge} style={{ fontFamily: 'ui-monospace, monospace', letterSpacing: '6px' }}>{scrambled}</div>
      {solved ? (
        <>
          <Banner kind="win" text={`对了！${answer}`} />
          <button type="button" className={css.btn} onClick={reset}>下一个</button>
        </>
      ) : revealed ? (
        <>
          <Banner kind="lose" text={`答案是 ${answer}`} />
          <button type="button" className={css.btn} onClick={reset}>下一个</button>
        </>
      ) : (
        <>
          <div className={css.row}>
            <input
              className={css.input}
              value={input}
              onChange={e => setInput(e.target.value.toUpperCase())}
              onKeyDown={e => { if (e.key === 'Enter') submit() }}
              placeholder="你的答案"
            />
            <button type="button" className={css.btn} onClick={submit}>提交</button>
          </div>
          <button type="button" className={css.btn + ' ' + css.secondary} onClick={() => setRevealed(true)}>放弃</button>
        </>
      )}
    </div>
  )
}

// ─── Typing ────────────────────────────────────────────────
export type TypingDifficulty = 'short' | 'long' | 'pangram'
export interface TypingProps { difficulty: TypingDifficulty; count: number }
/** Type the displayed text; measures WPM and accuracy. */
export function Typing({ difficulty, count, onClose }: GameProps & TypingProps) {
  const pool = useMemo(() => {
    const src = difficulty === 'short' ? TYPING_PHRASES_SHORT : difficulty === 'long' ? TYPING_PHRASES_LONG : TYPING_PANGRAMS
    return shuffle(src).slice(0, count)
  }, [difficulty, count])
  const [idx, setIdx] = useState(0)
  const [input, setInput] = useState('')
  const [startMs, setStartMs] = useState<number | null>(null)
  const [done, setDone] = useState<number[]>([])
  const target = pool[idx] ?? ''
  const finished = idx >= pool.length
  const onChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (startMs === null) setStartMs(Date.now())
    const v = e.target.value
    setInput(v)
    if (v === target) {
      const dur = (Date.now() - (startMs ?? Date.now())) / 1000
      const wpm = Math.round((target.length / 5) / (dur / 60))
      setDone(prev => [...prev, wpm])
      setIdx(idx + 1)
      setInput('')
      setStartMs(null)
    }
  }
  const reset = (): void => { setIdx(0); setInput(''); setStartMs(null); setDone([]) }
  if (finished) {
    const avg = done.length > 0 ? Math.round(done.reduce((a, b) => a + b, 0) / done.length) : 0
    return (
      <div className={css.wrap}>
        <Header title="打字测试" onClose={onClose} />
        <Banner kind="win" text={`完成！平均 ${avg} WPM`} />
        <div className={css.hint}>各段: {done.map(w => `${w}`).join(' · ')}</div>
        <button type="button" className={css.btn} onClick={reset}>再来</button>
      </div>
    )
  }
  return (
    <div className={css.wrap}>
      <Header title="打字测试" onClose={onClose} />
      <div className={css.stats}><span>第 <b>{idx + 1}</b>/{pool.length} 段</span></div>
      <div className={css.result} style={{ fontFamily: 'ui-monospace, monospace', fontSize: '14px' }}>{target}</div>
      <input
        className={css.input}
        style={{ width: '100%' }}
        value={input}
        onChange={onChange}
        autoFocus
      />
      <div className={css.hint}>输入上方文本（区分大小写）</div>
    </div>
  )
}

// ─── Stroop ────────────────────────────────────────────────
export interface StroopProps { rounds: number; mode: 'word' | 'color' }
/** Stroop test: name the word's text or its color. */
export function Stroop({ rounds, mode, onClose }: GameProps & StroopProps) {
  const COLORS: ReadonlyArray<{ name: string; color: string }> = [
    { name: '红', color: '#e74c3c' },
    { name: '绿', color: '#2ecc71' },
    { name: '蓝', color: '#3498db' },
    { name: '黄', color: '#f1c40f' },
    { name: '紫', color: '#9b59b6' },
    { name: '橙', color: '#e67e22' },
  ]
  const makeRound = useCallback((): { word: string; color: string; answer: string } => {
    const w = pick(COLORS)
    const c = pick(COLORS)
    return {
      word: w.name,
      color: c.color,
      answer: mode === 'word' ? w.name : c.name,
    }
  }, [mode])
  const [round, setRound] = useState(makeRound)
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const choose = (name: string): void => {
    if (finished) return
    if (name === round.answer) setScore(s => s + 1)
    if (idx + 1 >= rounds) { setFinished(true); return }
    setIdx(idx + 1)
    setRound(makeRound())
  }
  const reset = (): void => { setRound(makeRound()); setIdx(0); setScore(0); setFinished(false) }
  return (
    <div className={css.wrap}>
      <Header title={mode === 'word' ? '斯特鲁普：读字' : '斯特鲁普：说色'} onClose={onClose} />
      <div className={css.stats}><span>第 <b>{idx + 1}</b>/{rounds}</span><span>对 <b>{score}</b></span></div>
      {finished ? (
        <>
          <Banner kind="info" text={`${rounds} 轮对 ${score} 轮`} />
          <button type="button" className={css.btn} onClick={reset}>再来</button>
        </>
      ) : (
        <>
          <div className={css.huge} style={{ color: round.color }}>{round.word}</div>
          <div className={css.row}>
            {COLORS.map(c => (
              <button key={c.name} type="button" className={css.btn} style={{ background: c.color }} onClick={() => choose(c.name)}>
                {c.name}
              </button>
            ))}
          </div>
          <div className={css.hint}>{mode === 'word' ? '点击字面意思' : '点击字的显示颜色'}</div>
        </>
      )}
    </div>
  )
}

// ─── Riddle / Fill-blank ───────────────────────────────────
export interface RiddleProps { riddles: readonly { q: string; a: string }[]; title?: string }
/** Solve text riddles (or any question-answer fill-in-the-blank quiz). */
export function Riddle({ riddles, title = '脑筋急转弯', onClose }: GameProps & RiddleProps) {
  const [pool, setPool] = useState<readonly { q: string; a: string }[]>(() => shuffle(riddles))
  const [idx, setIdx] = useState(0)
  const [input, setInput] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [score, setScore] = useState(0)
  const r = pool[idx]
  const submit = (): void => {
    if (r === undefined) return
    const normalized = (s: string): string => s.trim().toLowerCase()
    if (normalized(input) === normalized(r.a)) { setScore(s => s + 1); setRevealed(true) }
    else setInput('')
  }
  const next = (): void => { setIdx(idx + 1); setInput(''); setRevealed(false) }
  const reset = (): void => { setPool(shuffle(riddles)); setIdx(0); setInput(''); setRevealed(false); setScore(0) }
  if (r === undefined) {
    return (
      <div className={css.wrap}>
        <Header title={title} onClose={onClose} />
        <Banner kind="info" text={`答对 ${score} 题`} />
        <button type="button" className={css.btn} onClick={reset}>再来</button>
      </div>
    )
  }
  return (
    <div className={css.wrap}>
      <Header title={title} onClose={onClose} />
      <div className={css.stats}><span>第 <b>{idx + 1}</b></span><span>对 <b>{score}</b></span></div>
      <div className={css.big}>{r.q}</div>
      {revealed ? (
        <>
          <Banner kind="win" text={`答案：${r.a}`} />
          <button type="button" className={css.btn} onClick={next}>下一题</button>
        </>
      ) : (
        <>
          <div className={css.row}>
            <input
              className={css.input}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') submit() }}
              placeholder="你的答案"
            />
            <button type="button" className={css.btn} onClick={submit}>提交</button>
          </div>
          <button type="button" className={`${css.btn} ${css.secondary}`} onClick={() => setRevealed(true)}>放弃</button>
        </>
      )}
    </div>
  )
}

// ─── Coin Flip ─────────────────────────────────────────────
export interface CoinProps { streakTarget: number }
/** Flip a coin; try to build a streak of N. */
export function Coin({ streakTarget, onClose }: GameProps & CoinProps) {
  const [streak, setStreak] = useState(0)
  const [best, setBest] = useState(0)
  const [last, setLast] = useState<'H' | 'T' | null>(null)
  const [guess, setGuess] = useState<'H' | 'T' | null>(null)
  const [won, setWon] = useState(false)
  const flip = (g: 'H' | 'T'): void => {
    if (won) return
    const result: 'H' | 'T' = Math.random() < 0.5 ? 'H' : 'T'
    setLast(result); setGuess(g)
    if (result === g) {
      const next = streak + 1
      setStreak(next)
      setBest(b => Math.max(b, next))
      if (next >= streakTarget) setWon(true)
    } else {
      setStreak(0)
    }
  }
  const reset = (): void => { setStreak(0); setLast(null); setGuess(null); setWon(false) }
  return (
    <div className={css.wrap}>
      <Header title={`硬币连胜 ${streakTarget}`} onClose={onClose} />
      <div className={css.stats}><span>当前: <b>{streak}</b></span><span>最佳: <b>{best}</b></span></div>
      <div className={css.huge}>{last === null ? '—' : last === 'H' ? '🪙 正' : '🪙 反'}</div>
      {won ? (
        <>
          <Banner kind="win" text={`达成 ${streakTarget} 连胜！`} />
          <button type="button" className={css.btn} onClick={reset}>再来</button>
        </>
      ) : (
        <>
          <div className={css.row}>
            <button type="button" className={css.btn} onClick={() => flip('H')} disabled={guess !== null && last !== null && last === 'H' ? false : false}>正</button>
            <button type="button" className={css.btn} onClick={() => flip('T')}>反</button>
          </div>
          <div className={css.hint}>猜对继续连胜，猜错归零</div>
        </>
      )}
    </div>
  )
}

// ─── Dice ──────────────────────────────────────────────────
export interface DiceProps { count: number; targetSum: number }
/** Roll N dice; reach target sum total. */
export function Dice({ count, targetSum, onClose }: GameProps & DiceProps) {
  const [rolls, setRolls] = useState<number[]>(() => Array.from({ length: count }, () => 1))
  const [total, setTotal] = useState(0)
  const [rollsCount, setRollsCount] = useState(0)
  const roll = (): void => {
    const next = Array.from({ length: count }, () => randInt(1, 6))
    setRolls(next)
    const sum = next.reduce((a, b) => a + b, 0)
    setTotal(t => t + sum)
    setRollsCount(r => r + 1)
  }
  const reset = (): void => { setRolls(Array.from({ length: count }, () => 1)); setTotal(0); setRollsCount(0) }
  const won = total >= targetSum
  return (
    <div className={css.wrap}>
      <Header title={`${count}骰子 ${targetSum}分`} onClose={onClose} />
      <div className={css.stats}><span>累计: <b>{total}</b> / {targetSum}</span><span>投掷: <b>{rollsCount}</b></span></div>
      <div className={css.row}>
        {rolls.map((v, i) => (
          <div key={i} style={{ width: '40px', height: '40px', background: '#2a2d36', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: 700 }}>
            {['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][v - 1]}
          </div>
        ))}
      </div>
      {won ? (
        <>
          <Banner kind="win" text={`达成 ${targetSum} 分！`} />
          <button type="button" className={css.btn} onClick={reset}>再来</button>
        </>
      ) : (
        <button type="button" className={css.btn} onClick={roll}>投掷</button>
      )}
    </div>
  )
}

// ─── Spinner ───────────────────────────────────────────────
export interface SpinnerProps { segments: number }
/** Spin a wheel; land on target segment for the win. */
export function Spinner({ segments, onClose }: GameProps & SpinnerProps) {
  const [angle, setAngle] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [landed, setLanded] = useState<number | null>(null)
  const [target] = useState<number>(() => randInt(0, segments - 1))
  const spin = (): void => {
    if (spinning) return
    setSpinning(true)
    const turns = 4 + Math.random() * 3
    const finalAngle = angle + turns * 360
    setAngle(finalAngle)
    window.setTimeout(() => {
      const norm = ((360 - (finalAngle % 360)) % 360 + 360) % 360
      const seg = Math.floor(norm / (360 / segments)) % segments
      setLanded(seg)
      setSpinning(false)
    }, 1100)
  }
  const reset = (): void => { setLanded(null); spin() }
  const won = landed === target
  return (
    <div className={css.wrap}>
      <Header title={`轮盘 ${segments} 格`} onClose={onClose} />
      <div className={css.stats}><span>目标: <b>{target + 1}</b></span></div>
      <div className={css.canvasWrap}>
        <div className={css.canvas} style={{ position: 'relative', background: 'transparent' }}>
          <div style={{
            position: 'absolute', inset: '0', borderRadius: '50%',
            background: `conic-gradient(${range(segments).map(i => i === target ? '#2ecc71 ' : '#4a9eff ').map((c, i) => `${c}${(i * 360) / segments}deg ${(i + 1) * 360 / segments}deg`).join(',')})`,
            transform: `rotate(${angle}deg)`,
            transition: 'transform 1.1s cubic-bezier(0.2, 0.7, 0.1, 1)',
          }} />
          <div style={{ position: 'absolute', top: '-6px', left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '8px solid transparent', borderRight: '8px solid transparent', borderTop: '14px solid #e74c3c' }} />
          <div style={{ position: 'absolute', inset: '40%', borderRadius: '50%', background: '#0f1117', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: 700 }}>
            {landed === null ? '?' : landed + 1}
          </div>
        </div>
      </div>
      {landed !== null && (
        <Banner kind={won ? 'win' : 'lose'} text={won ? `中了！${target + 1}` : `落在 ${landed + 1}，目标是 ${target + 1}`} />
      )}
      <button type="button" className={css.btn} onClick={landed === null ? spin : reset} disabled={spinning}>
        {spinning ? '旋转中…' : landed === null ? '旋转' : '再来'}
      </button>
    </div>
  )
}

// ─── Color Pick ────────────────────────────────────────────
export interface ColorPickProps { rounds: number }
/** Guess the named color from swatches. */
export function ColorPick({ rounds, onClose }: GameProps & ColorPickProps) {
  const [round, setRound] = useState(() => {
    const all = shuffle([...PALETTE]).slice(0, 4)
    return { options: all, answer: pick(all), idx: 0 }
  })
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [chosen, setChosen] = useState<string | null>(null)
  const choose = (c: string): void => {
    if (finished || chosen !== null) return
    setChosen(c)
    if (c === round.answer) setScore(s => s + 1)
    window.setTimeout(() => {
      if (idx + 1 >= rounds) { setFinished(true); return }
        const all = shuffle([...PALETTE]).slice(0, 4)
        setRound({ options: all, answer: pick(all), idx: idx + 1 })
        setIdx(idx + 1)
        setChosen(null)
    }, 600)
  }
  const reset = (): void => {
    const all = shuffle([...PALETTE]).slice(0, 4)
    setRound({ options: all, answer: pick(all), idx: 0 })
    setIdx(0); setScore(0); setFinished(false); setChosen(null)
  }
  return (
    <div className={css.wrap}>
      <Header title="辨色" onClose={onClose} />
      <div className={css.stats}><span>第 <b>{idx + 1}</b>/{rounds}</span><span>对 <b>{score}</b></span></div>
      {finished ? (
        <>
          <Banner kind="info" text={`${rounds} 轮对 ${score}`} />
          <button type="button" className={css.btn} onClick={reset}>再来</button>
        </>
      ) : (
        <>
          <div className={css.huge} style={{ color: round.answer }}>颜色</div>
          <div className={css.row}>
            {round.options.map((c, i) => (
              <button
                key={i}
                type="button"
                onClick={() => choose(c)}
                disabled={chosen !== null}
                style={{
                  width: '60px', height: '60px', borderRadius: '8px', background: c, cursor: 'pointer', border: chosen === c ? '3px solid #fff' : '3px solid transparent',
                }}
                aria-label={`color ${i}`}
              />
            ))}
          </div>
          <div className={css.hint}>点击与文字颜色匹配的色块</div>
        </>
      )}
    </div>
  )
}

// ─── Slots ─────────────────────────────────────────────────
export interface SlotsProps { symbols: readonly string[]; credits: number }
/** Slot machine: spin 3 reels, win on triple match. */
export function Slots({ symbols, credits, onClose }: GameProps & SlotsProps) {
  const [reels, setReels] = useState<string[]>(() => [symbols[0]!, symbols[0]!, symbols[0]!])
  const [bal, setBal] = useState(credits)
  const [spinning, setSpinning] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const spin = (): void => {
    if (spinning || bal < 1) return
    setSpinning(true); setBal(b => b - 1); setMsg(null)
    const next = [pick(symbols), pick(symbols), pick(symbols)]
    setReels(next)
    window.setTimeout(() => {
      setSpinning(false)
      if (next[0] === next[1] && next[1] === next[2]) {
        const win = 50
        setBal(b => b + win)
        setMsg(`三连！+${win}`)
      } else if (next[0] === next[1] || next[1] === next[2] || next[0] === next[2]) {
        const win = 2
        setBal(b => b + win)
        setMsg(`小奖 +${win}`)
      } else {
        setMsg('再来一次')
      }
    }, 600)
  }
  const reset = (): void => { setBal(credits); setReels([symbols[0]!, symbols[0]!, symbols[0]!]); setMsg(null) }
  return (
    <div className={css.wrap}>
      <Header title="老虎机" onClose={onClose} />
      <div className={css.stats}><span>余额: <b>{bal}</b></span></div>
      <div className={css.row}>
        {reels.map((s, i) => (
          <div key={i} style={{
            width: '60px', height: '80px', background: '#1a1d24', borderRadius: '8px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px',
            opacity: spinning ? 0.4 : 1,
          }}>
            {s}
          </div>
        ))}
      </div>
      {msg !== null && <div className={css.result}>{msg}</div>}
      {bal < 1 ? (
        <>
          <Banner kind="lose" text="破产！" />
          <button type="button" className={css.btn} onClick={reset}>重置</button>
        </>
      ) : (
        <button type="button" className={css.btn} onClick={spin} disabled={spinning}>投 1 旋转</button>
      )}
    </div>
  )
}

// ─── Blackjack ─────────────────────────────────────────────
export interface BlackjackProps { credits: number }
const BJ_RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'] as const
const BJ_SUITS = ['♠', '♥', '♦', '♣'] as const
function cardValue(r: string): number {
  if (r === 'A') return 11
  if (r === 'K' || r === 'Q' || r === 'J') return 10
  return Number.parseInt(r, 10)
}
function bjScore(cards: ReadonlyArray<{ r: string; s: string }>): number {
  let sum = 0; let aces = 0
  for (const c of cards) { sum += cardValue(c.r); if (c.r === 'A') aces++ }
  while (sum > 21 && aces > 0) { sum -= 10; aces-- }
  return sum
}
function drawCard(): { r: string; s: string } {
  return { r: pick(BJ_RANKS as unknown as string[]), s: pick(BJ_SUITS as unknown as string[]) }
}
/** Blackjack vs dealer. */
export function Blackjack({ credits, onClose }: GameProps & BlackjackProps) {
  const [bal, setBal] = useState(credits)
  const [player, setPlayer] = useState<ReadonlyArray<{ r: string; s: string }>>([])
  const [dealer, setDealer] = useState<ReadonlyArray<{ r: string; s: string }>>([])
  const [phase, setPhase] = useState<'idle' | 'player' | 'dealer' | 'done'>('idle')
  const [msg, setMsg] = useState<string | null>(null)
  const start = (): void => {
    if (bal < 1) return
    setBal(b => b - 1)
    const p = [drawCard(), drawCard()]
    const d = [drawCard(), drawCard()]
    setPlayer(p); setDealer(d)
    const ps = bjScore(p)
    if (ps === 21) {
      setPhase('done'); setMsg('Blackjack! +3')
      setBal(b => b + 3)
    } else {
      setPhase('player'); setMsg(null)
    }
  }
  const hit = (): void => {
    if (phase !== 'player') return
    const p = [...player, drawCard()]
    setPlayer(p)
    const s = bjScore(p)
    if (s > 21) { setPhase('done'); setMsg('爆牌') }
    else if (s === 21) stand(p)
  }
  const stand = (p: ReadonlyArray<{ r: string; s: string }> = player): void => {
    if (phase !== 'player') return
    setPhase('dealer')
    let d = [...dealer]
    while (bjScore(d) < 17) d = [...d, drawCard()]
    setDealer(d)
    const ps = bjScore(p); const ds = bjScore(d)
    let payout = 0; let m = ''
    if (ds > 21 || ps > ds) { payout = 2; m = '你赢了 +2' }
    else if (ps === ds) { payout = 1; m = '平局 +1' }
    else { m = '庄家赢' }
    if (payout > 0) setBal(b => b + payout)
    setMsg(m); setPhase('done')
  }
  const reset = (): void => { setBal(credits); setPlayer([]); setDealer([]); setPhase('idle'); setMsg(null) }
  return (
    <div className={css.wrap}>
      <Header title="21点" onClose={onClose} />
      <div className={css.stats}><span>余额: <b>{bal}</b></span></div>
      {phase !== 'idle' && (
        <>
          <div className={css.col}>
            <div className={css.hint}>庄家 ({phase === 'dealer' || phase === 'done' ? bjScore(dealer) : '?'})</div>
            <div className={css.row}>{dealer.map((c, i) => <span key={i} className={css.tag} style={{ fontSize: '20px', padding: '4px 10px' }}>{c.s}{c.r}</span>)}</div>
          </div>
          <div className={css.col}>
            <div className={css.hint}>你 ({bjScore(player)})</div>
            <div className={css.row}>{player.map((c, i) => <span key={i} className={css.tag} style={{ fontSize: '20px', padding: '4px 10px' }}>{c.s}{c.r}</span>)}</div>
          </div>
        </>
      )}
      {msg !== null && <Banner kind={msg.includes('赢') || msg.includes('Blackjack') ? 'win' : msg.includes('平') ? 'info' : 'lose'} text={msg} />}
      {phase === 'idle' && <button type="button" className={css.btn} onClick={start} disabled={bal < 1}>投 1 开始</button>}
      {phase === 'player' && (
        <div className={css.row}>
          <button type="button" className={css.btn} onClick={hit}>要牌</button>
          <button type="button" className={css.btn + ' ' + css.secondary} onClick={() => stand()}>停牌</button>
        </div>
      )}
      {phase === 'done' && bal >= 1 && <button type="button" className={css.btn} onClick={start}>再来一局</button>}
      {phase === 'done' && bal < 1 && <button type="button" className={css.btn} onClick={reset}>重置</button>}
    </div>
  )
}

// ─── High or Low ───────────────────────────────────────────
export interface HighLowProps { credits: number }
/** Card high/low guess game. */
export function HighLow({ credits, onClose }: GameProps & HighLowProps) {
  const [bal, setBal] = useState(credits)
  const [card, setCard] = useState<{ r: string; s: string } | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const [streak, setStreak] = useState(0)
  const start = (): void => {
    if (bal < 1) return
    setBal(b => b - 1)
    setCard(drawCard()); setMsg(null); setStreak(0)
  }
  const guess = (g: 'higher' | 'lower'): void => {
    if (card === null) return
    const next = drawCard()
    const cur = cardValue(card.r); const nxt = cardValue(next.r)
    const correct = g === 'higher' ? nxt > cur : nxt < cur
    setCard(next)
    if (correct) {
      setStreak(s => s + 1)
      setBal(b => b + 1)
      setMsg(`对！连胜 ${streak + 1}`)
    } else {
      setMsg('错了')
      setStreak(0)
    }
  }
  const reset = (): void => { setBal(credits); setCard(null); setMsg(null); setStreak(0) }
  return (
    <div className={css.wrap}>
      <Header title="大小猜牌" onClose={onClose} />
      <div className={css.stats}><span>余额: <b>{bal}</b></span><span>连胜: <b>{streak}</b></span></div>
      <div className={css.huge}>{card === null ? '—' : `${card.s}${card.r}`}</div>
      {msg !== null && <div className={css.result}>{msg}</div>}
      {card === null ? (
        <button type="button" className={css.btn} onClick={start} disabled={bal < 1}>投 1 抽牌</button>
      ) : bal < 1 ? (
        <>
          <Banner kind="lose" text="破产！" />
          <button type="button" className={css.btn} onClick={reset}>重置</button>
        </>
      ) : (
        <div className={css.row}>
          <button type="button" className={css.btn} onClick={() => guess('higher')}>更大 ↑</button>
          <button type="button" className={css.btn + ' ' + css.secondary} onClick={() => guess('lower')}>更小 ↓</button>
        </div>
      )}
    </div>
  )
}

// ─── War ───────────────────────────────────────────────────
export interface WarProps { rounds: number }
/** War card game: higher card wins. */
export function War({ rounds, onClose }: GameProps & WarProps) {
  const [round, setRound] = useState(0)
  const [pCard, setPCard] = useState<{ r: string; s: string } | null>(null)
  const [dCard, setDCard] = useState<{ r: string; s: string } | null>(null)
  const [pScore, setPScore] = useState(0)
  const [dScore, setDScore] = useState(0)
  const [done, setDone] = useState(false)
  const play = (): void => {
    const p = drawCard(); const d = drawCard()
    setPCard(p); setDCard(d)
    if (cardValue(p.r) > cardValue(d.r)) setPScore(s => s + 1)
    else if (cardValue(p.r) < cardValue(d.r)) setDScore(s => s + 1)
    const r = round + 1
    setRound(r)
    if (r >= rounds) setDone(true)
  }
  const reset = (): void => { setRound(0); setPCard(null); setDCard(null); setPScore(0); setDScore(0); setDone(false) }
  return (
    <div className={css.wrap}>
      <Header title={`战争 ${rounds} 轮`} onClose={onClose} />
      <div className={css.stats}><span>你: <b>{pScore}</b></span><span>庄: <b>{dScore}</b></span><span>第 <b>{round}</b>/{rounds}</span></div>
      <div className={css.row}>
        <div className={css.col}>
          <div className={css.hint}>你</div>
          <div className={css.huge}>{pCard === null ? '—' : `${pCard.s}${pCard.r}`}</div>
        </div>
        <div className={css.col}>
          <div className={css.hint}>庄</div>
          <div className={css.huge}>{dCard === null ? '—' : `${dCard.s}${dCard.r}`}</div>
        </div>
      </div>
      {done ? (
        <>
          <Banner kind={pScore > dScore ? 'win' : pScore < dScore ? 'lose' : 'info'} text={pScore > dScore ? '你赢了！' : pScore < dScore ? '庄家赢' : '平局'} />
          <button type="button" className={css.btn} onClick={reset}>再来</button>
        </>
      ) : (
        <button type="button" className={css.btn} onClick={play} disabled={done}>抽牌</button>
      )}
    </div>
  )
}

// ─── Cat Clicker ───────────────────────────────────────────
export interface ClickerIdleProps { emoji: string; name: string }
/** Idle clicker with upgrade threshold. */
export function CatClicker({ emoji, name, onClose }: GameProps & ClickerIdleProps) {
  const [count, setCount] = useState(0)
  const [perClick, setPerClick] = useState(1)
  const upgradeCost = 10 + perClick * 5
  const click = (): void => setCount(c => c + perClick)
  const upgrade = (): void => {
    if (count < upgradeCost) return
    setCount(c => c - upgradeCost)
    setPerClick(p => p + 1)
  }
  return (
    <div className={css.wrap}>
      <Header title={name} onClose={onClose} />
      <div className={css.stats}><span>总数: <b>{count}</b></span><span>每次: <b>{perClick}</b></span></div>
      <button type="button" className={css.btn} style={{ fontSize: '48px', padding: '20px' }} onClick={click}>{emoji}</button>
      <button type="button" className={css.btn + ' ' + css.secondary} onClick={upgrade} disabled={count < upgradeCost}>
        升级 (花费 {upgradeCost})
      </button>
      <div className={css.hint}>点击 {emoji} 累计计数，升级提高每次产出</div>
    </div>
  )
}

// Re-exports for catalog convenience.
export {
  WORDS_ANIMALS, WORDS_COUNTRIES, WORDS_FOOD, WORDS_MOVIES, WORDS_TECH, RIDDLES_CLASSIC,
  QUIZ_CODEBASE,
}
