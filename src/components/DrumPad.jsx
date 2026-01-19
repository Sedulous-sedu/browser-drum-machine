import './DrumPad.css';

const DrumPad = ({ active, isCurrentStep, onClick }) => {
    const handleInteraction = (e) => {
        e.preventDefault();
        onClick();
    };

    return (
        <button
            className={`drum-pad ${active ? 'active' : ''} ${isCurrentStep ? 'current' : ''}`}
            onClick={handleInteraction}
            onTouchEnd={handleInteraction}
            aria-label="Drum pad"
        >
            <div className="pad-inner"></div>
        </button>
    );
};

export default DrumPad;
