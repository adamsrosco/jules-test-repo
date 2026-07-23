import { create } from 'zustand';

export const useStore = create((set) => ({
  currentFloor: 0,
  setCurrentFloor: (floor) => set({ currentFloor: floor }),

  // Interactive device states
  devices: {
    server1: true,
    server2: false,
    casinoMonitor: true,
    hackerLaptop: false,
    macBook: true,
    ipad: false,
    oscilloscope: true,
    solderingIron: false,
  },
  toggleDevice: (deviceId) => set((state) => ({
    devices: {
      ...state.devices,
      [deviceId]: !state.devices[deviceId]
    }
  })),

  audioEnabled: false,
  setAudioEnabled: (enabled) => set({ audioEnabled: enabled })
}));
