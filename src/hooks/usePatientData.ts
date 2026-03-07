import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface Medication {
  id: string;
  medication_name: string;
  dosage: string;
  frequency: string;
  times: string[];
  start_date: string;
  end_date: string | null;
  is_taken: boolean;
  last_taken_at: string | null;
}

export interface Appointment {
  id: string;
  doctor_name: string;
  appointment_type: string;
  appointment_date: string;
  appointment_time: string;
  hospital_id: string;
}

export interface MedicalHistory {
  id: string;
  condition: string;
  diagnosis_date: string;
  treatment: string | null;
  medications: string | null;
  notes: string | null;
}

export interface Symptom {
  id: string;
  description: string;
  symptom_date: string;
}

export const usePatientData = (userId: string | undefined) => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [medicalHistory, setMedicalHistory] = useState<MedicalHistory[]>([]);
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    if (!userId) return;

    const [medsRes, apptRes, histRes, sympRes] = await Promise.all([
      supabase.from("medications").select("*").eq("user_id", userId).order("start_date", { ascending: false }),
      supabase.from("appointments").select("*").eq("user_id", userId).order("appointment_date", { ascending: true }),
      supabase.from("medical_history").select("*").eq("user_id", userId).order("diagnosis_date", { ascending: false }),
      supabase.from("symptoms").select("*").eq("user_id", userId).order("symptom_date", { ascending: false }),
    ]);

    if (medsRes.data) setMedications(medsRes.data);
    if (apptRes.data) setAppointments(apptRes.data);
    if (histRes.data) setMedicalHistory(histRes.data);
    if (sympRes.data) setSymptoms(sympRes.data);
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    fetchData();

    // Set up realtime subscriptions with proper filtering
    const medsChannel = supabase
      .channel("medications-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "medications", filter: `user_id=eq.${userId}` },
        () => {
          console.log("Medications changed, refetching...");
          fetchData();
        }
      )
      .subscribe();

    const apptsChannel = supabase
      .channel("appointments-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "appointments", filter: `user_id=eq.${userId}` },
        () => {
          console.log("Appointments changed, refetching...");
          fetchData();
        }
      )
      .subscribe();

    const histChannel = supabase
      .channel("medical-history-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "medical_history", filter: `user_id=eq.${userId}` },
        () => {
          console.log("Medical history changed, refetching...");
          fetchData();
        }
      )
      .subscribe();

    const sympChannel = supabase
      .channel("symptoms-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "symptoms", filter: `user_id=eq.${userId}` },
        () => {
          console.log("Symptoms changed, refetching...");
          fetchData();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(medsChannel);
      supabase.removeChannel(apptsChannel);
      supabase.removeChannel(histChannel);
      supabase.removeChannel(sympChannel);
    };
  }, [userId, fetchData]);

  return { medications, appointments, medicalHistory, symptoms, loading, refetch: fetchData };
};
