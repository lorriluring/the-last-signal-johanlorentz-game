function ChoiceButton({ choice, onChoose }) {
  return <button onClick={onChoose}>{choice.text}</button>;
}

export default ChoiceButton;