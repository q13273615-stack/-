import { useState, useRef, useEffect } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';

// Free ambient music from public domain / CC0
// Using a loopable ambient track from freesound.org or similar
const MUSIC_URL =
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.loop = true;
    }
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !muted;
    setMuted(!muted);
  };

  const handleVolume = (e) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
  };

  return (
    <>
      <audio ref={audioRef} src={MUSIC_URL} preload="none" />

      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        {/* Expanded controls */}
        {expanded && (
          <div className="bg-bg-card border border-border rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl fade-in">
            <Music size={14} className="text-accent shrink-0" />
            <span className="text-text-secondary text-xs font-sans w-16 truncate">氛圍音樂</span>
            <button
              onClick={toggleMute}
              className="text-text-secondary hover:text-accent transition-colors"
              aria-label={muted ? '取消靜音' : '靜音'}
            >
              {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolume}
              className="w-20 h-1 cursor-pointer"
            style={{ accentColor: '#c39070' }}
              aria-label="音量"
            />
          </div>
        )}

        {/* Play button */}
        <button
          onClick={() => {
            togglePlay();
            setExpanded(true);
          }}
          onContextMenu={(e) => {
            e.preventDefault();
            setExpanded(!expanded);
          }}
          title="播放/暫停氛圍音樂（右鍵展開控制）"
          className={`w-11 h-11 rounded-full border shadow-xl flex items-center justify-center transition-all duration-300 ${
            playing
              ? 'bg-accent border-accent text-bg-primary'
              : 'bg-bg-card border-border text-text-secondary hover:border-accent/50 hover:text-accent'
          }`}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </>
  );
}
