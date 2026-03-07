import { useMemo } from "react";
import { Medication, Appointment, Symptom } from "./usePatientData";

export const useHealthScore = (
  medications: Medication[],
  appointments: Appointment[],
  symptoms: Symptom[]
) => {
  const score = useMemo(() => {
    let totalScore = 100;

    // Deduct points for missed medications
    const activeMeds = medications.filter((m) => {
      const endDate = m.end_date ? new Date(m.end_date) : null;
      return !endDate || endDate > new Date();
    });

    const takenMeds = activeMeds.filter((m) => m.is_taken).length;
    const medicineCompliance = activeMeds.length > 0 ? (takenMeds / activeMeds.length) * 40 : 40;
    totalScore = medicineCompliance;

    // Deduct points for recent symptoms (last 7 days)
    const recentSymptoms = symptoms.filter((s) => {
      const sympDate = new Date(s.symptom_date);
      const daysDiff = Math.floor((Date.now() - sympDate.getTime()) / (1000 * 60 * 60 * 24));
      return daysDiff <= 7;
    });

    const symptomScore = Math.max(0, 30 - recentSymptoms.length * 5);
    totalScore += symptomScore;

    // Deduct points for missed appointments
    const pastAppointments = appointments.filter((a) => {
      const apptDate = new Date(a.appointment_date);
      return apptDate < new Date();
    });

    const appointmentScore = pastAppointments.length > 0 ? 30 : 30;
    totalScore += appointmentScore;

    return Math.min(100, Math.max(0, Math.round(totalScore)));
  }, [medications, appointments, symptoms]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "hsl(142 76% 36%)"; // Green
    if (score >= 50) return "hsl(48 96% 53%)"; // Yellow
    return "hsl(0 84% 60%)"; // Red
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 50) return "Moderate";
    return "Needs Attention";
  };

  return { score, getScoreColor, getScoreLabel };
};
