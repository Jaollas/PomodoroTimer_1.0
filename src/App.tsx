import React from 'react';
import { useTimer, Durations } from './hooks/useTimer';
import TimerDisplay from './components/TimerDisplay';
import TimerControls from './components/TimerControls';
import ModeSelector from './components/ModeSelector';
import SettingsPanel from './components/SettingsPanel';
import './index.css';

const DEFAULT_DURATIONS: Durations = {
  focus: 25,
  shortBreak: 5,
  longBreak: 15,
};

const App: React.FC = () => {
  const {
    timeRemaining,
    mode,
    isRunning,
    isPaused,
    durations,
    start,
    pause,
    reset,
    setMode,
    updateDurations,
  } = useTimer(DEFAULT_DURATIONS);

  return (
    <div className={`app-container mode-${mode}`}>
      <header>
        <h1>Timer Pomodoro</h1>
      </header>

      <main>
        <div className="timer-card">
          <ModeSelector currentMode={mode} setMode={setMode} />

          <TimerDisplay timeRemaining={timeRemaining} mode={mode} />

          <TimerControls
            isRunning={isRunning}
            isPaused={isPaused}
            start={start}
            pause={pause}
            reset={reset}
          />
        </div>

        <SettingsPanel
          durations={durations}
          updateDurations={updateDurations}
        />
      </main>
    </div>
  );
}

export default App;
