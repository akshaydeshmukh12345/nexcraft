export default function TrendChart({ trend = [] }) {
  const max = Math.max(
    ...trend.map((day) => Math.max(day.enquiries, day.contacts)),
    1,
  );

  if (!trend.length) {
    return <p className="admin-muted">Not enough activity yet.</p>;
  }

  return (
    <div className="admin-trend">
      <div className="admin-trend-legend">
        <span>
          <i className="admin-trend-dot admin-trend-dot--enquiries" /> Enquiries
        </span>
        <span>
          <i className="admin-trend-dot admin-trend-dot--contacts" /> Contacts
        </span>
      </div>

      <div className="admin-trend-chart" role="img" aria-label="Enquiries and contacts over the last 14 days">
        {trend.map((day, index) => (
          <div className="admin-trend-day" key={day.date}>
            <div className="admin-trend-bars">
              <span
                className="admin-trend-bar admin-trend-bar--enquiries"
                style={{ height: `${(day.enquiries / max) * 100}%` }}
                title={`${day.enquiries} enquiries on ${day.date}`}
              />
              <span
                className="admin-trend-bar admin-trend-bar--contacts"
                style={{ height: `${(day.contacts / max) * 100}%` }}
                title={`${day.contacts} contacts on ${day.date}`}
              />
            </div>
            <span className="admin-trend-label">
              {index % 2 === 0 ? day.date.slice(5) : ""}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
