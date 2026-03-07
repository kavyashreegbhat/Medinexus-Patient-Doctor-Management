-- Create staff_patients table
CREATE TABLE public.staff_patients (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  staff_user_id UUID NOT NULL,
  patient_name TEXT NOT NULL,
  age INTEGER NOT NULL,
  department TEXT NOT NULL,
  disease TEXT NOT NULL,
  emergency_contact_1 TEXT NOT NULL,
  emergency_contact_2 TEXT NOT NULL,
  is_emergency_case BOOLEAN NOT NULL DEFAULT false,
  visited_before BOOLEAN NOT NULL DEFAULT false,
  height DECIMAL,
  weight DECIMAL,
  blood_group TEXT,
  allergies TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create beds table
CREATE TABLE public.beds (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  staff_user_id UUID NOT NULL,
  bed_id TEXT NOT NULL,
  serial_number TEXT NOT NULL,
  bed_type TEXT NOT NULL,
  department TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Available',
  patient_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create stock table
CREATE TABLE public.stock (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  staff_user_id UUID NOT NULL,
  item_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  low_stock_limit INTEGER NOT NULL DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create surgeries table
CREATE TABLE public.surgeries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  staff_user_id UUID NOT NULL,
  patient_name TEXT NOT NULL,
  operation_type TEXT NOT NULL,
  doctor_name TEXT NOT NULL,
  surgery_date DATE NOT NULL,
  surgery_time TIME NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  pre_op_medications TEXT,
  pre_op_fasting BOOLEAN,
  pre_op_notes TEXT,
  post_op_medications TEXT,
  post_op_bleeding BOOLEAN,
  post_op_discharge BOOLEAN,
  post_op_wound_dressing TEXT,
  post_op_stable BOOLEAN,
  post_op_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.staff_patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.beds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.surgeries ENABLE ROW LEVEL SECURITY;

-- RLS Policies for staff_patients
CREATE POLICY "Staff can view their own patients" ON public.staff_patients FOR SELECT USING (auth.uid() = staff_user_id);
CREATE POLICY "Staff can insert their own patients" ON public.staff_patients FOR INSERT WITH CHECK (auth.uid() = staff_user_id);
CREATE POLICY "Staff can update their own patients" ON public.staff_patients FOR UPDATE USING (auth.uid() = staff_user_id);
CREATE POLICY "Staff can delete their own patients" ON public.staff_patients FOR DELETE USING (auth.uid() = staff_user_id);

-- RLS Policies for beds
CREATE POLICY "Staff can view their own beds" ON public.beds FOR SELECT USING (auth.uid() = staff_user_id);
CREATE POLICY "Staff can insert their own beds" ON public.beds FOR INSERT WITH CHECK (auth.uid() = staff_user_id);
CREATE POLICY "Staff can update their own beds" ON public.beds FOR UPDATE USING (auth.uid() = staff_user_id);
CREATE POLICY "Staff can delete their own beds" ON public.beds FOR DELETE USING (auth.uid() = staff_user_id);

-- RLS Policies for stock
CREATE POLICY "Staff can view their own stock" ON public.stock FOR SELECT USING (auth.uid() = staff_user_id);
CREATE POLICY "Staff can insert their own stock" ON public.stock FOR INSERT WITH CHECK (auth.uid() = staff_user_id);
CREATE POLICY "Staff can update their own stock" ON public.stock FOR UPDATE USING (auth.uid() = staff_user_id);
CREATE POLICY "Staff can delete their own stock" ON public.stock FOR DELETE USING (auth.uid() = staff_user_id);

-- RLS Policies for surgeries
CREATE POLICY "Staff can view their own surgeries" ON public.surgeries FOR SELECT USING (auth.uid() = staff_user_id);
CREATE POLICY "Staff can insert their own surgeries" ON public.surgeries FOR INSERT WITH CHECK (auth.uid() = staff_user_id);
CREATE POLICY "Staff can update their own surgeries" ON public.surgeries FOR UPDATE USING (auth.uid() = staff_user_id);
CREATE POLICY "Staff can delete their own surgeries" ON public.surgeries FOR DELETE USING (auth.uid() = staff_user_id);

-- Add triggers for updated_at
CREATE TRIGGER update_staff_patients_updated_at BEFORE UPDATE ON public.staff_patients FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER update_beds_updated_at BEFORE UPDATE ON public.beds FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER update_stock_updated_at BEFORE UPDATE ON public.stock FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER update_surgeries_updated_at BEFORE UPDATE ON public.surgeries FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.staff_patients;
ALTER PUBLICATION supabase_realtime ADD TABLE public.beds;
ALTER PUBLICATION supabase_realtime ADD TABLE public.stock;
ALTER PUBLICATION supabase_realtime ADD TABLE public.surgeries;