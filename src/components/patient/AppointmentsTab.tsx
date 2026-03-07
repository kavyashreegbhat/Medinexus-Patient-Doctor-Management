import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Appointment } from "@/hooks/usePatientData";
import { Trash2 } from "lucide-react";
import { handleNameInput } from "@/lib/validation";

interface AppointmentsTabProps {
  appointments: Appointment[];
  userId: string;
  refetch: () => Promise<void>;
}

export const AppointmentsTab = ({ appointments, userId, refetch }: AppointmentsTabProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    doctor_name: "",
    appointment_type: "",
    appointment_date: "",
    appointment_time: "",
    hospital_id: "",
  });

  const handleSchedule = async () => {
    if (!formData.doctor_name || !formData.appointment_type || !formData.appointment_date || !formData.appointment_time || !formData.hospital_id) {
      toast({ title: "Error", description: "Please fill all fields", variant: "destructive" });
      return;
    }

    const { error } = await supabase.from("appointments").insert({
      user_id: userId,
      ...formData,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Appointment scheduled successfully" });
      await refetch();
      setFormData({ doctor_name: "", appointment_type: "", appointment_date: "", appointment_time: "", hospital_id: "" });
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("appointments").delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Appointment deleted" });
      await refetch();
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Schedule New Appointment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Doctor Name</Label>
              <Input
                placeholder="Dr. Smith"
                value={formData.doctor_name}
                onChange={(e) => setFormData({ ...formData, doctor_name: e.target.value })}
                onKeyPress={handleNameInput}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Appointment Type</Label>
              <Input
                placeholder="General Checkup"
                value={formData.appointment_type}
                onChange={(e) => setFormData({ ...formData, appointment_type: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Date</Label>
              <Input
                type="date"
                value={formData.appointment_date}
                onChange={(e) => setFormData({ ...formData, appointment_date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Time</Label>
              <Input
                type="time"
                value={formData.appointment_time}
                onChange={(e) => setFormData({ ...formData, appointment_time: e.target.value })}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Hospital Name</Label>
              <Input
                placeholder="City General Hospital"
                value={formData.hospital_id}
                onChange={(e) => setFormData({ ...formData, hospital_id: e.target.value })}
              />
            </div>
          </div>
          <Button onClick={handleSchedule} className="mt-4 w-full">
            + Schedule Appointment
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>My Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          {appointments.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">No appointments scheduled</p>
          ) : (
            <div className="space-y-3">
              {appointments.map((appt) => (
                <div key={appt.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div>
                    <p className="font-semibold">{appt.doctor_name}</p>
                    <p className="text-sm text-muted-foreground">{appt.appointment_type}</p>
                    <p className="text-sm">
                      {new Date(appt.appointment_date).toLocaleDateString()} at {appt.appointment_time}
                    </p>
                  </div>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(appt.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
