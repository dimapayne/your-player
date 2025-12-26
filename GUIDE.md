# PulsePlayer - Аудиоплеер с Web Audio API

## 🎵 Что было создано

Полнофункциональный аудиоплеер с красивыми эффектами:

### 📁 Структура проекта

```
your-player/
├── app/
│   ├── globals.css          # Глобальные стили
│   ├── layout.tsx           # Layout приложения
│   └── page.tsx             # Главная страница (PulsePlayer)
├── components/
│   ├── PulsePlayer.tsx      # Основной компонент плеера
│   └── Visualizer.tsx       # Canvas визуализатор
├── hooks/
│   └── useAudioAnalyzer.ts  # Хук для работы с Web Audio API
└── public/
```

## ✨ Функции

### 1. **Хук `useAudioAnalyzer`** (`hooks/useAudioAnalyzer.ts`)

- ✅ Управление Web Audio Context
- ✅ Создание AnalyserNode для частотного анализа
- ✅ Контроль воспроизведения (play/pause)
- ✅ Загрузка треков по URL
- ✅ Отслеживание текущего времени и длительности
- ✅ Функция seek для перемотки

### 2. **Компонент Visualizer** (`components/Visualizer.tsx`)

- 🌟 Стильный неоновый эффект (Electric Blue)
- 📊 Симметричные бары, расходящиеся от центра
- ✨ Glow эффект (свечение)
- 🎨 Динамический градиент
- 🔄 Animation frame для плавной анимации
- 📱 Адаптивный размер canvas

### 3. **Компонент PulsePlayer** (`components/PulsePlayer.tsx`)

- 🎨 **Glassmorphism дизайн** - полупрозрачный фон с blur эффектом
- 🎼 **Управление плеером**:
  - Play/Pause кнопка с анимацией
  - Загрузка трека (📁 кнопка)
  - Перезагрузка трека (🔄 кнопка)
- 📥 **Drag & Drop** - перетащите аудиофайл в плеер
- 📊 **Интерактивный таймлайн** с красивым неоновым слайдером
- 🎭 **Framer Motion анимации**:
  - Вращение обложки альбома
  - Пульсирующая play кнопка
  - Плавные переходы (scale, opacity, y-движение)
- 🌈 **Фоновые световые эффекты** - анимированные blur шары
- 📱 **Полностью адаптивный** под разные размеры экранов

## 🚀 Как использовать

### Запуск проекта

```bash
npm run dev
```

Перейти на `http://localhost:3000`

### Загрузка музыки

#### Способ 1: Перетащить файл

1. Перетащите MP3/WAV/OGG файл в область плеера
2. Плеер автоматически загрузит трек

#### Способ 2: Нажать на кнопку

1. Нажмите на кнопку 📁
2. Выберите аудиофайл из папки

#### Способ 3: URL (для программистов)

Можно модифицировать `PulsePlayer.tsx` для загрузки по URL:

```typescript
loadTrack("https://example.com/song.mp3", "Song Name");
```

### Управление плеером

- **▶ (Play/Pause)** - Начать/остановить воспроизведение
- **📁 (Upload)** - Загрузить новый трек
- **🔄 (Reset)** - Перемотать на начало трека
- **Слайдер** - Перемотка по треку

## 🎨 Особенности дизайна

### Glassmorphism эффект

- `backdrop-blur-2xl` - Мощный blur эффект фона
- `bg-white/5` - Полупрозрачный белый фон
- `border-white/10` - Тонкая полупрозрачная граница
- Hover эффект с увеличением непрозрачности

### Неоновая палитра (Electric Blue)

```
Primary: rgb(34, 197, 255)     // Cyan-400
Secondary: rgb(59, 130, 246)   // Blue-500
Accent: rgb(168, 85, 247)      // Purple-500
```

### Визуальные эффекты

- Glow свечение (box-shadow с blur)
- Gradient переходы
- Smooth анимации (Framer Motion)
- Pulse эффекты на фоне
- Плавное изменение цветов при hover

## 💻 Технический стек

- **Next.js 16** - React фреймворк
- **TypeScript** - Типобезопасность
- **Tailwind CSS** - Стили
- **Framer Motion** - Анимации
- **Web Audio API** - Работа со звуком
- **Canvas API** - Визуализация

## 🔧 Расширение функционала

### Добавить плейлист

```typescript
const [playlist, setPlaylist] = useState<Track[]>([]);

const loadNextTrack = () => {
  const nextTrack = playlist[currentIndex + 1];
  if (nextTrack) {
    loadTrack(nextTrack.url, nextTrack.name);
  }
};
```

### Добавить громкость

```typescript
const [volume, setVolume] = useState(1);

useEffect(() => {
  if (audioRef.current) {
    audioRef.current.volume = volume;
  }
}, [volume]);
```

### Кастомизировать визуализацию

Отредактируйте цвета и стиль в `Visualizer.tsx`:

```typescript
// Измените эти значения:
analyzer.fftSize = 512;              // Больше баров
ctx.shadowBlur = 20;                 // Сильнее glow
gradient.addColorStop(...);          // Другие цвета
```

## 📝 Заметки

- Плеер работает только с локальными файлами или CORS-доступными URL
- Web Audio API требует взаимодействия пользователя перед инициализацией
- Canvas адаптируется к размеру контейнера
- Все анимации оптимизированы для плавности

## 🎯 Дальнейшие улучшения

- [ ] Визуальный эффект спектрального анализа (FFT)
- [ ] Поддержка плейлистов
- [ ] Сохранение недавних треков в localStorage
- [ ] Темная/светлая тема
- [ ] Поддержка Spotify Web API
- [ ] 3D визуализация (Three.js)

---

**Создано с 💙 для любителей музыки и красивого кода!**
