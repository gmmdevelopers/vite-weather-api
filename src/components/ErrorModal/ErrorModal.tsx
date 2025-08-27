import React from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ErrorModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message: string;
  details?: string;
  actionButton?: {
    text: string;
    onClick: () => void;
  };
}

const ErrorModal: React.FC<ErrorModalProps> = ({
  isOpen,
  onClose,
  title = "Error",
  message,
  details,
  actionButton,
}) => (
  <Dialog open={isOpen} onOpenChange={onClose}>
    <DialogContent>
      <div className="flex flex-col items-center p-6">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <AlertCircle className="h-10 w-10 text-red-600" />
        </div>

        <DialogHeader className="text-center">
          <DialogTitle className="text-xl font-semibold text-gray-900">
            {title}
          </DialogTitle>
          <DialogDescription className="mt-2 text-gray-600">
            {message}
          </DialogDescription>
        </DialogHeader>

        {details && (
          <div className="mt-4 w-full rounded-md bg-gray-50 p-3">
            <p className="text-sm break-words text-gray-500">{details}</p>
          </div>
        )}

        <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
          {actionButton && (
            <Button
              onClick={actionButton.onClick}
              className="flex-1 hover:bg-red-700"
            >
              {actionButton.text}
            </Button>
          )}
          <div className="flex w-full flex-wrap items-center gap-2 md:flex-row">
            <Button onClick={onClose} className="flex-1 hover:bg-gray-50">
              Cerrar
            </Button>
          </div>
        </div>
      </div>
    </DialogContent>
  </Dialog>
);

export default ErrorModal;
