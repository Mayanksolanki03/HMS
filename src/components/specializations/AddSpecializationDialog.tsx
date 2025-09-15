import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface AddSpecializationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AddSpecializationDialog = ({ open, onOpenChange }: AddSpecializationDialogProps) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    department: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.description || !formData.department) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Here you would typically save to your backend
    console.log("Saving specialization:", formData);
    toast.success("Specialization added successfully");
    
    // Reset form and close dialog
    setFormData({ name: "", description: "", department: "" });
    onOpenChange(false);
  };

  const handleCancel = () => {
    setFormData({ name: "", description: "", department: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Add New Specialization</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Create a new medical specialization for your clinic.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Specialization Name</Label>
            <Input
              id="name"
              placeholder="Enter specialization name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Enter description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="department">Department</Label>
            <Input
              id="department"
              placeholder="Enter department"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleCancel}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1"
            >
              Save Specialization
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};