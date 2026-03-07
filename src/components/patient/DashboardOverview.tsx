import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Medication, Appointment, Symptom } from "@/hooks/usePatientData";
import { useHealthScore } from "@/hooks/useHealthScore";
import { Activity, Calendar, Pill } from "lucide-react";

interface DashboardOverviewProps {
  medications: Medication[];
  appointments: Appointment[];
  symptoms: Symptom[];
}

export const DashboardOverview = ({ medications, appointments, symptoms }: DashboardOverviewProps) => {
  const { score, getScoreLabel, getScoreColor } = useHealthScore(medications, appointments, symptoms);

  const upcomingAppointments = appointments.filter((a) => new Date(a.appointment_date) >= new Date()).slice(0, 5);
  const currentMedications = medications.filter((m) => !m.end_date || new Date(m.end_date) >= new Date()).slice(0, 5);
  const recentSymptoms = symptoms.slice(0, 5);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Health Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold">{score}</span>
              <span className="text-lg font-medium">{getScoreLabel(score)}</span>
            </div>
            <Progress value={score} className="h-3" indicatorColor={getScoreColor(score)} />
            <p className="text-sm text-muted-foreground">
              Based on medication regularity, symptom frequency, and appointment adherence
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Upcoming Appointments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[200px]">
            {upcomingAppointments.length === 0 ? (
              <p className="text-muted-foreground text-sm">No upcoming appointments</p>
            ) : (
              <div className="space-y-3">
                {upcomingAppointments.map((appt) => (
                  <div key={appt.id} className="p-3 bg-muted rounded-lg">
                    <p className="font-medium">{appt.doctor_name}</p>
                    <p className="text-sm text-muted-foreground">{appt.appointment_type}</p>
                    <p className="text-sm">
                      {new Date(appt.appointment_date).toLocaleDateString()} at {appt.appointment_time}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Pill className="w-5 h-5" />
            Current Medications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[200px]">
            {currentMedications.length === 0 ? (
              <p className="text-muted-foreground text-sm">No current medications</p>
            ) : (
              <div className="space-y-3">
                {currentMedications.map((med) => (
                  <div key={med.id} className="p-3 bg-muted rounded-lg">
                    <p className="font-medium">{med.medication_name}</p>
                    <p className="text-sm text-muted-foreground">{med.dosage}</p>
                    <p className="text-sm">{med.frequency}</p>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recent Symptoms
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[200px]">
            {recentSymptoms.length === 0 ? (
              <p className="text-muted-foreground text-sm">No symptoms logged</p>
            ) : (
              <div className="space-y-3">
                {recentSymptoms.map((symptom) => (
                  <div key={symptom.id} className="p-3 bg-muted rounded-lg">
                    <p className="font-medium">{symptom.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(symptom.symptom_date).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};
