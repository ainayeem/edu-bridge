"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: () => Promise<void>;
  title: string;
  description: string;
  actionText: string;
  confirmButtonText: string;
}

const ConfirmDialog: React.FC<ModalProps> = ({
  isOpen,
  onOpenChange,
  onConfirm,
  title,
  description,
  actionText,
  confirmButtonText,
}) => {
  const handleConfirm = async () => {
    await onConfirm();
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[360px] md:max-w-md rounded-lg border-2 border-indigo-700/50 bg-gradient-to-bl from-indigo-700/0.5 to-indigo-700/0.5">
        <DialogHeader>
          <DialogTitle className="text-indigo">{title}</DialogTitle>
          <DialogDescription>
            {description}{" "}
            <span className="font-semibold text-indigo mx-1">{actionText}</span>
            ? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex justify-between gap-2">
          <Button
            size={"sm"}
            variant="outline"
            className="text-xs"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            size={"sm"}
            className="text-xs"
            variant="destructive"
            onClick={handleConfirm}
          >
            {confirmButtonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDialog;
