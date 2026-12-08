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

export default function AddClassroomDialog() {
  const { openCreateClassRoomModal, setOpenCreateClassRoomModal } =
    useDialogContext();
  const {} = useAcademicSessionStore();

  return (
    <Dialog
      open={openCreateClassRoomModal}
      onOpenChange={(open) => setOpenCreateClassRoomModal(open)}
    >
      <form>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Classroom Arm</DialogTitle>
            <DialogDescription>
              Combine a class level and arm, assign a form master, and define
              classroom capacity.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel>Class Level</FieldLabel>
                <Select>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem>JSS 1</SelectItem>
                    <SelectItem>JSS 2</SelectItem>
                    <SelectItem>JSS 3</SelectItem>
                    <SelectItem>SSS 1</SelectItem>
                    <SelectItem>SSS 2</SelectItem>
                    <SelectItem>SSS 3</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Arm</FieldLabel>
                <Select>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem>Gold</SelectItem>
                    <SelectItem>Silver</SelectItem>
                    <SelectItem>Diamond</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <Field>
              <FieldLabel>Class / Form Teacher</FieldLabel>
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
              <FieldLabel>Seat Capacity (Students)</FieldLabel>
              <Input type="number" placeholder="e.g 30" />
            </Field>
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
