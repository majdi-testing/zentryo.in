interface Metric {
  value: string;
  label: string;
  note?: string;
}

export function MetricStrip({ metrics, tone = 'light' }: { metrics: Metric[]; tone?: 'light' | 'dark' }) {
  return (
    <div className={`metric-strip ${tone === 'dark' ? 'metric-strip-dark' : ''}`}>
      {metrics.map((metric) => (
        <div key={metric.label} className="metric-cell">
          <div className="metric-value">{metric.value}</div>
          <div className="metric-label">{metric.label}</div>
          {metric.note && <div className="metric-note">{metric.note}</div>}
        </div>
      ))}
    </div>
  );
}
