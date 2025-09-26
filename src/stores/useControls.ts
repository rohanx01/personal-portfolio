// src/stores/useControls.ts
import { create } from 'zustand';

type ControlsState = {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
};

export const useControls = create<ControlsState>(() => ({
  forward: false,
  backward: false,
  left: false,
  right: false,
}));