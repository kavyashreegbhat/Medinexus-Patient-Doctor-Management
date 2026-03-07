import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Surgery } from "@/hooks/useStaffData";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { handleNameInput, handleNumberInput } from "@/lib/validation";

interface SurgeryTabProps {
  surgeries: Surgery[];
  userId: string;
  refetch: () => void;
}

export const SurgeryTab = ({ surgeries, userId, refetch }: SurgeryTabProps) => {
  const [formData, setFormData] = useState({
    patient_name: "",
    operation_type: "",
    doctor_name: "",
    surgery_date: "",
    surgery_time: "",
  });
  const [editingSurgery, setEditingSurgery] = useState<Surgery | null>(null);
  const [infoDialogOpen, setInfoDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase.from("surgeries").insert({
      staff_user_id: userId,
      patient_name: formData.patient_name,
      operation_type: formData.operation_type,
      doctor_name: formData.doctor_name,
      surgery_date: formData.surgery_date,
      surgery_time: formData.surgery_time,
      status: "Pending",
    });

    if (error) {
      toast({ title: "Error", description: "Failed to schedule surgery", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Surgery scheduled successfully" });
      setFormData({
        patient_name: "",
        operation_type: "",
        doctor_name: "",
        surgery_date: "",
        surgery_time: "",
      });
      refetch();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("surgeries").delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: "Failed to delete surgery", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Surgery deleted successfully" });
      refetch();
    }
  };

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from("surgeries")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      toast({ title: "Error", description: "Failed to update status", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Status updated successfully" });
      refetch();
    }
  };

  const handleUpdateInfo = async () => {
    if (!editingSurgery) return;

    const updateData: any = {};

    // Add patient info for Pending
    if (editingSurgery.status === "Pending") {
      updateData.patient_age = editingSurgery.patient_age;
      updateData.patient_blood_group = editingSurgery.patient_blood_group;
      updateData.patient_allergies = editingSurgery.patient_allergies;
      updateData.patient_disease = editingSurgery.patient_disease;
      updateData.patient_height = editingSurgery.patient_height;
      updateData.patient_weight = editingSurgery.patient_weight;
    }

    // Add pre-op info for Ongoing
    if (editingSurgery.status === "Ongoing") {
      updateData.pre_op_medications = editingSurgery.pre_op_medications;
      updateData.pre_op_fasting = editingSurgery.pre_op_fasting;
      updateData.pre_op_notes = editingSurgery.pre_op_notes;
    }

    // Add post-op info for Success
    if (editingSurgery.status === "Post-Op (Success)") {
      updateData.post_op_medications = editingSurgery.post_op_medications;
      updateData.post_op_bleeding = editingSurgery.post_op_bleeding;
      updateData.post_op_discharge = editingSurgery.post_op_discharge;
      updateData.post_op_wound_dressing = editingSurgery.post_op_wound_dressing;
      updateData.post_op_stable = editingSurgery.post_op_stable;
      updateData.post_op_notes = editingSurgery.post_op_notes;
    }

    // Add doctor notes for Fatal
    if (editingSurgery.status === "Post-Op (Fatal)") {
      updateData.post_op_notes = editingSurgery.post_op_notes;
    }

    const { error } = await supabase
      .from("surgeries")
      .update(updateData)
      .eq("id", editingSurgery.id);

    if (error) {
      toast({ title: "Error", description: "Failed to update surgery info", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Surgery info updated successfully" });
      setEditingSurgery(null);
      setInfoDialogOpen(false);
      refetch();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-500/10 border-yellow-500/30";
      case "Ongoing":
        return "bg-orange-500/10 border-orange-500/30";
      case "Post-Op (Success)":
        return "bg-green-500/10 border-green-500/30";
      case "Post-Op (Fatal)":
        return "bg-red-500/10 border-red-500/30";
      default:
        return "bg-background border-border";
    }
  };

  const renderEditForm = () => {
    if (!editingSurgery) return null;

    if (editingSurgery.status === "Pending") {
      return (
        <div className="space-y-4">
          <h3 className="font-semibold">Patient Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Age</Label>
              <Input
                type="number"
                min="0"
                max="150"
                value={editingSurgery.patient_age || ""}
                onChange={(e) => setEditingSurgery({ ...editingSurgery, patient_age: parseInt(e.target.value) || null })}
              />
            </div>
            <div>
              <Label>Blood Group</Label>
              <Input
                value={editingSurgery.patient_blood_group || ""}
                onChange={(e) => setEditingSurgery({ ...editingSurgery, patient_blood_group: e.target.value })}
              />
            </div>
            <div>
              <Label>Allergies</Label>
              <Input
                value={editingSurgery.patient_allergies || ""}
                onChange={(e) => setEditingSurgery({ ...editingSurgery, patient_allergies: e.target.value })}
              />
            </div>
            <div>
              <Label>Disease</Label>
              <Input
                value={editingSurgery.patient_disease || ""}
                onChange={(e) => setEditingSurgery({ ...editingSurgery, patient_disease: e.target.value })}
              />
            </div>
            <div>
              <Label>Height (cm)</Label>
              <Input
                type="number"
                min="0"
                max="300"
                step="0.1"
                value={editingSurgery.patient_height || ""}
                onChange={(e) => setEditingSurgery({ ...editingSurgery, patient_height: parseFloat(e.target.value) || null })}
              />
            </div>
            <div>
              <Label>Weight (kg)</Label>
              <Input
                type="number"
                min="0"
                max="500"
                step="0.1"
                value={editingSurgery.patient_weight || ""}
                onChange={(e) => setEditingSurgery({ ...editingSurgery, patient_weight: parseFloat(e.target.value) || null })}
              />
            </div>
          </div>
        </div>
      );
    }

    if (editingSurgery.status === "Ongoing") {
      return (
        <div className="space-y-4">
          <h3 className="font-semibold">Pre-Op Information</h3>
          <div>
            <Label>Medications</Label>
            <Textarea
              value={editingSurgery.pre_op_medications || ""}
              onChange={(e) => setEditingSurgery({ ...editingSurgery, pre_op_medications: e.target.value })}
              placeholder="Enter pre-op medications"
            />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              checked={editingSurgery.pre_op_fasting || false}
              onCheckedChange={(checked) => setEditingSurgery({ ...editingSurgery, pre_op_fasting: checked as boolean })}
            />
            <Label>Fasting Done</Label>
          </div>
          <div>
            <Label>Notes</Label>
            <Textarea
              value={editingSurgery.pre_op_notes || ""}
              onChange={(e) => setEditingSurgery({ ...editingSurgery, pre_op_notes: e.target.value })}
              placeholder="Enter pre-op notes"
            />
          </div>
        </div>
      );
    }

    if (editingSurgery.status === "Post-Op (Success)") {
      return (
        <div className="space-y-4">
          <h3 className="font-semibold">Post-Op Information</h3>
          <div>
            <Label>Medications</Label>
            <Textarea
              value={editingSurgery.post_op_medications || ""}
              onChange={(e) => setEditingSurgery({ ...editingSurgery, post_op_medications: e.target.value })}
              placeholder="Enter post-op medications"
            />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              checked={editingSurgery.post_op_bleeding || false}
              onCheckedChange={(checked) => setEditingSurgery({ ...editingSurgery, post_op_bleeding: checked as boolean })}
            />
            <Label>Bleeding</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              checked={editingSurgery.post_op_discharge || false}
              onCheckedChange={(checked) => setEditingSurgery({ ...editingSurgery, post_op_discharge: checked as boolean })}
            />
            <Label>Discharge</Label>
          </div>
          <div>
            <Label>Wound Dressing</Label>
            <Input
              value={editingSurgery.post_op_wound_dressing || ""}
              onChange={(e) => setEditingSurgery({ ...editingSurgery, post_op_wound_dressing: e.target.value })}
              placeholder="Enter wound dressing details"
            />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              checked={editingSurgery.post_op_stable || false}
              onCheckedChange={(checked) => setEditingSurgery({ ...editingSurgery, post_op_stable: checked as boolean })}
            />
            <Label>Patient Stable</Label>
          </div>
          <div>
            <Label>Notes</Label>
            <Textarea
              value={editingSurgery.post_op_notes || ""}
              onChange={(e) => setEditingSurgery({ ...editingSurgery, post_op_notes: e.target.value })}
              placeholder="Enter post-op notes"
            />
          </div>
        </div>
      );
    }

    if (editingSurgery.status === "Post-Op (Fatal)") {
      return (
        <div className="space-y-4">
          <h3 className="font-semibold">Post-Op Information</h3>
          <div>
            <Label>Doctor's Notes</Label>
            <Textarea
              value={editingSurgery.post_op_notes || ""}
              onChange={(e) => setEditingSurgery({ ...editingSurgery, post_op_notes: e.target.value })}
              placeholder="Enter doctor's notes"
              rows={6}
            />
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6">
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-2xl font-semibold mb-4">Schedule Surgery</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Patient Name</Label>
              <Input
                required
                value={formData.patient_name}
                onChange={(e) => setFormData({ ...formData, patient_name: e.target.value })}
                onKeyPress={handleNameInput}
              />
            </div>
            <div>
              <Label>Operation Type</Label>
              <Input
                required
                value={formData.operation_type}
                onChange={(e) => setFormData({ ...formData, operation_type: e.target.value })}
              />
            </div>
            <div>
              <Label>Doctor Name</Label>
              <Input
                required
                value={formData.doctor_name}
                onChange={(e) => setFormData({ ...formData, doctor_name: e.target.value })}
                onKeyPress={handleNameInput}
              />
            </div>
            <div>
              <Label>Date & Time</Label>
              <Input
                type="datetime-local"
                required
                value={`${formData.surgery_date}T${formData.surgery_time}`}
                onChange={(e) => {
                  const [date, time] = e.target.value.split("T");
                  setFormData({ ...formData, surgery_date: date, surgery_time: time });
                }}
              />
            </div>
          </div>

          <Button type="submit" className="w-full">+ Schedule Surgery</Button>
        </form>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-2xl font-semibold mb-4">Surgery Schedule</h2>
        <div className="space-y-3">
          {surgeries.map((surgery) => (
            <div
              key={surgery.id}
              className={cn(
                "flex items-center justify-between p-4 rounded-lg border",
                getStatusColor(surgery.status)
              )}
            >
              <div className="flex-1">
                <h3 className="font-semibold">{surgery.patient_name}</h3>
                <p className="text-sm text-muted-foreground">
                  Operation: {surgery.operation_type}
                </p>
                <p className="text-sm text-muted-foreground">
                  Doctor: {surgery.doctor_name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {new Date(surgery.surgery_date).toLocaleDateString()} {surgery.surgery_time}
                </p>
                <div className="flex gap-2 mt-2">
                  <Select
                    value={surgery.status}
                    onValueChange={(value) => handleStatusUpdate(surgery.id, value)}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Ongoing">Ongoing</SelectItem>
                      <SelectItem value="Post-Op (Success)">Post-Op (Success)</SelectItem>
                      <SelectItem value="Post-Op (Fatal)">Post-Op (Fatal)</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setEditingSurgery(surgery);
                      setInfoDialogOpen(true);
                    }}
                  >
                    {surgery.status === "Pending" ? "Patient Info" : 
                     surgery.status === "Ongoing" ? "Pre-Op Info" : "Post-Op Info"}
                  </Button>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-destructive"
                  onClick={() => handleDelete(surgery.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Info Dialog */}
      <Dialog open={infoDialogOpen} onOpenChange={(open) => {
        setInfoDialogOpen(open);
        if (!open) setEditingSurgery(null);
      }}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingSurgery?.status === "Pending" ? "Patient Information" :
               editingSurgery?.status === "Ongoing" ? "Pre-Op Information" : "Post-Op Information"}
            </DialogTitle>
          </DialogHeader>
          {renderEditForm()}
          <Button onClick={handleUpdateInfo} className="w-full mt-4">Save Changes</Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};
