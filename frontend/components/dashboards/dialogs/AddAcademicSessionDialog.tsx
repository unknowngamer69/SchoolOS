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
import { useDialogContext } from "@/contexts/DialogProvider";
import React from "react";

export default function AddAcademicSessionDialog() {
  const { openCreateAcademicSessionModal, setOpenCreateAcademicSessionModal } =
    useDialogContext();

  return (
    <Dialog
      open={openCreateAcademicSessionModal}
      onOpenChange={(open) => setOpenCreateAcademicSessionModal(open)}
    >
      <form>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Academic Session</DialogTitle>
            <DialogDescription>
              Create a new school academic year calendar for Apex Royal College.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel>Session Name</FieldLabel>
              <Input type="text" placeholder="e.g 2025/2026" required />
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
            <DialogClose render={<Button type="button"  variant={"outline"}>Cancel</Button>} />
            <Button type="submit">Create Academic session</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
