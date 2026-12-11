export default function WelcomeSection({ onExplore }) {
  return (
    <section className="welcome-panel" id="top">
      <div className="welcome-copy">
        <p className="eyebrow"><span className="status-dot" /> YOUR JOURNEY STARTS HERE</p>
        <h1>Welcome to My<br /><span>DevOps Journey</span></h1>
        <p className="welcome-description">Build practical skills, one deployment at a time. Your next great release starts with what you learn today.</p>
        <button className="primary-button" onClick={onExplore}>Explore Learning <span aria-hidden="true">→</span></button>
      </div>
      <div className="welcome-art" aria-hidden="true">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="terminal-card">
          <div className="terminal-top"><i /><i /><i /><span>deploy.yml</span></div>
          <div className="terminal-code"><p><b>01</b> <em>name:</em> <strong>ship-it</strong></p><p><b>02</b> <em>on:</em> <strong>push</strong></p><p><b>03</b> <em>jobs:</em></p><p><b>04</b> &nbsp; <span>deploy:</span> <strong className="green">✓ success</strong></p></div>
          <div className="terminal-success"><span>✓</span> Pipeline passed <small>just now</small></div>
        </div>
        <div className="floating-chip chip-top">✦ &nbsp; Automate</div>
        <div className="floating-chip chip-bottom"><span className="status-dot" /> Build · Test · Deploy</div>
      </div>
      <div className="welcome-glow" />
    </section>
  );
}
