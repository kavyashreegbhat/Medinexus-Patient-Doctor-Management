import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { StaffPatient } from "@/hooks/useStaffData";
import { Info, Edit, Trash2, Ambulance } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { handleNameInput, handleNumberInput } from "@/lib/validation";

interface PatientsTabProps {
  patients: StaffPatient[];
  userId: string;
  refetch: () => void;
  profile?: any;
}

export const PatientsTab = ({ patients, userId, refetch, profile }: PatientsTabProps) => {
  const [formData, setFormData] = useState({
    patient_name: "",
    age: "",
    department: "",
    disease: "",
    emergency_contact_1: "",
    emergency_contact_2: "",
    is_emergency_case: false,
    visited_before: false,
    height: "",
    weight: "",
    blood_group: "",
    allergies: "",
    notes: "",
  });
  const [infoPatient, setInfoPatient] = useState<StaffPatient | null>(null);
  const [editPatient, setEditPatient] = useState<StaffPatient | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newPatient = {
      staff_user_id: userId,
      patient_name: formData.patient_name,
      age: parseInt(formData.age),
      department: formData.department,
      disease: formData.disease,
      emergency_contact_1: formData.emergency_contact_1,
      emergency_contact_2: formData.emergency_contact_2,
      is_emergency_case: formData.is_emergency_case,
      visited_before: formData.visited_before,
      height: formData.height ? parseFloat(formData.height) : null,
      weight: formData.weight ? parseFloat(formData.weight) : null,
      blood_group: formData.blood_group || null,
      allergies: formData.allergies || null,
      notes: formData.notes || null,
    };

    const { error } = await supabase.from("staff_patients").insert(newPatient);

    if (error) {
      toast({ title: "Error", description: "Failed to add patient", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Patient added successfully" });
      
      // Send emergency notification if it's an emergency case
      if (formData.is_emergency_case && formData.emergency_contact_1) {
        const hospitalName = profile?.hospital_name || profile?.hospital_id || "the hospital";
        const message = `🚨 EMERGENCY ALERT 🚨\n\nPatient: ${formData.patient_name}\nHospital: ${hospitalName}\n\nYour family member has been admitted as an emergency case. Please contact the hospital immediately.`;
        const phoneNumber = formData.emergency_contact_1.replace(/\D/g, '');
        
        // Try WhatsApp first
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        // Also provide SMS fallback
        const smsUrl = `sms:${phoneNumber}?body=${encodeURIComponent(message)}`;
        setTimeout(() => {
          toast({ 
            title: "Emergency SoS Sent", 
            description: `Notification sent to ${formData.emergency_contact_1}. If WhatsApp is not available, please use SMS.`,
            action: <Button variant="outline" size="sm" onClick={() => window.open(smsUrl, '_blank')}>Send SMS</Button>
          });
        }, 1000);
      }
      
      setFormData({
        patient_name: "",
        age: "",
        department: "",
        disease: "",
        emergency_contact_1: "",
        emergency_contact_2: "",
        is_emergency_case: false,
        visited_before: false,
        height: "",
        weight: "",
        blood_group: "",
        allergies: "",
        notes: "",
      });
      refetch();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("staff_patients").delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: "Failed to delete patient", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Patient deleted successfully" });
      refetch();
    }
  };

  const handleUpdate = async () => {
    if (!editPatient) return;

    const { error } = await supabase
      .from("staff_patients")
      .update({
        patient_name: editPatient.patient_name,
        age: editPatient.age,
        department: editPatient.department,
        disease: editPatient.disease,
        emergency_contact_1: editPatient.emergency_contact_1,
        emergency_contact_2: editPatient.emergency_contact_2,
        height: editPatient.height,
        weight: editPatient.weight,
        blood_group: editPatient.blood_group,
        allergies: editPatient.allergies,
        notes: editPatient.notes,
      })
      .eq("id", editPatient.id);

    if (error) {
      toast({ title: "Error", description: "Failed to update patient", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Patient updated successfully" });
      setEditPatient(null);
      refetch();
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-2xl font-semibold mb-4">Add New Patient</h2>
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
              <Label>Age</Label>
              <Input
                type="number"
                required
                min="0"
                max="150"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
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
              <Label>Disease</Label>
              <Input
                required
                value={formData.disease}
                onChange={(e) => setFormData({ ...formData, disease: e.target.value })}
              />
            </div>
            <div>
              <Label>Emergency Contact 1</Label>
              <Input
                type="tel"
                required
                placeholder="+1234567890"
                value={formData.emergency_contact_1}
                onChange={(e) => setFormData({ ...formData, emergency_contact_1: e.target.value })}
                pattern="[\d\s\-\(\)\+]*"
              />
            </div>
            <div>
              <Label>Emergency Contact 2</Label>
              <Input
                type="tel"
                required
                placeholder="+1234567890"
                value={formData.emergency_contact_2}
                onChange={(e) => setFormData({ ...formData, emergency_contact_2: e.target.value })}
                pattern="[\d\s\-\(\)\+]*"
              />
            </div>
          </div>

          <div className="flex gap-8">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="emergency"
                checked={formData.is_emergency_case}
                onChange={(e) => setFormData({ ...formData, is_emergency_case: e.target.checked })}
                className="w-4 h-4"
              />
              <Label htmlFor="emergency" className="text-destructive flex items-center gap-1">
                <Ambulance className="w-4 h-4" />
                Emergency Case
              </Label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="visited"
                checked={formData.visited_before}
                onChange={(e) => setFormData({ ...formData, visited_before: e.target.checked })}
                className="w-4 h-4"
              />
              <Label htmlFor="visited">Visited Before</Label>
            </div>
          </div>

          <Button type="submit" className="w-full">+ Add Patient</Button>
        </form>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-2xl font-semibold mb-4">Patient List</h2>
        <div className="space-y-3">
          {patients.map((patient) => (
            <div key={patient.id} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
              <div>
                <h3 className="font-semibold flex items-center gap-2">
                  {patient.patient_name}
                  {patient.is_emergency_case && <Ambulance className="w-4 h-4 text-destructive" />}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Age: {patient.age} | {patient.department} | {patient.disease}
                </p>
                <p className="text-sm text-muted-foreground">
                  Contact: {patient.emergency_contact_1}
                </p>
              </div>
              <div className="flex gap-2">
                <Button size="icon" variant="ghost" onClick={() => setInfoPatient(patient)}>
                  <Info className="w-4 h-4" />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => setEditPatient(patient)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-destructive"
                  onClick={() => handleDelete(patient.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info Dialog */}
      <Dialog open={!!infoPatient} onOpenChange={() => setInfoPatient(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Patient Information</DialogTitle>
          </DialogHeader>
          {infoPatient && (
            <div className="space-y-2 text-sm">
              <p><strong>Name:</strong> {infoPatient.patient_name}</p>
              <p><strong>Age:</strong> {infoPatient.age}</p>
              <p><strong>Department:</strong> {infoPatient.department}</p>
              <p><strong>Disease:</strong> {infoPatient.disease}</p>
              <p><strong>Height:</strong> {infoPatient.height || "N/A"}</p>
              <p><strong>Weight:</strong> {infoPatient.weight || "N/A"}</p>
              <p><strong>Blood Group:</strong> {infoPatient.blood_group || "N/A"}</p>
              <p><strong>Allergies:</strong> {infoPatient.allergies || "N/A"}</p>
              <p><strong>Emergency Contact 1:</strong> {infoPatient.emergency_contact_1}</p>
              <p><strong>Emergency Contact 2:</strong> {infoPatient.emergency_contact_2}</p>
              <p><strong>Notes:</strong> {infoPatient.notes || "N/A"}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editPatient} onOpenChange={() => setEditPatient(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Update Patient Information</DialogTitle>
          </DialogHeader>
          {editPatient && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Patient Name</Label>
                  <Input
                    value={editPatient.patient_name}
                    onChange={(e) => setEditPatient({ ...editPatient, patient_name: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Age</Label>
                  <Input
                    type="number"
                    min="0"
                    max="150"
                    value={editPatient.age}
                    onChange={(e) => setEditPatient({ ...editPatient, age: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <Label>Department</Label>
                  <Input
                    value={editPatient.department}
                    onChange={(e) => setEditPatient({ ...editPatient, department: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Disease</Label>
                  <Input
                    value={editPatient.disease}
                    onChange={(e) => setEditPatient({ ...editPatient, disease: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Height (cm)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="300"
                    step="0.1"
                    value={editPatient.height || ""}
                    onChange={(e) => setEditPatient({ ...editPatient, height: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <Label>Weight (kg)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="500"
                    step="0.1"
                    value={editPatient.weight || ""}
                    onChange={(e) => setEditPatient({ ...editPatient, weight: parseFloat(e.target.value) })}
                  />
                </div>
                <div>
                  <Label>Blood Group</Label>
                  <Input
                    value={editPatient.blood_group || ""}
                    onChange={(e) => setEditPatient({ ...editPatient, blood_group: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Allergies</Label>
                  <Input
                    value={editPatient.allergies || ""}
                    onChange={(e) => setEditPatient({ ...editPatient, allergies: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <Label>Notes</Label>
                <Input
                  value={editPatient.notes || ""}
                  onChange={(e) => setEditPatient({ ...editPatient, notes: e.target.value })}
                />
              </div>
              <Button onClick={handleUpdate} className="w-full">Save Changes</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
