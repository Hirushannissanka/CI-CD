const progressItems = [
  { name: 'GitHub Actions', detail: '8 / 12 lessons', value: 68, tone: 'violet', mark: '⌘' },
  { name: 'Docker', detail: '5 / 12 lessons', value: 42, tone: 'cyan', mark: '◈' },
  { name: 'AWS Cloud', detail: '3 / 12 lessons', value: 25, tone: 'orange', mark: '☁' },
];

export default function ProgressSection() {
  return (
    <section className="progress-panel" aria-labelledby="progress-title">
      <div className="section-heading progress-heading">
        <div><p className="eyebrow">A LITTLE FURTHER EVERY DAY</p><h2 id="progress-title">My Learning Progress</h2></div>
        <span className="progress-summary"><span className="status-dot" /> 16 lessons completed</span>
      </div>
      <div className="progress-list">
        {progressItems.map((item) => (
          <div className="progress-item" key={item.name}>
            <span className={`mini-icon ${item.tone}`}>{item.mark}</span>
            <div className="progress-name"><strong>{item.name}</strong><span>{item.detail}</span></div>
            <div className="progress-track"><span className={item.tone} style={{ width: `${item.value}%` }} /></div>
            <strong className="progress-value">{item.value}%</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
