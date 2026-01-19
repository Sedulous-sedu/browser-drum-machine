import { useRef, useState, useCallback, useEffect } from 'react';
import * as Tone from 'tone';

const useDrumSynth = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(120);
  const [currentStep, setCurrentStep] = useState(0);
  
  const synthsRef = useRef(null);
  const sequenceRef = useRef(null);
  const patternRef = useRef([]);

  // Initialize drum synths
  useEffect(() => {
    // Kick drum - low sine wave with pitch envelope
    const kick = new Tone.MembraneSynth({
      pitchDecay: 0.05,
      octaves: 10,
      oscillator: { type: 'sine' },
      envelope: { attack: 0.001, decay: 0.4, sustain: 0.01, release: 1.4, attackCurve: 'exponential' }
    }).toDestination();

    // Snare drum - noise + oscillator
    const snare = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.001, decay: 0.2, sustain: 0 }
    }).toDestination();

    const snareOsc = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.001, decay: 0.1, sustain: 0 }
    }).toDestination();

    // Hi-hat - high-pass filtered noise
    const hihat = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.001, decay: 0.1, sustain: 0 }
    });
    const hihatFilter = new Tone.Filter({ frequency: 10000, type: 'highpass' }).toDestination();
    hihat.connect(hihatFilter);

    // Clap - multiple noise bursts
    const clap = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.001, decay: 0.15, sustain: 0 }
    }).toDestination();

    synthsRef.current = {
      kick: { synth: kick, play: () => kick.triggerAttackRelease('C1', '8n') },
      snare: { 
        synth: [snare, snareOsc], 
        play: () => {
          snare.triggerAttackRelease('8n');
          snareOsc.triggerAttackRelease('C2', '8n');
        }
      },
      hihat: { synth: hihat, play: () => hihat.triggerAttackRelease('32n') },
      clap: { 
        synth: clap, 
        play: () => {
          clap.triggerAttackRelease('8n');
          setTimeout(() => clap.triggerAttackRelease('64n'), 30);
          setTimeout(() => clap.triggerAttackRelease('64n'), 60);
        }
      }
    };

    Tone.Transport.bpm.value = bpm;

    return () => {
      // Cleanup
      kick.dispose();
      snare.dispose();
      snareOsc.dispose();
      hihat.dispose();
      clap.dispose();
      hihatFilter.dispose();
    };
  }, []);

  // Update BPM
  useEffect(() => {
    if (Tone.Transport) {
      Tone.Transport.bpm.value = bpm;
    }
  }, [bpm]);

  const playDrumSound = useCallback((drumType) => {
    if (synthsRef.current && synthsRef.current[drumType]) {
      synthsRef.current[drumType].play();
    }
  }, []);

  const startSequence = useCallback((pattern) => {
    Tone.start(); // Required for audio context

    patternRef.current = pattern;
    let step = 0;

    // Clear any existing sequence
    if (sequenceRef.current) {
      sequenceRef.current.dispose();
    }

    // Create new sequence
    sequenceRef.current = new Tone.Sequence(
      (time) => {
        // Update current step on the main thread
        Tone.Draw.schedule(() => {
          setCurrentStep(step);
        }, time);

        // Play active drums for this step
        const drumTypes = ['kick', 'snare', 'hihat', 'clap'];
        drumTypes.forEach((drum, rowIndex) => {
          if (pattern[rowIndex][step]) {
            synthsRef.current[drum].play();
          }
        });

        step = (step + 1) % 16;
      },
      [...Array(16).keys()],
      '16n'
    );

    sequenceRef.current.start(0);
    Tone.Transport.start();
    setIsPlaying(true);
  }, []);

  const stopSequence = useCallback(() => {
    if (sequenceRef.current) {
      sequenceRef.current.stop();
      sequenceRef.current.dispose();
      sequenceRef.current = null;
    }
    Tone.Transport.stop();
    Tone.Transport.cancel();
    setIsPlaying(false);
    setCurrentStep(0);
  }, []);

  const togglePlayback = useCallback((pattern) => {
    if (isPlaying) {
      stopSequence();
    } else {
      startSequence(pattern);
    }
  }, [isPlaying, startSequence, stopSequence]);

  return {
    isPlaying,
    bpm,
    setBpm,
    currentStep,
    playDrumSound,
    togglePlayback,
    stopSequence
  };
};

export default useDrumSynth;
