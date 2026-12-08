import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDialogContext } from "@/contexts/DialogProvider";
import { useAcademicSessionStore } from "@/stores/academicSessions.store";
import React from "react";

export default function AddAcademicTermDialog() {
  const { openCreateAcademicTermModal, setOpenCreateAcademicTermModal } =
    useDialogContext();
  const {} = useAcademicSessionStore();

  return (
    <Dialog
      open={openCreateAcademicTermModal}
      onOpenChange={(open) => setOpenCreateAcademicTermModal(open)}
    >
      <form>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Academic Term</DialogTitle>
            <DialogDescription>
              Define dates and resumption periods for a term within a session.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel>Academic Session</FieldLabel>
              <Select>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem>Academic Session 2023/2024</SelectItem>
                  <SelectItem>Academic Session 2024/2025</SelectItem>
                  <SelectItem>Academic Session 2025/2026</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel>Term Name</FieldLabel>
              <Select>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem>First Term</SelectItem>
                  <SelectItem>Second Term</SelectItem>
                  <SelectItem>Third Term</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel>Start Date</FieldLabel>
                <Input type="date" required />
              </Field>
              <Field>
                <FieldLabel>End Date</FieldLabel>
                <Input type="date" required />
              </Field>
            </div>
            <Field orientation="horizontal">
              <Checkbox />
              <FieldLabel>Set immediately as current active session</FieldLabel>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose
              render={
                <Button type="button" variant={"outline"}>
                  Cancel
                </Button>
              }
            />
            <Button type="submit">Add Term</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
