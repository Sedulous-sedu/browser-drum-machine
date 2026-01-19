import DrumPad from './DrumPad';
import './SequencerGrid.css';

const SequencerGrid = ({ pattern, currentStep, onPadToggle }) => {
    const drumNames = [
        { name: 'KICK', icon: '🥁', color: '#ff3366' },
        { name: 'SNARE', icon: '🎯', color: '#33ff99' },
        { name: 'HI-HAT', icon: '⚡', color: '#ffcc00' },
        { name: 'CLAP', icon: '👏', color: '#9966ff' }
    ];

    return (
        <div className="sequencer-grid">
            {drumNames.map((drum, rowIndex) => (
                <div key={rowIndex} className="grid-row">
                    <div className="row-label" style={{ borderLeftColor: drum.color }}>
                        <span className="drum-icon">{drum.icon}</span>
                        <span className="drum-name">{drum.name}</span>
                    </div>
                    <div className="pads-container">
                        {pattern[rowIndex].map((isActive, colIndex) => (
                            <div
                                key={colIndex}
                                className={`pad-wrapper ${colIndex % 4 === 0 ? 'beat-start' : ''}`}
                            >
                                <DrumPad
                                    active={isActive}
                                    isCurrentStep={colIndex === currentStep}
                                    onClick={() => onPadToggle(rowIndex, colIndex)}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SequencerGrid;
