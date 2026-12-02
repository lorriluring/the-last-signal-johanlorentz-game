function EndingScreen({ scene, onRestart }) {
  return (
    <div className="ending-screen">
      <h2>Transmission Complete</h2>

      <p>{scene.text}</p>

      <button onClick={onRestart}>Play Again</button>
    </div>
  );
}

export default EndingScreen;
