import { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [prevVal, setPrevVal] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const handleNum = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const calculate = (a: number, b: number, op: string) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return a / b;
      default: return b;
    }
  };

  const handleOp = (op: string) => {
    const inputValue = parseFloat(display);

    if (prevVal === null) {
      setPrevVal(inputValue);
      setEquation(`${inputValue} ${op}`);
    } else if (operator) {
      const result = calculate(prevVal, inputValue, operator);
      setDisplay(String(result));
      setPrevVal(result);
      setEquation(`${result} ${op}`);
    }
    
    setWaitingForNewValue(true);
    setOperator(op);
  };

  const handleEqual = () => {
    if (!operator || prevVal === null) return;
    const inputValue = parseFloat(display);
    const result = calculate(prevVal, inputValue, operator);
    setDisplay(String(result));
    setEquation('');
    setPrevVal(null);
    setOperator(null);
    setWaitingForNewValue(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setPrevVal(null);
    setOperator(null);
    setWaitingForNewValue(false);
  };

  const handlePlusMinus = () => {
    setDisplay(String(-parseFloat(display)));
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const handleDot = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="display">
          <div className="equation">{equation}</div>
          <div className="current-value">{display}</div>
        </div>
        <div className="keypad">
          <button className="btn btn-action" onClick={handleClear}>AC</button>
          <button className="btn btn-action" onClick={handlePlusMinus}>+/-</button>
          <button className="btn btn-action" onClick={handlePercent}>%</button>
          <button className="btn btn-operator" onClick={() => handleOp('÷')}>÷</button>

          <button className="btn btn-num" onClick={() => handleNum('7')}>7</button>
          <button className="btn btn-num" onClick={() => handleNum('8')}>8</button>
          <button className="btn btn-num" onClick={() => handleNum('9')}>9</button>
          <button className="btn btn-operator" onClick={() => handleOp('×')}>×</button>

          <button className="btn btn-num" onClick={() => handleNum('4')}>4</button>
          <button className="btn btn-num" onClick={() => handleNum('5')}>5</button>
          <button className="btn btn-num" onClick={() => handleNum('6')}>6</button>
          <button className="btn btn-operator" onClick={() => handleOp('-')}>-</button>

          <button className="btn btn-num" onClick={() => handleNum('1')}>1</button>
          <button className="btn btn-num" onClick={() => handleNum('2')}>2</button>
          <button className="btn btn-num" onClick={() => handleNum('3')}>3</button>
          <button className="btn btn-operator" onClick={() => handleOp('+')}>+</button>

          <button className="btn btn-num btn-zero" onClick={() => handleNum('0')}>0</button>
          <button className="btn btn-num" onClick={handleDot}>.</button>
          <button className="btn btn-operator" onClick={handleEqual}>=</button>
        </div>
      </div>
    </div>
  );
}
