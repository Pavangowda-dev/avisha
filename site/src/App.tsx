import { useCallback, useEffect, useState } from 'react';
import { Scene } from './components/Scene/Scene';
import { Television } from './components/Television/Television';
import { useChannel } from './hooks/useChannel';
import { useReducedMotion } from './hooks/useReducedMotion';
import { sound } from './lib/sound';

const SOUND_KEY = 'avisha:sound';

export default function App() {
  const reducedMotion = useReducedMotion();
  // muted by default; a visitor who turned sound on before gets it back after mount
  const [soundOn, setSoundOn] = useState(false);
  useEffect(() => {
    try {
      if (localStorage.getItem(SOUND_KEY) === 'on') setSoundOn(true);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const tv = useChannel({ reducedMotion, soundOn });

  // start the idle life of the set (grain, flicker, antenna sway) once it's on
  const warmedUp = tv.power === 'on';
  useEffect(() => {
    if (warmedUp) document.documentElement.style.setProperty('--idle-play', 'running');
  }, [warmedUp]);

  const toggleSound = useCallback(() => {
    setSoundOn((on) => {
      const next = !on;
      try {
        localStorage.setItem(SOUND_KEY, next ? 'on' : 'off');
      } catch {
        /* private mode: fine, just don't remember */
      }
      if (next) sound.click();
      return next;
    });
  }, []);

  return (
    <Scene>
      <Television
        power={tv.power}
        selected={tv.selected}
        shown={tv.shown}
        switching={tv.switching}
        readout={tv.readout}
        reducedMotion={reducedMotion}
        soundOn={soundOn}
        onTune={tv.tune}
        onPower={tv.togglePower}
        onSound={toggleSound}
      />
    </Scene>
  );
}
