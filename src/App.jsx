import { useState, useMemo } from 'react'
import { calcStats, toDateStr } from './utils.js'
import MonthCalendar from './components/MonthCalendar.jsx'
import StatsTable from './components/StatsTable.jsx'
import './App.css'

function defaultDates() {
  const now = new Date()
  const y = now.getFullYear()
  const m = now.getMonth()
  const start = toDateStr(new Date(y, m, 1))
  const end = toDateStr(new Date(y, m + 1, 0))
  return { start, end }
}

export default function App() {
  const defaults = defaultDates()
  const [startDate, setStartDate] = useState(defaults.start)
  const [endDate, setEndDate] = useState(defaults.end)

  const isValid = startDate && endDate && startDate <= endDate

  const result = useMemo(() => {
    if (!isValid) return null
    return calcStats(startDate, endDate)
  }, [startDate, endDate, isValid])

  const { summary } = result ?? {}

  return (
    <div className="app">
      <header className="app-header">
        <h1>祝日・平日カウンター</h1>
        <p className="subtitle">期間を指定して曜日ごとの祝日数・平日数を確認できます</p>
      </header>

      <section className="date-section">
        <div className="date-inputs">
          <label className="date-label">
            <span>開始日</span>
            <input
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
            />
          </label>
          <span className="date-sep">〜</span>
          <label className="date-label">
            <span>終了日</span>
            <input
              type="date"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
            />
          </label>
        </div>
        {!isValid && startDate && endDate && (
          <p className="error-msg">開始日が終了日より後になっています</p>
        )}
      </section>

      {result && summary && (
        <>
          <section className="summary-section">
            <div className="summary-cards">
              <div className="card">
                <div className="card-value">{summary.totalDays}</div>
                <div className="card-label">総日数</div>
              </div>
              <div className="card card-weekday">
                <div className="card-value">{summary.weekdays}</div>
                <div className="card-label">平日（営業日）</div>
              </div>
              <div className="card card-holiday">
                <div className="card-value">{summary.nationalHolidays}</div>
                <div className="card-label">祝日</div>
              </div>
              <div className="card card-weekend">
                <div className="card-value">{summary.weekendDays}</div>
                <div className="card-label">土日</div>
              </div>
            </div>
          </section>

          <section className="table-section">
            <h2>曜日別集計</h2>
            <StatsTable counters={result.counters} summary={summary} />
          </section>

          <section className="calendar-section">
            <h2>カレンダー</h2>
            <div className="legend">
              <span className="legend-item legend-holiday">祝日</span>
              <span className="legend-item legend-sat">土曜</span>
              <span className="legend-item legend-sun">日曜</span>
              <span className="legend-item legend-weekday">平日</span>
            </div>
            <div className="calendars">
              {result.months.map(({ year, month }) => (
                <MonthCalendar
                  key={`${year}-${month}`}
                  year={year}
                  month={month}
                  start={result.start}
                  end={result.end}
                  holidayNames={result.holidayNames}
                />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
