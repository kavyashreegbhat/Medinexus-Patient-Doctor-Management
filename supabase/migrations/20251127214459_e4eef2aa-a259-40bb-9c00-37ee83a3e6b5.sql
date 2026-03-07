-- Add patient information fields to surgeries table for separate tracking
ALTER TABLE public.surgeries
ADD COLUMN patient_age INTEGER,
ADD COLUMN patient_blood_group TEXT,
ADD COLUMN patient_allergies TEXT,
ADD COLUMN patient_disease TEXT,
ADD COLUMN patient_height NUMERIC,
ADD COLUMN patient_weight NUMERIC;