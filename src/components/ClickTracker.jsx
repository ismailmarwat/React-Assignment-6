import { useState } from 'react';

function ClickTracker() {
  const [totalClicks, setTotalClicks] = useState(0);

  const handleClick = () => {
    setTotalClicks(prev => prev + 1);
  };

  return (
    <div className="click-tracker">
      <h2>Click Tracker</h2>
      <p><strong>Total Clicks:</strong> {totalClicks}</p>
      
      <div className="buttons">
        <button onClick={handleClick}>Like</button>
        <button onClick={handleClick}>Share</button>
        <button onClick={handleClick}>Subscribe</button>
      </div>
      
      <p className="info">Click any button above to increase the counter</p>
    </div>
  );
}

export default ClickTracker;