import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Medication, Appointment } from "@/hooks/usePatientData";
import { format } from "date-fns";

interface CalendarTabProps {
  medications: Medication[];
  appointments: Appointment[];
}

export const CalendarTab = ({ medications, appointments }: CalendarTabProps) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const getEventsForDate = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    
    const dayAppointments = appointments.filter((a) => a.appointment_date === dateStr);
    const dayMedications = medications.filter((m) => {
      const startDate = new Date(m.start_date);
      const endDate = m.end_date ? new Date(m.end_date) : null;
      return date >= startDate && (!endDate || date <= endDate);
    });

    return { dayAppointments, dayMedications };
  };

  const { dayAppointments, dayMedications } = getEventsForDate(selectedDate);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Calendar</CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => date && setSelectedDate(date)}
            className="rounded-md border"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Events for {format(selectedDate, "MMMM do, yyyy")}</CardTitle>
        </CardHeader>
        <CardContent>
          {dayAppointments.length === 0 && dayMedications.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No events scheduled for this day</p>
          ) : (
            <div className="space-y-4">
              {dayAppointments.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2">Appointments</h4>
                  <div className="space-y-2">
                    {dayAppointments.map((appt) => (
                      <div key={appt.id} className="p-3 bg-muted rounded-lg">
                        <p className="font-medium">{appt.doctor_name}</p>
                        <p className="text-sm text-muted-foreground">{appt.appointment_type}</p>
                        <p className="text-sm">Time: {appt.appointment_time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {dayMedications.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2">Medications</h4>
                  <div className="space-y-2">
                    {dayMedications.map((med) => (
                      <div key={med.id} className="p-3 bg-muted rounded-lg">
                        <p className="font-medium">{med.medication_name}</p>
                        <p className="text-sm text-muted-foreground">{med.dosage}</p>
                        <p className="text-sm">Times: {med.times.join(", ")}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
