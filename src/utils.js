import holiday_jp from '@holiday-jp/holiday_jp'

// ローカル日付を YYYY-MM-DD 文字列に変換（UTC ではなくローカル時刻基準）
export function toDateStr(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// YYYY-MM-DD 文字列をローカル Date に変換
export function parseLocalDate(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// 期間内の統計を計算
export function calcStats(startStr, endStr) {
  const start = parseLocalDate(startStr)
  const end = parseLocalDate(endStr)

  // dow ごとのカウンタ (0=日, 1=月, ..., 6=土)
  const counters = Array.from({ length: 7 }, () => ({
    total: 0,
    nationalHoliday: 0,
    weekday: 0,
  }))

  const holidayNames = new Map() // dateStr -> 祝日名

  let cur = new Date(start)
  while (cur <= end) {
    const dateStr = toDateStr(cur)
    const dow = cur.getDay()
    const isWeekend = dow === 0 || dow === 6
    const holidayName = holiday_jp.holidays[dateStr]?.name ?? null
    const isNationalHoliday = holidayName !== null

    if (isNationalHoliday) {
      holidayNames.set(dateStr, holidayName)
    }

    counters[dow].total++
    if (isNationalHoliday) {
      counters[dow].nationalHoliday++
    }
    if (!isWeekend && !isNationalHoliday) {
      counters[dow].weekday++
    }

    cur.setDate(cur.getDate() + 1)
  }

  // サマリー計算
  const totalDays = counters.reduce((s, c) => s + c.total, 0)
  const weekdays = counters.slice(1, 6).reduce((s, c) => s + c.weekday, 0)
  const nationalHolidays = counters.reduce((s, c) => s + c.nationalHoliday, 0)
  const weekdayHolidays = counters.slice(1, 6).reduce((s, c) => s + c.nationalHoliday, 0)
  const weekendDays = counters[0].total + counters[6].total
  const weekendHolidays = counters[0].nationalHoliday + counters[6].nationalHoliday

  // 表示用の月リスト
  const months = []
  let cm = new Date(start.getFullYear(), start.getMonth(), 1)
  const endMonth = new Date(end.getFullYear(), end.getMonth(), 1)
  while (cm <= endMonth) {
    months.push({ year: cm.getFullYear(), month: cm.getMonth() })
    cm.setMonth(cm.getMonth() + 1)
  }

  return {
    counters,
    holidayNames,
    months,
    start,
    end,
    summary: {
      totalDays,
      weekdays,
      nationalHolidays,
      weekdayHolidays,
      weekendHolidays,
      weekendDays,
    },
  }
}
