function InventoryPanel({ inventory, flags }) {
  return (
    <div className="inventory-panel">
      <div className="terminal-header">TERMINAL STATUS</div>

      <div className="terminal-section">
        <p>&gt; SYS INVENTORY</p>

        <p>{inventory.length > 0 ? inventory.join(", ") : "EMPTY"}</p>
      </div>

      <div className="terminal-section">
        <p>&gt; DATA LOG</p>

        <p>{flags.length > 0 ? flags.join(", ") : "NO RECORDS"}</p>
      </div>
    </div>
  );
}

export default InventoryPanel;
