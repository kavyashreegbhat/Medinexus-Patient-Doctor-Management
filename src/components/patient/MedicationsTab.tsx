import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Medication } from "@/hooks/usePatientData";
import { Trash2, Check } from "lucide-react";

interface MedicationsTabProps {
  medications: Medication[];
  userId: string;
  refetch: () => Promise<void>;
}

export const MedicationsTab = ({ medications, userId, refetch }: MedicationsTabProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    medication_name: "",
    dosage: "",
    frequency: "",
    times: "",
    start_date: "",
    end_date: "",
  });

  const handleAdd = async () => {
    if (!formData.medication_name || !formData.dosage || !formData.frequency || !formData.times || !formData.start_date) {
      toast({ title: "Error", description: "Please fill all required fields", variant: "destructive" });
      return;
    }

    const { error } = await supabase.from("medications").insert({
      user_id: userId,
      medication_name: formData.medication_name,
      dosage: formData.dosage,
      frequency: formData.frequency,
      times: formData.times.split(",").map((t) => t.trim()),
      start_date: formData.start_date,
      end_date: formData.end_date || null,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Medication added successfully" });
      await refetch();
      setFormData({ medication_name: "", dosage: "", frequency: "", times: "", start_date: "", end_date: "" });
    }
  };

  const handleMarkTaken = async (id: string) => {
    const { error } = await supabase
      .from("medications")
      .update({ is_taken: true, last_taken_at: new Date().toISOString() })
      .eq("id", id);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Medication marked as taken" });
      await refetch();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("medications").delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Medication deleted" });
      await refetch();
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add New Medication</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Medication Name</Label>
              <Input
                placeholder="e.g., Aspirin"
                value={formData.medication_name}
                onChange={(e) => setFormData({ ...formData, medication_name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Dosage</Label>
              <Input
                placeholder="e.g., 500mg"
                value={formData.dosage}
                onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Frequency</Label>
              <Input
                placeholder="e.g., Twice daily"
                value={formData.frequency}
                onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Times (comma-separated)</Label>
              <Input
                placeholder="e.g., 08:00,20:00"
                value={formData.times}
                onChange={(e) => setFormData({ ...formData, times: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Start Date</Label>
              <Input
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>End Date</Label>
              <Input
                type="date"
                value={formData.end_date}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
              />
            </div>
          </div>
          <Button onClick={handleAdd} className="mt-4 w-full">
            + Add Medication
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>My Medications</CardTitle>
        </CardHeader>
        <CardContent>
          {medications.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">No medications added yet</p>
          ) : (
            <div className="space-y-3">
              {medications.map((med) => (
                <div key={med.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex-1">
                    <p className="font-semibold">{med.medication_name}</p>
                    <p className="text-sm text-muted-foreground">
                      {med.dosage} - {med.frequency}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleMarkTaken(med.id)}
                      disabled={med.is_taken}
                      className="bg-patient hover:bg-patient/90"
                    >
                      <Check className="w-4 h-4 mr-1" />
                      {med.is_taken ? "Taken" : "Mark Taken"}
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(med.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
