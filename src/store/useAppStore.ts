import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ActionEvent } from '../types.ts';

const RETIRED_GEMINI_MODELS = new Set([
  'gemini-4-argon',
  'gemini-2.0-flash',
  'gemini-2.5-flash',
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-pro-preview',
  'gemini-3.1-flash-lite',
  'gemini-2.5-flash-lite',
]);
const RETIRED_CLAUDE_MODELS = new Set([
  'claude-3-5-sonnet-20241022',
  'claude-3-5-haiku-20241022',
  'claude-opus-4-1',
  'claude-sonnet-4-5',
  'claude-haiku-4-5',
]);

interface AppState {
  isRecording: boolean;
  currentRoute: 'dashboard' | 'setup' | 'recording' | 'review' | 'settings';
  actions: ActionEvent[];
  videoPath: string | null;
  selectedSourceId: string | null;
  defaultModel: string;
  judgeModel: string;
  useRag: boolean;
  generationStep: string | null;
  kbCount: number;
  audioEnabled: boolean;
  videoEnabled: boolean;
  setRoute: (route: 'dashboard' | 'setup' | 'recording' | 'review' | 'settings') => void;
  setRecording: (status: boolean) => void;
  addAction: (action: ActionEvent) => void;
  setVideoPath: (path: string) => void;
  setSelectedSource: (id: string | null) => void;
  setDefaultModel: (model: string) => void;
  setJudgeModel: (model: string) => void;
  setUseRag: (enabled: boolean) => void;
  setGenerationStep: (step: string | null) => void;
  setKbCount: (count: number) => void;
  setAudioEnabled: (enabled: boolean) => void;
  setVideoEnabled: (enabled: boolean) => void;
  clearActions: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isRecording: false,
      currentRoute: 'dashboard',
      actions: [],
      videoPath: null,
      selectedSourceId: null,
      defaultModel: 'gemini-3.8-flash',
      judgeModel: 'gemini-3.8-flash',
      useRag: false,
      generationStep: null,
      kbCount: 0,
      audioEnabled: true,
      videoEnabled: true,
      setRoute: (route) => set({ currentRoute: route }),
      setRecording: (status) => set({ isRecording: status }),
      addAction: (action) => set((state) => ({ actions: [...state.actions, action] })),
      setVideoPath: (path) => set({ videoPath: path }),
      setSelectedSource: (id) => set({ selectedSourceId: id }),
      setDefaultModel: (model) => set({ defaultModel: model }),
      setJudgeModel: (model) => set({ judgeModel: model }),
      setUseRag: (enabled) => set({ useRag: enabled }),
      setGenerationStep: (step) => set({ generationStep: step }),
      setKbCount: (count) => set({ kbCount: count }),
      setAudioEnabled: (enabled) => set({ audioEnabled: enabled }),
      setVideoEnabled: (enabled) => set({ videoEnabled: enabled }),
      clearActions: () => set({ actions: [] })
    }),
    {
      name: 'testforge-app-store',
      partialize: (state) => ({
        defaultModel: state.defaultModel,
        judgeModel: state.judgeModel,
        useRag: state.useRag,
      }),
      version: 2,
      migrate: (persistedState) => {
        const persisted = persistedState as Partial<AppState>;
        const migrateModel = (model: string | undefined) => {
          if (RETIRED_GEMINI_MODELS.has(model ?? '')) return 'gemini-3.8-flash';
          if (RETIRED_CLAUDE_MODELS.has(model ?? '')) return 'claude-sonnet-5-5';
          return model ?? 'gemini-3.8-flash';
        };
        return {
          defaultModel: migrateModel(persisted.defaultModel),
          judgeModel: migrateModel(persisted.judgeModel),
          useRag: persisted.useRag ?? false,
        };
      },
    }
  )
);


