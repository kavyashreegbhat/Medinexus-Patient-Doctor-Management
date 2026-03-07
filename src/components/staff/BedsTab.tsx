import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Bed } from "@/hooks/useStaffData";
import { Edit, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { handleNameInput } from "@/lib/validation";

interface BedsTabProps {
  beds: Bed[];
  userId: string;
  refetch: () => void;
}

export const BedsTab = ({ beds, userId, refetch }: BedsTabProps) => {
  const [formData, setFormData] = useState({
    bed_id: "",
    serial_number: "",
    bed_type: "",
    department: "",
    status: "Available",
    patient_name: "",
  });
  const [editBed, setEditBed] = useState<Bed | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase.from("beds").insert({
      staff_user_id: userId,
      bed_id: formData.bed_id,
      serial_number: formData.serial_number,
      bed_type: formData.bed_type,
      department: formData.department,
      status: formData.status,
      patient_name: formData.status === "Occupied" ? formData.patient_name : null,
    });

    if (error) {
      toast({ title: "Error", description: "Failed to add bed", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Bed added successfully" });
      setFormData({
        bed_id: "",
        serial_number: "",
        bed_type: "",
        department: "",
        status: "Available",
        patient_name: "",
      });
      refetch();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("beds").delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: "Failed to delete bed", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Bed deleted successfully" });
      refetch();
    }
  };

  const handleUpdate = async () => {
    if (!editBed) return;

    const { error } = await supabase
      .from("beds")
      .update({
        bed_id: editBed.bed_id,
        serial_number: editBed.serial_number,
        bed_type: editBed.bed_type,
        department: editBed.department,
        status: editBed.status,
        patient_name: editBed.status === "Occupied" ? editBed.patient_name : null,
      })
      .eq("id", editBed.id);

    if (error) {
      toast({ title: "Error", description: "Failed to update bed", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Bed updated successfully" });
      setEditBed(null);
      refetch();
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-2xl font-semibold mb-4">Add Bed</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Bed ID</Label>
              <Input
                required
                value={formData.bed_id}
                onChange={(e) => setFormData({ ...formData, bed_id: e.target.value })}
              />
            </div>
            <div>
              <Label>Serial Number</Label>
              <Input
                required
                value={formData.serial_number}
                onChange={(e) => setFormData({ ...formData, serial_number: e.target.value })}
              />
            </div>
            <div>
              <Label>Bed Type</Label>
              <Input
                required
                value={formData.bed_type}
                onChange={(e) => setFormData({ ...formData, bed_type: e.target.value })}
              />
            </div>
            <div>
              <Label>Department</Label>
              <Input
                required
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              />
            </div>
            <div>
              <Label>Status</Label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Occupied">Occupied</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {formData.status === "Occupied" && (
              <div>
                <Label>Patient Name (if occupied)</Label>
                <Input
                  value={formData.patient_name}
                  onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
                  onKeyPress={handleNameInput}
                  required
                />
              </div>
            )}
          </div>

          <Button type="submit" className="w-full">+ Add Bed</Button>
        </form>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-2xl font-semibold mb-4">Bed Status</h2>
        <div className="space-y-3">
          {beds.map((bed) => (
            <div
              key={bed.id}
              className={cn(
                "flex items-center justify-between p-4 rounded-lg border",
                bed.status === "Available" ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30"
              )}
            >
              <div>
                <h3 className="font-semibold">{bed.bed_id} (#{bed.serial_number})</h3>
                <p className="text-sm text-muted-foreground">
                  {bed.bed_type} | {bed.department} | {bed.status}
                </p>
                {bed.patient_name && (
                  <p className="text-sm text-muted-foreground">Patient: {bed.patient_name}</p>
                )}
              </div>
              <div className="flex gap-2">
                <Button size="icon" variant="ghost" onClick={() => setEditBed(bed)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-destructive"
                  onClick={() => handleDelete(bed.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editBed} onOpenChange={() => setEditBed(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Update Bed</DialogTitle>
          </DialogHeader>
          {editBed && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Bed ID</Label>
                  <Input
                    value={editBed.bed_id}
                    onChange={(e) => setEditBed({ ...editBed, bed_id: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Serial Number</Label>
                  <Input
                    value={editBed.serial_number}
                    onChange={(e) => setEditBed({ ...editBed, serial_number: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Bed Type</Label>
                  <Input
                    value={editBed.bed_type}
                    onChange={(e) => setEditBed({ ...editBed, bed_type: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Department</Label>
                  <Input
                    value={editBed.department}
                    onChange={(e) => setEditBed({ ...editBed, department: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select value={editBed.status} onValueChange={(value) => setEditBed({ ...editBed, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Available">Available</SelectItem>
                      <SelectItem value="Occupied">Occupied</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {editBed.status === "Occupied" && (
                  <div>
                    <Label>Patient Name</Label>
                    <Input
                      value={editBed.patient_name || ""}
                      onChange={(e) => setEditBed({ ...editBed, patient_name: e.target.value })}
                      onKeyPress={handleNameInput}
                    />
                  </div>
                )}
              </div>
              <Button onClick={handleUpdate} className="w-full">Save Changes</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
