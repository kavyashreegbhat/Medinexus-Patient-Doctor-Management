-- Enable realtime for all patient portal tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.medications;
ALTER PUBLICATION supabase_realtime ADD TABLE public.appointments;
ALTER PUBLICATION supabase_realtime ADD TABLE public.medical_history;
ALTER PUBLICATION supabase_realtime ADD TABLE public.symptoms;