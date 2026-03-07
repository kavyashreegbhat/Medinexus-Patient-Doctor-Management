import { useEffect } from "react";
import { toast } from "@/hooks/use-toast";
import { Medication, Appointment } from "./usePatientData";

export const useNotifications = (medications: Medication[], appointments: Appointment[]) => {
  useEffect(() => {
    const checkNotifications = () => {
      const now = new Date();

      // Check medication reminders
      medications.forEach((med) => {
        // Skip if already taken or no times set
        if (!med.times || med.is_taken) return;

        // Check if medication is active (not ended)
        const endDate = med.end_date ? new Date(med.end_date) : null;
        if (endDate && endDate < now) return;

        med.times.forEach((time) => {
          const [hours, minutes] = time.split(":").map(Number);
          const medTime = new Date();
          medTime.setHours(hours, minutes, 0, 0);

          // If med time has passed today, check for tomorrow
          if (medTime < now) {
            medTime.setDate(medTime.getDate() + 1);
          }

          const diffMs = medTime.getTime() - now.getTime();
          const diffMins = Math.floor(diffMs / 60000);

          // 30 min reminder (within a 2-minute window to account for check interval)
          if (diffMins >= 29 && diffMins <= 31) {
            toast({
              title: "Medication Reminder",
              description: `Reminder to take ${med.medication_name} (${med.dosage}) in 30 minutes`,
              duration: 10000,
            });
          }

          // 10 min reminder (within a 2-minute window)
          if (diffMins >= 9 && diffMins <= 11) {
            toast({
              title: "Medication Reminder",
              description: `Reminder to take ${med.medication_name} (${med.dosage}) in 10 minutes`,
              duration: 10000,
            });
          }
        });
      });

      // Check appointment reminders (12 hours before)
      appointments.forEach((appt) => {
        const apptDate = new Date(appt.appointment_date);
        const [hours, minutes] = appt.appointment_time.split(":").map(Number);
        apptDate.setHours(hours, minutes, 0, 0);

        const diffMs = apptDate.getTime() - now.getTime();
        const diffHours = diffMs / 3600000;

        // 12 hour reminder (within a 15-minute window: 11.75 to 12.25 hours)
        if (diffHours >= 11.75 && diffHours <= 12.25) {
          toast({
            title: "Appointment Reminder",
            description: `You have an appointment with ${appt.doctor_name} in 12 hours`,
            duration: 10000,
          });
        }
      });
    };

    // Check every minute
    const interval = setInterval(checkNotifications, 60000);
    checkNotifications(); // Initial check

    return () => clearInterval(interval);
  }, [medications, appointments]);
};
