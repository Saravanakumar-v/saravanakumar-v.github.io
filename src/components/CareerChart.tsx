import { useEffect, useRef, useState } from 'react'
import { milestones } from '../data'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const SKY = '#8fd3ff'
const PINK = '#ff5c8a'
const LINE = '#1f4569'
const MUTE = '#a9c3db'
const BG = '#0a2540'
const TOP = 5.25 // chart level reached today

export default function CareerChart() {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const now = new Date()
  const nowT = now.getFullYear() + now.getMonth() / 12
  const first = milestones[0]
  const t0 = first.year + first.month / 12
  const t1 = nowT + 0.15
  const { w: W, h: H } = size
  const narrow = W < 560
  const L = 8, R = narrow ? 16 : 150, T = narrow ? 24 : 70, B = 34

  const x = (t: number) => L + ((t - t0) / (t1 - t0)) * (W - L - R)
  const y = (lvl: number) => H - B - (lvl / 5.4) * (H - B - T)
  const tOf = (m: (typeof milestones)[number]) => m.year + m.month / 12

  const pts: [number, number][] = [[x(t0), y(0.4)]]
  milestones.forEach((m, i) => {
    const px = x(tOf(m))
    pts.push([px, y(i ? milestones[i - 1].level : 0.4)], [px, y(m.level)])
  })
  const nx = x(nowT)
  pts.push([nx, y(TOP)])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  const area = `${line} L${nx.toFixed(1)} ${H - B} L${x(t0).toFixed(1)} ${H - B} Z`

  const years: number[] = []
  for (let yr = first.year; yr <= now.getFullYear(); yr++) years.push(yr)

  return (
    <>
      <div
        className="fig"
        ref={box}
        role="img"
        aria-label={`Career chart: ${milestones.map((m) => `${m.title} from ${MONTHS[m.month]} ${m.year}`).join(', ')}, still climbing today`}
      >
        {W > 0 && (
          <svg viewBox={`0 0 ${W} ${H}`}>
            <defs>
              <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={SKY} stopOpacity=".45" />
                <stop offset="1" stopColor={SKY} stopOpacity="0" />
              </linearGradient>
            </defs>
            {[1, 2, 3, 4, 5].map((k) => (
              <line key={k} x1={L} x2={W - R + (narrow ? 0 : 20)} y1={y(k)} y2={y(k)} stroke={LINE} strokeDasharray="2 6" />
            ))}
            {years.map((yr) => {
              const xx = x(yr + (yr === first.year ? first.month / 12 : 0))
              return xx >= L && xx <= W - R ? (
                <text key={yr} x={xx} y={H - 8} fill={MUTE} style={{ fontWeight: 500 }}>{yr}</text>
              ) : null
            })}
            <path d={area} fill="url(#ga)" />
            <path d={line} fill="none" stroke={SKY} strokeWidth={3} strokeLinejoin="round" />
            {milestones.map((m, i) => {
              const px = x(tOf(m)), py = y(m.level)
              const last = i === milestones.length - 1
              // The latest milestone is labelled to the left, so it clears the rising line and the label before it.
              const ax = last ? px - 12 : px + 12
              const anchor = last ? 'end' : 'start'
              const ty = py - 32
              return (
                <g key={m.title}>
                  <circle cx={px} cy={py} r={6} fill={BG} stroke={SKY} strokeWidth={3} />
                  {!narrow && (
                    <>
                      <text x={ax} y={ty} fill="#fff" textAnchor={anchor}>{m.title}</text>
                      <text x={ax} y={ty + 18} fill={MUTE} textAnchor={anchor} style={{ fontWeight: 400 }}>{m.sub}</text>
                    </>
                  )}
                </g>
              )
            })}
            <circle cx={nx} cy={y(TOP)} r={9} fill={PINK} />
            <circle cx={nx} cy={y(TOP)} r={16} fill="none" stroke={PINK} strokeOpacity={0.4} strokeWidth={2} />
            {!narrow && <text x={nx + 16} y={y(TOP) + 5} fill={PINK}>Today</text>}
          </svg>
        )}
      </div>
      <ol className="legend">
        {milestones.map((m) => (
          <li key={m.title}>
            <time>{MONTHS[m.month]} {m.year}</time>
            <span>{m.title}</span>
          </li>
        ))}
      </ol>
    </>
  )
}
