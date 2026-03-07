import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Symptom } from "@/hooks/usePatientData";
import { Trash2, Plus } from "lucide-react";

interface SymptomLogTabProps {
  symptoms: Symptom[];
  userId: string;
  refetch: () => Promise<void>;
}

export const SymptomLogTab = ({ symptoms, userId, refetch }: SymptomLogTabProps) => {
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    description: "",
    symptom_date: new Date().toISOString().split("T")[0],
  });

  const handleAdd = async () => {
    if (!formData.description) {
      toast({ title: "Error", description: "Please describe the symptom", variant: "destructive" });
      return;
    }

    const { error } = await supabase.from("symptoms").insert({
      user_id: userId,
      ...formData,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Symptom logged" });
      await refetch();
      setFormData({ description: "", symptom_date: new Date().toISOString().split("T")[0] });
      setShowForm(false);
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("symptoms").delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Symptom deleted" });
      await refetch();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Symptom Log</h2>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Symptom
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Log New Symptom</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Describe your symptom..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Date</Label>
                <Input
                  type="date"
                  value={formData.symptom_date}
                  onChange={(e) => setFormData({ ...formData, symptom_date: e.target.value })}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleAdd} className="flex-1">
                  Save
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {symptoms.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">No symptoms logged yet</p>
      ) : (
        <div className="space-y-3">
          {symptoms.map((symptom) => (
            <Card key={symptom.id}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-medium">{symptom.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(symptom.symptom_date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(symptom.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
