import { AcademicSessionResponseDto } from "@/lib/api";
import { create } from "zustand";

interface AcademicSessionStore {
  academicSessions: AcademicSessionResponseDto[];
  setAcademicSessions: (models: AcademicSessionResponseDto[]) => void;
  updateAcademicSession: (
    id: string,
    session: Partial<AcademicSessionResponseDto>,
  ) => void;
  deleteAcademicSession: (id: string) => void;
}

export const useAcademicSessionStore = create<AcademicSessionStore>()(
  (set) => ({
    academicSessions: [],
    setAcademicSessions: (session) => set({ academicSessions: session }),
    updateAcademicSession: (id, session) =>
      set((state) => ({
        academicSessions: state.academicSessions.map((s) =>
          s.id === id ? { ...s, ...session } : s,
        ),
      })),
    deleteAcademicSession: (id) =>
      set((state) => ({
        academicSessions: state.academicSessions.filter((s) => s.id !== id),
      })),
  }),
);
