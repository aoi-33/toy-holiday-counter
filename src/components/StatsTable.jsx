// 曜日ラベル: dow インデックス (0=日, 1=月, ..., 6=土) → 表示ラベル
const DOW_LABELS = ['日', '月', '火', '水', '木', '金', '土']
// 表示順: 月〜金, 土, 日
const DOW_ORDER = [1, 2, 3, 4, 5, 6, 0]

export default function StatsTable({ counters, summary }) {
  return (
    <div className="stats-section">
      <table className="stats-table">
        <thead>
          <tr>
            <th>曜日</th>
            <th>合計日数</th>
            <th>祝日数</th>
            <th>平日数</th>
          </tr>
        </thead>
        <tbody>
          {DOW_ORDER.map(dow => {
            const c = counters[dow]
            const label = DOW_LABELS[dow]
            const isSun = dow === 0
            const isSat = dow === 6

            return (
              <tr
                key={dow}
                className={isSun ? 'row-sun' : isSat ? 'row-sat' : ''}
              >
                <td className={`dow-cell ${isSun ? 'sun' : isSat ? 'sat' : ''}`}>
                  {label}
                </td>
                <td>{c.total}</td>
                <td className={c.nationalHoliday > 0 ? 'holiday-count' : ''}>
                  {c.nationalHoliday}
                </td>
                <td className="weekday-count">{c.weekday}</td>
              </tr>
            )
          })}
        </tbody>
        <tfoot>
          <tr className="total-row">
            <td>合計</td>
            <td>{summary.totalDays}</td>
            <td>{summary.nationalHolidays}</td>
            <td>{summary.weekdays}</td>
          </tr>
        </tfoot>
      </table>

      <div className="holiday-note">
        ※ 祝日数は国民の祝日・振替休日の合計。
        土日と重なる祝日（{summary.weekendHolidays}日）は平日数に影響しません。
        平日数 = 月〜金 − 平日にかかる祝日（{summary.weekdayHolidays}日）
      </div>
    </div>
  )
}
