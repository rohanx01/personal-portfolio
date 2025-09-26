// src/components/KeyboardControls.tsx
'use client';
import { useEffect } from 'react';
import { useControls } from '@/stores/useControls';

// A map to connect keyboard keys to control actions.
// We let TypeScript infer the type here, which is simpler and avoids the error.
const keyMap = {
  ArrowUp: 'forward',
  ArrowDown: 'backward',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'forward',
  s: 'backward',
  a: 'left',
  d: 'right',
};

export const KeyboardControls = () => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Find the action corresponding to the pressed key
      const action = keyMap[event.key as keyof typeof keyMap];
      if (action) {
        useControls.setState({ [action]: true });
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      // Find the action corresponding to the released key
      const action = keyMap[event.key as keyof typeof keyMap];
      if (action) {
        useControls.setState({ [action]: false });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Cleanup function to remove event listeners when the component is unmounted
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []); // The empty dependency array ensures this effect runs only once

  return null; // This component does not render any visible elements
};