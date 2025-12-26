import { useRef, useEffect, useState, useCallback } from 'react';

export const useAudioAnalyzer = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [trackName, setTrackName] = useState('No track loaded');

  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      // Инициализация контекста (нужна после первого клика пользователя)
      const AudioContextClass = window.AudioContext || ((window as unknown) as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const context = new AudioContextClass();
      const analyzer = context.createAnalyser();
      
      // Настройки анализатора для визуализации
      analyzer.fftSize = 256; 
      
      if (audioRef.current) {
        const source = context.createMediaElementSource(audioRef.current);
        source.connect(analyzer);
        analyzer.connect(context.destination);
        
        audioContextRef.current = context;
        analyzerRef.current = analyzer;
        sourceRef.current = source;
      }
    }
  }, []);

  const togglePlay = useCallback(() => {
    initAudio();
    if (audioRef.current?.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
  }, [initAudio]);

  const loadTrack = useCallback((url: string, name: string = 'Unknown') => {
    if (audioRef.current) {
      audioRef.current.src = url;
      setTrackName(name);
      setCurrentTime(0);
    }
  }, []);

  // Обновляем время воспроизведения
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  }, []);

  return {
    audioRef,
    analyzerRef,
    isPlaying,
    togglePlay,
    loadTrack,
    duration,
    currentTime,
    trackName,
    seek,
  };
};
