import React from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useAudioPlayer } from '../../context/AudioContext';
import { useLanguage } from '../../context/LanguageContext';
import { WEDDING_DATA } from '../../data/weddingData';

export const MusicPlayer: React.FC = () => {
  const { isPlaying, isMuted, audioAvailable, togglePlay, toggleMute } = useAudioPlayer();
  const { t, pick } = useLanguage();

  return (
    <div
      className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 flex items-center gap-1.5 rounded-full bg-[#340307]/95 border border-[#D4AF37]/65 px-2 py-1.5 sm:px-2.5 text-[#FDF8EE] shadow-lg backdrop-blur-xs"
      role="region"
      aria-label="Wedding music controls"
    >
      <span
        className="hidden sm:flex items-center justify-center w-7 h-7 rounded-full bg-[#D4AF37]/15 text-[#F6E39C]"
        title={!audioAvailable ? t.audio.unavailableHint : pick(WEDDING_DATA.audio.title)}
      >
        <Music className={`w-3.5 h-3.5 ${isPlaying && !isMuted ? 'animate-pulse' : ''}`} />
      </span>

      <span className="hidden md:inline-block text-xs text-[#F6E39C] pr-1 max-w-[140px] truncate">
        {audioAvailable ? pick(WEDDING_DATA.audio.title) : t.audio.unavailableHint}
      </span>

      <button
        type="button"
        onClick={() => void togglePlay()}
        aria-label={isPlaying ? t.audio.pause : t.audio.play}
        title={!audioAvailable ? t.audio.unavailableHint : isPlaying ? t.audio.pause : t.audio.play}
        className="flex items-center justify-center w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-[#D4AF37] text-[#320307] hover:bg-[#F6E39C] transition-colors cursor-pointer"
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
      </button>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? t.audio.unmute : t.audio.mute}
        title={isMuted ? t.audio.unmute : t.audio.mute}
        className="flex items-center justify-center w-9 h-9 sm:w-8 sm:h-8 rounded-full border border-[#D4AF37]/40 text-[#F6E39C] hover:bg-[#D4AF37]/15 transition-colors cursor-pointer"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      </button>
    </div>
  );
};
