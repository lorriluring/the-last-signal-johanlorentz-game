function Scene({ scene }) {
  if (scene.choices.length === 0) {
    return null;
  }

  return (
    <div className="scene">
      <p>
        Signal Strength: {"█".repeat(scene.signalStrength)}
        {"░".repeat(5 - scene.signalStrength)}
      </p>

      <p>{scene.text}</p>
    </div>
  );
}

export default Scene;
