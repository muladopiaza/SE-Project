import React from 'react';
import { useGameStore } from './state/useGameStore';
import { StartScreen } from './components/screens/StartScreen';
import { BuildScreen } from './components/screens/BuildScreen';
import { ChallengeScreen } from './components/screens/ChallengeScreen';
import { ResultScreen } from './components/screens/ResultScreen';

export default function App() {
  const screen = useGameStore((state) => state.screen);

  switch (screen) {
    case 'build':
      return <BuildScreen />;
    case 'challenge':
      return <ChallengeScreen />;
    case 'result':
      return <ResultScreen />;
    case 'start':
    default:
      return <StartScreen />;
  }
}