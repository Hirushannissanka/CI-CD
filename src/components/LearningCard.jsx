export default function LearningCard({ icon, label, title, description, color, progress, lessons }) {
  return (
    <article className="learning-card">
      <div className="card-topline"><span className={`tool-icon ${color}`}>{icon}</span><span className={`category-tag ${color}`}>{label}</span></div>
      <h3>{title}</h3>
      <p className="card-description">{description}</p>
      <div className="card-progress-row"><span>{lessons}</span><span>{progress}%</span></div>
      <div className="progress-track"><span className={color} style={{ width: `${progress}%` }} /></div>
      <a className="card-link" href="#progress-title">Continue learning <span aria-hidden="true">↗</span></a>
    </article>
  );
}
