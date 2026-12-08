"use client";
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type DialogContextValue = {
  openCreateAcademicSessionModal: boolean;
  setOpenCreateAcademicSessionModal: (open: boolean) => void;
  openCreateAcademicTermModal: boolean;
  setOpenCreateAcademicTermModal: (open: boolean) => void;
  openCreateClassRoomModal: boolean;
  setOpenCreateClassRoomModal: (open: boolean) => void;
};

const DialogContext = createContext<DialogContextValue | null>(null);

export const useDialogContext = () => {
  const ctx = useContext(DialogContext);
  if (!ctx) {
    throw new Error("useDialogContext must be used within DialogProvider");
  }
  return ctx;
};

const DialogProvider = ({ children }: { children: ReactNode }) => {
  const [openCreateAcademicSessionModal, setOpenCreateAcademicSessionModal] =
    useState(false);
  const [openCreateAcademicTermModal, setOpenCreateAcademicTermModal] =
    useState(false);
  const [openCreateClassRoomModal, setOpenCreateClassRoomModal] =
    useState(false);

  return (
    <DialogContext.Provider
      value={{
        openCreateAcademicSessionModal,
        setOpenCreateAcademicSessionModal,
        openCreateAcademicTermModal,
        setOpenCreateAcademicTermModal,
        openCreateClassRoomModal,
        setOpenCreateClassRoomModal,
      }}
    >
      {children}
    </DialogContext.Provider>
  );
};

export default DialogProvider;
