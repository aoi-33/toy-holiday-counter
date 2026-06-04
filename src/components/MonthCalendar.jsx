import { toDateStr } from '../utils.js'

const DOW_LABELS = ['日', '月', '火', '水', '木', '金', '土']

export default function MonthCalendar({ year, month, start, end, holidayNames }) {
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)

  const cells = []

  // 月初の曜日オフセット分の空セル
  for (let i = 0; i < firstDay.getDay(); i++) {
    cells.push({ empty: true, key: `e-${i}` })
  }

  for (let d = 1; d <= lastDay.getDate(); d++) {
    const date = new Date(year, month, d)
    const dateStr = toDateStr(date)
    const dow = date.getDay()
    const inRange = date >= start && date <= end
    const holidayName = holidayNames.get(dateStr)

    cells.push({
      day: d,
      dow,
      dateStr,
      inRange,
      holidayName: holidayName ?? null,
      key: dateStr,
    })
  }

  return (
    <div className="month-calendar">
      <div className="month-title">{year}年{month + 1}月</div>
      <div className="cal-grid">
        {DOW_LABELS.map((label, i) => (
          <div
            key={label}
            className={`cal-header ${i === 0 ? 'sun' : i === 6 ? 'sat' : ''}`}
          >
            {label}
          </div>
        ))}
        {cells.map(cell => {
          if (cell.empty) {
            return <div key={cell.key} className="cal-cell empty" />
          }

          const cls = ['cal-cell']
          if (!cell.inRange) {
            cls.push('out-of-range')
          } else if (cell.holidayName) {
            cls.push('holiday')
          } else if (cell.dow === 0) {
            cls.push('sun')
          } else if (cell.dow === 6) {
            cls.push('sat')
          }

          return (
            <div
              key={cell.key}
              className={cls.join(' ')}
              title={cell.holidayName ?? undefined}
            >
              <span className="day-num">{cell.day}</span>
              {cell.holidayName && cell.inRange && (
                <span className="holiday-name">{cell.holidayName}</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
