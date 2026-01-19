import './Controls.css';

const Controls = ({ isPlaying, bpm, onTogglePlay, onBpmChange, onRandomize, onClear }) => {
    return (
        <div className="controls">
            <div className="controls-row">
                <button
                    className={`play-button ${isPlaying ? 'playing' : ''}`}
                    onClick={onTogglePlay}
                    onTouchEnd={(e) => { e.preventDefault(); onTogglePlay(); }}
                >
                    <span className="play-icon">
                        {isPlaying ? '⏸' : '▶'}
                    </span>
                    <span className="play-text">{isPlaying ? 'STOP' : 'PLAY'}</span>
                </button>

                <div className="bpm-control">
                    <label htmlFor="bpm-slider" className="bpm-label">
                        <span className="bpm-icon">⚡</span>
                        BPM
                    </label>
                    <div className="bpm-slider-container">
                        <input
                            id="bpm-slider"
                            type="range"
                            min="60"
                            max="200"
                            value={bpm}
                            onChange={(e) => onBpmChange(Number(e.target.value))}
                            className="bpm-slider"
                        />
                        <span className="bpm-value">{bpm}</span>
                    </div>
                </div>
            </div>

            <div className="controls-row secondary">
                <button
                    className="control-button randomize"
                    onClick={onRandomize}
                    onTouchEnd={(e) => { e.preventDefault(); onRandomize(); }}
                >
                    <span className="button-icon">🎲</span>
                    Randomize
                </button>
                <button
                    className="control-button clear"
                    onClick={onClear}
                    onTouchEnd={(e) => { e.preventDefault(); onClear(); }}
                >
                    <span className="button-icon">🗑️</span>
                    Clear
                </button>
            </div>
        </div>
    );
};

export default Controls;
