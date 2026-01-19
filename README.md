<div align="center">

# 🎵 Browser Drum Machine

### *Create Amazing Beats Right in Your Browser*

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Tone.js](https://img.shields.io/badge/Tone.js-14.7-FF69B4?style=for-the-badge&logo=javascript&logoColor=white)](https://tonejs.github.io/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<p align="center">
  <img src="https://img.shields.io/badge/Synthesized_Sounds-✓-00ffff?style=flat-square" />
  <img src="https://img.shields.io/badge/16_Step_Sequencer-✓-ff00ff?style=flat-square" />
  <img src="https://img.shields.io/badge/Mobile_Friendly-✓-ffff00?style=flat-square" />
  <img src="https://img.shields.io/badge/Zero_Dependencies-✓-00ff99?style=flat-square" />
</p>

---

**A creative, feature-rich drum machine powered by the Web Audio API**  
*No samples required • Fully synthesized sounds • Beautiful glassmorphic UI*

[🚀 Quick Start](#-quick-start) • [🎨 Features](#-features) • [📖 Documentation](#-how-it-works)

</div>

---

## 🎯 What Is This?

The Browser Drum Machine is a **fully-featured music creation tool** that runs entirely in your browser. Create beats using a classic 16-step sequencer with **four synthesized drum sounds**—all without downloading a single audio file!

Perfect for:
- 🎵 **Music Producers** experimenting with rhythm ideas
- 🎓 **Students** learning about Web Audio API
- 🎨 **Creative Coders** exploring interactive UI design
- 🎮 **Beat Enthusiasts** just having fun!

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🎛️ Core Features
- **16-Step Sequencer** with 4 drum tracks
- **Synthesized Sounds** (Kick, Snare, Hi-Hat, Clap)
- **BPM Control** (60-200 range)
- **Real-time Playback** with visual feedback
- **Randomize Pattern** for instant inspiration
- **Mobile Optimized** touch controls

</td>
<td width="50%">

### 🎨 Design Highlights
- **Glassmorphism** UI with backdrop blur
- **Vibrant Gradients** (Cyan, Magenta, Yellow)
- **Smooth Animations** and micro-interactions
- **Responsive Layout** for all screen sizes
- **Modern Typography** (Space Grotesk)
- **Dark Theme** with ambient lighting

</td>
</tr>
</table>

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/browser-drum-machine.git

# Navigate to project
cd browser-drum-machine

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and start creating beats! 🎵

---

## 🎮 How to Use

### 1️⃣ **Build Your Pattern**
Click or tap on the grid pads to activate steps. Each row represents a different drum sound:
- 🥁 **Kick** - Deep bass drum
- 🎯 **Snare** - Crisp snare hit
- ⚡ **Hi-Hat** - Metallic cymbal
- 👏 **Clap** - Hand clap sound

### 2️⃣ **Control Playback**
- **▶ PLAY** - Start the sequencer loop
- **⏸ STOP** - Pause playback
- **⚡ BPM Slider** - Adjust tempo (60-200 BPM)

### 3️⃣ **Experiment & Create**
- **🎲 Randomize** - Generate random patterns instantly
- **🗑️ Clear** - Reset all pads to start fresh
- **Watch the magic** - See the yellow highlight follow your beat!

---

## 🔊 Sound Synthesis

All drum sounds are **100% synthesized** using Tone.js—no external audio files required!

| Drum | Synthesis Method | Key Parameters |
|------|-----------------|----------------|
| **🥁 Kick** | MembraneSynth | Pitch envelope: 60Hz → 40Hz |
| **🎯 Snare** | Noise + Oscillator | White noise burst + triangle wave |
| **⚡ Hi-Hat** | Filtered Noise | High-pass filter @ 10kHz |
| **👏 Clap** | Multi-Burst Noise | 3 delayed noise bursts (30ms apart) |

### Why Synthesis?
✅ **Zero latency** - No loading time  
✅ **Lightweight** - Tiny bundle size  
✅ **Customizable** - Easy to tweak sounds  
✅ **Educational** - Learn audio programming  

---

## 🛠️ Tech Stack

<div align="center">

| Technology | Purpose |
|-----------|---------|
| **React** | UI framework with hooks |
| **Tone.js** | Web Audio API wrapper for synthesis |
| **Vite** | Fast build tool and dev server |
| **CSS3** | Glassmorphism, gradients, animations |
| **Web Audio API** | Real-time audio processing |

</div>

---

## 📁 Project Structure

```
browser-drum-machine/
├── src/
│   ├── hooks/
│   │   └── useDrumSynth.js      # Audio engine hook
│   ├── components/
│   │   ├── DrumPad.jsx          # Individual step button
│   │   ├── SequencerGrid.jsx    # 16x4 grid layout
│   │   └── Controls.jsx         # Playback controls
│   ├── App.jsx                  # Main application
│   └── index.css                # Global styles
├── index.html                   # Entry point
└── package.json                 # Dependencies
```

---

## 🎓 How It Works

### Audio Engine (`useDrumSynth.js`)

The custom React hook manages the entire audio system:

1. **Synthesizer Setup** - Creates Tone.js instruments for each drum
2. **Transport Control** - Manages tempo and playback state
3. **Sequencer Loop** - Schedules sound triggers on each step
4. **Visual Sync** - Uses `Tone.Draw.schedule()` for perfect timing

```javascript
// Example: Kick drum synthesis
const kick = new Tone.MembraneSynth({
  pitchDecay: 0.05,
  octaves: 10,
  oscillator: { type: 'sine' },
  envelope: { attack: 0.001, decay: 0.4, sustain: 0.01 }
}).toDestination();
```

### Sequencer Logic

The 16-step sequencer uses a **2D boolean array** to track active steps:
- **Rows** = Drum types (4 total)
- **Columns** = Time steps (16 total)
- **Values** = Active/Inactive state

On each step, the sequencer checks which drums are active and triggers their synthesizers.

---

## 🎨 Design Philosophy

### Visual Excellence
Created with a **premium, modern aesthetic** that goes beyond basic functionality:

- **Color Palette**: Vibrant neon colors (cyan, magenta, yellow) against dark backgrounds
- **Glassmorphism**: Semi-transparent panels with backdrop blur for depth
- **Micro-Animations**: Pulse effects, hover states, smooth transitions
- **Typography**: Space Grotesk for a modern, geometric feel
- **Responsive**: Adapts beautifully from mobile to desktop

### User Experience
- **Instant Feedback**: Every interaction produces immediate visual and auditory response
- **Tactile Feel**: Active states and animations make the interface feel physical
- **Clear Hierarchy**: Important controls (Play, BPM) are visually prominent
- **Intuitive Layout**: Grid-based sequencer matches standard drum machine UX

---

## 🚀 Performance

- ⚡ **Fast Loading**: Minimal bundle size with Vite optimization
- 🎯 **Precise Timing**: Tone.js Transport ensures perfect synchronization
- 📱 **Mobile Optimized**: Touch-action and tap-highlight optimizations
- 🔄 **Hot Module Replacement**: Instant updates during development

---

## 🤝 Contributing

Contributions are welcome! Here are some ideas:

- 🎵 Add more drum sounds (cowbell, tom, cymbal)
- 💾 Save/load pattern functionality
- 🎚️ Individual drum volume controls
- 📝 Pattern sharing (URL encoding)
- 🎨 Theme customization
- 🎼 Export to MIDI/WAV

### Steps to Contribute:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Tone.js** - For the amazing Web Audio API wrapper
- **React** - For the powerful UI framework
- **Vite** - For the blazing-fast build tool
- **Web Audio API** - For making browser-based synthesis possible

---

<div align="center">

### 🎵 Made with ❤️ and Web Audio API

**Star ⭐ this repo if you like it!**

[⬆ Back to Top](#-browser-drum-machine)

</div>
