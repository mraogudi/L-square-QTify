import React, { useEffect, useRef, useState } from "react";
import styles from "./MusicPlayer.module.css";

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function MusicPlayer({ song }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);
  const noteIntervalRef = useRef(null);
  const prevSongIdRef = useRef(null);

  const durationSeconds = song?.durationInMs
    ? Math.max(1, Math.floor(song.durationInMs / 1000))
    : 210;

  const stopAudio = () => {
    if (noteIntervalRef.current) {
      clearInterval(noteIntervalRef.current);
      noteIntervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  const playMelodyNote = (ctx, step) => {
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    const freq = scale[step % scale.length];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.48);
  };

  useEffect(() => {
    setCurrentTime(0);
    if (song && prevSongIdRef.current !== null && prevSongIdRef.current !== song.id) {
      setIsPlaying(true);
    }
    prevSongIdRef.current = song?.id ?? null;
  }, [song]);

  useEffect(() => {
    if (!isPlaying) {
      stopAudio();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    let step = 0;
    if (AudioContextClass) {
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;
      playMelodyNote(ctx, step++);
      noteIntervalRef.current = setInterval(() => {
        if (audioCtxRef.current) {
          playMelodyNote(audioCtxRef.current, step++);
        }
      }, 500);
    }

    intervalRef.current = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 1 >= durationSeconds) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      stopAudio();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, durationSeconds]);

  if (!song) return null;

  const progressPercent = Math.min(100, (currentTime / durationSeconds) * 100);

  return (
    <div className={styles.playerBar}>
      <div className={styles.songInfo}>
        <img src={song.image} alt={song.title} className={styles.cover} />
        <div className={styles.meta}>
          <p className={styles.songTitle}>{song.title}</p>
          <p className={styles.albumName}>
            {(song.artists || []).join(", ") || "QTify"}
          </p>
        </div>
      </div>

      <div className={styles.controlsWrapper}>
        <button
          type="button"
          className={styles.playButton}
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? "Pause song" : "Play song"}
        >
          {isPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#121212">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#121212">
              <path d="M8 5.14v14l11-7-11-7z" />
            </svg>
          )}
        </button>

        <div className={styles.progressRow}>
          <span className={styles.time}>{formatTime(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={durationSeconds}
            value={currentTime}
            onChange={(e) => setCurrentTime(Number(e.target.value))}
            className={styles.slider}
            style={{
              background: `linear-gradient(to right, #34c94b ${progressPercent}%, #ffffff ${progressPercent}%)`,
            }}
            aria-label="Song progress"
          />
          <span className={styles.time}>{formatTime(durationSeconds)}</span>
        </div>
      </div>

      <div className={styles.spacer} />
    </div>
  );
}

export default MusicPlayer;
