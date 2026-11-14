import SubjectIcon from '@/components/SubjectIcon';
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { subjects } from "@/data/courses";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type SubjectPickerDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
};

export default function SubjectPickerDialog({
  open,
  onOpenChange,
  title = "What do you want to learn?",
}: SubjectPickerDialogProps) {
  const navigate = useNavigate();

  const handlePick = (subjectId: string) => {
    onOpenChange(false);
    navigate(`/subject/${subjectId}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-xl md:text-2xl">{title}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-3 sm:grid-cols-2">
          {subjects.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handlePick(s.id)}
              className={cn(
                "group rounded-2xl border bg-card text-card-foreground",
                "p-4 text-left transition-all",
                "hover-card-lift hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl leading-none"><SubjectIcon icon={s.icon} /></div>
                <div className="min-w-0">
                  <div className="font-semibold group-hover:text-primary transition-colors">
                    {s.name}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1 line-clamp-2">{s.description}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
