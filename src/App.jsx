import ClickTracker from './components/ClickTracker';
import ColorChanger from './components/ColorChanger';
import './index.css';

function App() {
  return (
    <div className="App">
      <h1>React Event Handling Assignment #6</h1>
      
      <div className="components-container">
        <ClickTracker />
        <ColorChanger />
      </div>
    </div>
  );
}

export default App;