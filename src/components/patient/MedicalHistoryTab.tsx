import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { MedicalHistory } from "@/hooks/usePatientData";
import { Trash2 } from "lucide-react";

interface MedicalHistoryTabProps {
  medicalHistory: MedicalHistory[];
  userId: string;
  refetch: () => Promise<void>;
}

export const MedicalHistoryTab = ({ medicalHistory, userId, refetch }: MedicalHistoryTabProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    condition: "",
    diagnosis_date: "",
    treatment: "",
    medications: "",
    notes: "",
  });

  const handleAdd = async () => {
    if (!formData.condition || !formData.diagnosis_date) {
      toast({ title: "Error", description: "Please fill required fields", variant: "destructive" });
      return;
    }

    const { error } = await supabase.from("medical_history").insert({
      user_id: userId,
      ...formData,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Medical history added" });
      await refetch();
      setFormData({ condition: "", diagnosis_date: "", treatment: "", medications: "", notes: "" });
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("medical_history").delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Record deleted" });
      await refetch();
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Medical History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Condition</Label>
              <Input
                placeholder="e.g., Diabetes"
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Diagnosis Date</Label>
              <Input
                type="date"
                value={formData.diagnosis_date}
                onChange={(e) => setFormData({ ...formData, diagnosis_date: e.target.value })}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Treatment</Label>
              <Textarea
                placeholder="Describe the treatment..."
                value={formData.treatment}
                onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Medications (comma-separated)</Label>
              <Input
                placeholder="Medicine A, Medicine B"
                value={formData.medications}
                onChange={(e) => setFormData({ ...formData, medications: e.target.value })}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Additional notes..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
          </div>
          <Button onClick={handleAdd} className="mt-4 w-full">
            + Add to Medical History
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {medicalHistory.map((record) => (
          <Card key={record.id}>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{record.condition}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Diagnosed: {new Date(record.diagnosis_date).toLocaleDateString()}
                  </p>
                  {record.treatment && (
                    <div className="mb-2">
                      <p className="text-sm font-medium">Treatment:</p>
                      <p className="text-sm text-muted-foreground">{record.treatment}</p>
                    </div>
                  )}
                  {record.medications && (
                    <div className="mb-2">
                      <p className="text-sm font-medium">Medications:</p>
                      <p className="text-sm text-muted-foreground">{record.medications}</p>
                    </div>
                  )}
                  {record.notes && (
                    <div>
                      <p className="text-sm font-medium">Notes:</p>
                      <p className="text-sm text-muted-foreground">{record.notes}</p>
                    </div>
                  )}
                </div>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(record.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
