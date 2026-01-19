import { useState, useCallback } from 'react';
import SequencerGrid from './components/SequencerGrid';
import Controls from './components/Controls';
import useDrumSynth from './hooks/useDrumSynth';
import './App.css';

function App() {
  // Initialize pattern: 4 rows (drums) x 16 columns (steps)
  const [pattern, setPattern] = useState(
    Array(4).fill(null).map(() => Array(16).fill(false))
  );

  const { isPlaying, bpm, setBpm, currentStep, togglePlayback, stopSequence } = useDrumSynth();

  const handlePadToggle = useCallback((row, col) => {
    setPattern(prev => {
      const newPattern = prev.map(r => [...r]);
      newPattern[row][col] = !newPattern[row][col];
      return newPattern;
    });
  }, []);

  const handleTogglePlay = useCallback(() => {
    togglePlayback(pattern);
  }, [pattern, togglePlayback]);

  const handleRandomize = useCallback(() => {
    stopSequence();
    setPattern(
      Array(4).fill(null).map(() =>
        Array(16).fill(null).map(() => Math.random() > 0.7)
      )
    );
  }, [stopSequence]);

  const handleClear = useCallback(() => {
    stopSequence();
    setPattern(
      Array(4).fill(null).map(() => Array(16).fill(false))
    );
  }, [stopSequence]);

  const handleBpmChange = useCallback((newBpm) => {
    setBpm(newBpm);
  }, [setBpm]);

  return (
    <div className="app">
      <div className="background-gradient"></div>
      <div className="content">
        <header className="header">
          <h1 className="title">
            <span className="title-icon">🎵</span>
            Browser Drum Machine
          </h1>
          <p className="subtitle">Create amazing beats with synthesized sounds</p>
        </header>

        <Controls
          isPlaying={isPlaying}
          bpm={bpm}
          onTogglePlay={handleTogglePlay}
          onBpmChange={handleBpmChange}
          onRandomize={handleRandomize}
          onClear={handleClear}
        />

        <SequencerGrid
          pattern={pattern}
          currentStep={currentStep}
          onPadToggle={handlePadToggle}
        />

        <footer className="footer">
          <p>Click pads to activate • Press Play to start • Adjust BPM for speed</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
