import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface StaffPatient {
  id: string;
  patient_name: string;
  age: number;
  department: string;
  disease: string;
  emergency_contact_1: string;
  emergency_contact_2: string;
  is_emergency_case: boolean;
  visited_before: boolean;
  height: number | null;
  weight: number | null;
  blood_group: string | null;
  allergies: string | null;
  notes: string | null;
}

export interface Bed {
  id: string;
  bed_id: string;
  serial_number: string;
  bed_type: string;
  department: string;
  status: string;
  patient_name: string | null;
}

export interface StockItem {
  id: string;
  item_name: string;
  quantity: number;
  low_stock_limit: number;
}

export interface Surgery {
  id: string;
  patient_name: string;
  operation_type: string;
  doctor_name: string;
  surgery_date: string;
  surgery_time: string;
  status: string;
  patient_age: number | null;
  patient_blood_group: string | null;
  patient_allergies: string | null;
  patient_disease: string | null;
  patient_height: number | null;
  patient_weight: number | null;
  pre_op_medications: string | null;
  pre_op_fasting: boolean | null;
  pre_op_notes: string | null;
  post_op_medications: string | null;
  post_op_bleeding: boolean | null;
  post_op_discharge: boolean | null;
  post_op_wound_dressing: string | null;
  post_op_stable: boolean | null;
  post_op_notes: string | null;
}

export interface StaffAppointment {
  id: string;
  patient_name: string;
  appointment_type: string;
  appointment_date: string;
  appointment_time: string;
  doctor_name: string;
}

export const useStaffData = (userId: string | undefined) => {
  const [patients, setPatients] = useState<StaffPatient[]>([]);
  const [beds, setBeds] = useState<Bed[]>([]);
  const [stock, setStock] = useState<StockItem[]>([]);
  const [surgeries, setSurgeries] = useState<Surgery[]>([]);
  const [staffAppointments, setStaffAppointments] = useState<StaffAppointment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    if (!userId) return;

    const [patientsRes, bedsRes, stockRes, surgeriesRes, appointmentsRes] = await Promise.all([
      supabase.from("staff_patients").select("*").eq("staff_user_id", userId).order("created_at", { ascending: false }),
      supabase.from("beds").select("*").eq("staff_user_id", userId).order("bed_id", { ascending: true }),
      supabase.from("stock").select("*").eq("staff_user_id", userId).order("item_name", { ascending: true }),
      supabase.from("surgeries").select("*").eq("staff_user_id", userId).order("surgery_date", { ascending: true }),
      supabase.from("appointments").select("id, appointment_type, appointment_date, appointment_time, doctor_name, user_id").eq("hospital_id", "staff").order("appointment_date", { ascending: true }),
    ]);

    if (patientsRes.data) setPatients(patientsRes.data);
    if (bedsRes.data) setBeds(bedsRes.data);
    if (stockRes.data) setStock(stockRes.data);
    if (surgeriesRes.data) setSurgeries(surgeriesRes.data);
    if (appointmentsRes.data) {
      const formattedAppointments = appointmentsRes.data.map(apt => ({
        ...apt,
        patient_name: "Patient" // We'll need to join with patient profiles later
      }));
      setStaffAppointments(formattedAppointments as StaffAppointment[]);
    }
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    fetchData();

    // Set up realtime subscriptions
    const patientsChannel = supabase
      .channel("staff-patients-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "staff_patients", filter: `staff_user_id=eq.${userId}` },
        () => fetchData()
      )
      .subscribe();

    const bedsChannel = supabase
      .channel("beds-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "beds", filter: `staff_user_id=eq.${userId}` },
        () => fetchData()
      )
      .subscribe();

    const stockChannel = supabase
      .channel("stock-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "stock", filter: `staff_user_id=eq.${userId}` },
        () => fetchData()
      )
      .subscribe();

    const surgeriesChannel = supabase
      .channel("surgeries-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "surgeries", filter: `staff_user_id=eq.${userId}` },
        () => fetchData()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(patientsChannel);
      supabase.removeChannel(bedsChannel);
      supabase.removeChannel(stockChannel);
      supabase.removeChannel(surgeriesChannel);
    };
  }, [userId, fetchData]);

  return { patients, beds, stock, surgeries, staffAppointments, loading, refetch: fetchData };
};
