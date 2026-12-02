function StartScreen({ onStart }) {
  return (
    <div className="start-screen">
      <p className="signal-warning">LAST TRANSMISSION DETECTED</p>

      <div className="hud-panel">
        <p>TRANSMISSION ID: LS-2049-A</p>
        <p className="signal-status">SIGNAL STATUS: UNSTABLE</p>
        <p>NODE: 04-221</p>
      </div>

      <h1>The Last Signal</h1>

      <p className="subtitle">A Post-Apocalyptic Choice Adventure made by Johan Lorentz</p>

      <p className="intro-text">
        The city is silent. A mysterious transmission still echoes through the
        ruins.
      </p>

      <button onClick={onStart}>Start Game</button>
    </div>
  );
}

export default StartScreen;
