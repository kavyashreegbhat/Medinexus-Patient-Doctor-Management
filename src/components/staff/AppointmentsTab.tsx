import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { StaffAppointment } from "@/hooks/useStaffData";
import { Edit, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { handleNameInput } from "@/lib/validation";

interface AppointmentsTabProps {
  appointments: StaffAppointment[];
  userId: string;
  refetch: () => void;
}

export const AppointmentsTab = ({ appointments, userId, refetch }: AppointmentsTabProps) => {
  const [formData, setFormData] = useState({
    patient_name: "",
    appointment_type: "",
    appointment_date: "",
    appointment_time: "",
    doctor_name: "",
  });
  const [editAppointment, setEditAppointment] = useState<StaffAppointment | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = await supabase.from("appointments").insert({
      user_id: userId,
      hospital_id: "staff",
      appointment_type: formData.appointment_type,
      appointment_date: formData.appointment_date,
      appointment_time: formData.appointment_time,
      doctor_name: formData.doctor_name,
    });

    if (error) {
      toast({ title: "Error", description: "Failed to schedule appointment", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Appointment scheduled successfully" });
      setFormData({
        patient_name: "",
        appointment_type: "",
        appointment_date: "",
        appointment_time: "",
        doctor_name: "",
      });
      refetch();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("appointments").delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: "Failed to delete appointment", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Appointment deleted successfully" });
      refetch();
    }
  };

  const handleUpdate = async () => {
    if (!editAppointment) return;

    const { error } = await supabase
      .from("appointments")
      .update({
        appointment_type: editAppointment.appointment_type,
        appointment_date: editAppointment.appointment_date,
        appointment_time: editAppointment.appointment_time,
        doctor_name: editAppointment.doctor_name,
      })
      .eq("id", editAppointment.id);

    if (error) {
      toast({ title: "Error", description: "Failed to update appointment", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Appointment updated successfully" });
      setEditAppointment(null);
      refetch();
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-2xl font-semibold mb-4">Schedule Appointment</h2>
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
              <Label>Appointment Type</Label>
              <Input
                required
                value={formData.appointment_type}
                onChange={(e) => setFormData({ ...formData, appointment_type: e.target.value })}
              />
            </div>
            <div>
              <Label>Date</Label>
              <Input
                type="date"
                required
                value={formData.appointment_date}
                onChange={(e) => setFormData({ ...formData, appointment_date: e.target.value })}
              />
            </div>
            <div>
              <Label>Time</Label>
              <Input
                type="time"
                required
                value={formData.appointment_time}
                onChange={(e) => setFormData({ ...formData, appointment_time: e.target.value })}
              />
            </div>
            <div className="col-span-2">
              <Label>Doctor Name</Label>
              <Input
                required
                value={formData.doctor_name}
                onChange={(e) => setFormData({ ...formData, doctor_name: e.target.value })}
                onKeyPress={handleNameInput}
              />
            </div>
          </div>

          <Button type="submit" className="w-full">+ Schedule Appointment</Button>
        </form>
      </div>

      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-2xl font-semibold mb-4">Appointments</h2>
        <div className="space-y-3">
          {appointments.map((appointment) => (
            <div key={appointment.id} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
              <div>
                <h3 className="font-semibold">{appointment.patient_name} - {appointment.appointment_type}</h3>
                <p className="text-sm text-muted-foreground">
                  {new Date(appointment.appointment_date).toLocaleDateString()} at {appointment.appointment_time}
                </p>
                <p className="text-sm text-muted-foreground">Dr. {appointment.doctor_name}</p>
              </div>
              <div className="flex gap-2">
                <Button size="icon" variant="ghost" onClick={() => setEditAppointment(appointment)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-destructive"
                  onClick={() => handleDelete(appointment.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editAppointment} onOpenChange={() => setEditAppointment(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Update Appointment</DialogTitle>
          </DialogHeader>
          {editAppointment && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Appointment Type</Label>
                  <Input
                    value={editAppointment.appointment_type}
                    onChange={(e) => setEditAppointment({ ...editAppointment, appointment_type: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Doctor Name</Label>
                  <Input
                    value={editAppointment.doctor_name}
                    onChange={(e) => setEditAppointment({ ...editAppointment, doctor_name: e.target.value })}
                    onKeyPress={handleNameInput}
                  />
                </div>
                <div>
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={editAppointment.appointment_date}
                    onChange={(e) => setEditAppointment({ ...editAppointment, appointment_date: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Time</Label>
                  <Input
                    type="time"
                    value={editAppointment.appointment_time}
                    onChange={(e) => setEditAppointment({ ...editAppointment, appointment_time: e.target.value })}
                  />
                </div>
              </div>
              <Button onClick={handleUpdate} className="w-full">Save Changes</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
