import TerminalText from "./TerminalText";

function StartScreen({ onStart }) {
  return (
    <div className="start-screen">
      <p className="signal-warning">LAST TRANSMISSION DETECTED</p>

      <div className="hud-panel">
        <TerminalText
          text="> TRANSMISSION ID: LS-2049-A"
          speed={150}
          delay={0}
        />

        <TerminalText
          text="> SIGNAL STATUS: UNSTABLE"
          speed={150}
          delay={2500}
        />

        <TerminalText text="> NODE: 04-221" speed={150} delay={5000} />
      </div>

      <h1>The Last Signal</h1>

      <p className="subtitle">
        A Post-Apocalyptic Choice Adventure made by Johan Lorentz
      </p>

      <p className="intro-text">
        The city is silent. A mysterious transmission still echoes through the
        ruins.
      </p>

      <button onClick={onStart}>Start Game</button>
      <footer>&copy;2026 Johan Lorentz</footer>
    </div>
  );
}

export default StartScreen;
