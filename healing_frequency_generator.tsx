import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

const HealingFrequencyGenerator = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedFreq, setSelectedFreq] = useState(528);
  const [volume, setVolume] = useState(0.3);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioContextRef = useRef(null);
  const oscillatorRef = useRef(null);
  const gainNodeRef = useRef(null);

  const frequencies = [
    { hz: 174, name: 'Pain Relief', description: 'Foundation for evolution' },
    { hz: 285, name: 'Tissue Healing', description: 'Influences energy fields' },
    { hz: 396, name: 'Liberation', description: 'Liberating guilt and fear' },
    { hz: 417, name: 'Change', description: 'Undoing situations and facilitating change' },
    { hz: 432, name: 'Natural Tuning', description: 'Mathematical harmony in nature' },
    { hz: 528, name: 'DNA Repair', description: 'Transformation and miracles' },
    { hz: 639, name: 'Relationships', description: 'Connecting and relationships' },
    { hz: 741, name: 'Awakening', description: 'Awakening intuition' },
    { hz: 852, name: 'Spiritual Order', description: 'Returning to spiritual order' },
    { hz: 963, name: 'Divine Consciousness', description: 'Connection to higher self' }
  ];

  const startTone = (frequency) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }

    const ctx = audioContextRef.current;
    
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
    }

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    
    gainNode.gain.setValueAtTime(isMuted ? 0 : volume, ctx.currentTime);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start();

    oscillatorRef.current = oscillator;
    gainNodeRef.current = gainNode;
  };

  const stopTone = () => {
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current = null;
    }
  };

  useEffect(() => {
    if (isPlaying) {
      startTone(selectedFreq);
    } else {
      stopTone();
    }

    return () => {
      stopTone();
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    };
  }, [isPlaying, selectedFreq]);

  useEffect(() => {
    if (gainNodeRef.current && audioContextRef.current) {
      gainNodeRef.current.gain.setValueAtTime(
        isMuted ? 0 : volume,
        audioContextRef.current.currentTime
      );
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Healing Frequency Generator</h1>
          <p className="text-purple-200">Experience therapeutic sound frequencies for wellness and meditation</p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 mb-6">
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-r from-purple-500 to-blue-500 rounded-full p-8 mb-4">
              <div className="text-6xl font-bold text-white">{selectedFreq}</div>
              <div className="text-xl text-white/90">Hz</div>
            </div>
            <div className="text-2xl font-semibold text-white mb-2">
              {frequencies.find(f => f.hz === selectedFreq)?.name}
            </div>
            <div className="text-purple-200">
              {frequencies.find(f => f.hz === selectedFreq)?.description}
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 mb-8">
            <button
              onClick={togglePlay}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-full p-6 transition-all transform hover:scale-105 shadow-lg"
            >
              {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
            </button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <button onClick={toggleMute} className="text-white hover:text-purple-300 transition">
              {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="flex-1 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, rgb(168, 85, 247) 0%, rgb(168, 85, 247) ${volume * 100}%, rgba(255,255,255,0.2) ${volume * 100}%, rgba(255,255,255,0.2) 100%)`
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {frequencies.map((freq) => (
            <button
              key={freq.hz}
              onClick={() => setSelectedFreq(freq.hz)}
              className={`p-4 rounded-xl transition-all transform hover:scale-105 text-left ${
                selectedFreq === freq.hz
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg'
                  : 'bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="text-2xl font-bold text-white">{freq.hz} Hz</div>
                {selectedFreq === freq.hz && isPlaying && (
                  <div className="flex gap-1">
                    <div className="w-1 h-4 bg-white rounded animate-pulse"></div>
                    <div className="w-1 h-4 bg-white rounded animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-1 h-4 bg-white rounded animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  </div>
                )}
              </div>
              <div className="text-sm font-semibold text-white/90 mb-1">{freq.name}</div>
              <div className="text-xs text-white/70">{freq.description}</div>
            </button>
          ))}
        </div>

        <div className="mt-6 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
          <p className="text-sm text-purple-200 text-center">
            🎧 Use headphones for the best experience. Start with low volume and adjust as needed.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HealingFrequencyGenerator;