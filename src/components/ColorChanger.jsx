import { useState } from 'react';

function ColorChanger() {
  const [currentColor, setCurrentColor] = useState('white');

  const changeColor = (color) => {
    setCurrentColor(color);
  };

  const resetColor = () => {
    setCurrentColor('white');
  };

  // Challenge: Random Color Generator
  const generateRandomColor = () => {
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
    setCurrentColor(randomColor);
  };

  return (
    <div className="color-changer" style={{ backgroundColor: currentColor, minHeight: '300px', padding: '20px' }}>
      <h2>Background Color Changer</h2>
      
      <p><strong>Current Color:</strong> {currentColor}</p>

      <div className="color-buttons">
        <button onClick={() => changeColor('red')} className="red">Red</button>
        <button onClick={() => changeColor('blue')} className="blue">Blue</button>
        <button onClick={() => changeColor('green')} className="green">Green</button>
        <button onClick={() => changeColor('yellow')} className="yellow">Yellow</button>
        <button onClick={() => changeColor('purple')} className="purple">Purple</button>
        <button onClick={resetColor} className="reset">Reset</button>
      </div>

      {/* Challenge Button */}
      <div style={{ marginTop: '20px' }}>
        <button onClick={generateRandomColor} className="random">
          🎲 Random Color
        </button>
      </div>
    </div>
  );
}

export default ColorChanger;