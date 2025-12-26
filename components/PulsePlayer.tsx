'use client';
import { useRef, useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAudioAnalyzer } from '@/hooks/useAudioAnalyzer';
import { Visualizer } from '@/components/Visualizer';

export const PulsePlayer = () => {
  const {
    audioRef,
    analyzerRef,
    isPlaying,
    togglePlay,
    loadTrack,
    duration,
    currentTime,
    trackName,
    seek,
  } = useAudioAnalyzer();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [analyzer, setAnalyzer] = useState<AnalyserNode | null>(null);

  // Обновляем analyzer когда он готов
  useEffect(() => {
    setAnalyzer(analyzerRef.current);
  }, [analyzerRef]);

  // Обработка Drag & Drop
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('audio/')) {
        const url = URL.createObjectURL(file);
        const fileName = file.name.replace(/\.[^/.]+$/, ''); // Удаляем расширение
        loadTrack(url, fileName);
      }
    }
  }, [loadTrack]);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && file.type.startsWith('audio/')) {
        const url = URL.createObjectURL(file);
        const fileName = file.name.replace(/\.[^/.]+$/, '');
        loadTrack(url, fileName);
      }
    },
    [loadTrack]
  );

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      {/* Основной контейнер плеера */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative w-full max-w-2xl bg-white transition-all ${
          isDragOver ? 'bg-black' : ''
        }`}
      >
        {/* Скрытый input для файлов */}
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        {/* Заголовок с номером в стиле Fig X: */}
        <div className="mb-12">
          <div className="text-6xl font-black leading-none mb-2">1.</div>
          <div className="text-xs font-bold uppercase tracking-widest mb-8">PLAYER</div>
        </div>

        {/* Информация о треке */}
        <div className="mb-12 border-t-4 border-black pt-6">
          <motion.h2
            key={trackName}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-4xl font-black mb-4 uppercase tracking-tighter leading-tight"
          >
            {trackName || 'NO TRACK LOADED'}
          </motion.h2>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest">
            <span>{formatTime(currentTime)}</span>
            <span>/</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Визуализатор с меткой */}
        <div className="mb-12">
          <div className="text-xs font-bold uppercase tracking-widest mb-2">Fig 2: Waveform</div>
          <div className="border-4 border-black bg-white">
            <Visualizer analyzer={analyzer} isPlaying={isPlaying} />
          </div>
        </div>

        {/* Таймлайн */}
        <div className="mb-12">
          <div className="text-xs font-bold uppercase tracking-widest mb-2">Progress</div>
          <div className="relative h-12 border-4 border-black bg-white">
            <div
              className="absolute top-0 left-0 h-full bg-black"
              style={{ width: `${progress}%` }}
            />
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={(e) => seek(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Кнопки управления */}
        <div className="flex items-start gap-6 border-t-4 border-black pt-6">
          {/* Кнопка загрузки */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="group relative border-4 border-black bg-white px-6 py-3 hover:bg-black hover:text-white transition-all"
          >
            <div className="text-sm font-black uppercase tracking-wider">Load</div>
          </button>

          {/* Основная кнопка play/pause */}
          <button
            onClick={togglePlay}
            className="border-4 border-black bg-black text-white px-8 py-3 hover:bg-white hover:text-black transition-all"
          >
            <div className="text-sm font-black uppercase tracking-wider">
              {isPlaying ? 'Pause' : 'Play'}
            </div>
          </button>

          {/* Кнопка перезагрузки */}
          <button
            onClick={() => {
              if (audioRef.current) {
                audioRef.current.currentTime = 0;
              }
            }}
            className="border-4 border-black bg-white px-6 py-3 hover:bg-black hover:text-white transition-all"
          >
            <div className="text-sm font-black uppercase tracking-wider">Reset</div>
          </button>
        </div>

        {/* Статус Drag & Drop */}
        {isDragOver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 border-8 border-black bg-white flex items-center justify-center"
          >
            <motion.p
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-black font-black text-3xl uppercase tracking-wider"
            >
              DROP FILE
            </motion.p>
          </motion.div>
        )}

        {/* Скрытый audio элемент */}
        <audio ref={audioRef} crossOrigin="anonymous" />
      </motion.div>
    </div>
  );
};
