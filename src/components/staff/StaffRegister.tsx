import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { nameValidation, emailValidation, passwordValidation, phoneValidation, alphanumericValidation } from "@/lib/validation";

const registerSchema = z.object({
  fullName: nameValidation,
  staffId: alphanumericValidation,
  email: emailValidation,
  password: passwordValidation,
  bloodGroup: z.string().optional(),
  contactInfo: phoneValidation.optional().or(z.literal("")),
  address: z.string().optional(),
  dateOfBirth: z.string().optional(),
  hospitalName: z.string().optional(),
  hospitalId: z.string().optional(),
});

type RegisterFormData = z.infer<typeof registerSchema>;

const StaffRegister = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
      // Create auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          emailRedirectTo: `${window.location.origin}/staff/dashboard`,
        },
      });

      if (authError) throw authError;

      if (authData.user) {
        // Create staff profile
        const { error: profileError } = await supabase
          .from("staff_profiles")
          .insert({
            user_id: authData.user.id,
            full_name: data.fullName,
            staff_id: data.staffId,
            email: data.email,
            blood_group: data.bloodGroup || null,
            contact_info: data.contactInfo || null,
            address: data.address || null,
            date_of_birth: data.dateOfBirth || null,
            hospital_name: data.hospitalName || null,
            hospital_id: data.hospitalId || null,
          });

        if (profileError) throw profileError;

        toast({
          title: "Registration Successful!",
          description: "Welcome to MediNexus Staff Portal",
        });

        setTimeout(() => {
          navigate("/staff/dashboard");
        }, 2000);
      }
    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error.message || "Unable to create account. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
      <div>
        <Label htmlFor="fullName">Full Name *</Label>
        <Input id="fullName" {...register("fullName")} className="bg-background/50" />
        {errors.fullName && <p className="text-sm text-destructive mt-1">{errors.fullName.message}</p>}
      </div>

      <div>
        <Label htmlFor="staffId">Staff ID *</Label>
        <Input id="staffId" {...register("staffId")} className="bg-background/50" />
        {errors.staffId && <p className="text-sm text-destructive mt-1">{errors.staffId.message}</p>}
      </div>

      <div>
        <Label htmlFor="email">Email ID *</Label>
        <Input id="email" type="email" {...register("email")} className="bg-background/50" />
        {errors.email && <p className="text-sm text-destructive mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <Label htmlFor="password">Password *</Label>
        <Input id="password" type="password" {...register("password")} className="bg-background/50" />
        {errors.password && <p className="text-sm text-destructive mt-1">{errors.password.message}</p>}
      </div>

      <div>
        <Label htmlFor="bloodGroup">Blood Group</Label>
        <Input id="bloodGroup" placeholder="e.g., O+, A-" {...register("bloodGroup")} className="bg-background/50" />
      </div>

      <div>
        <Label htmlFor="contactInfo">Contact Info</Label>
        <Input id="contactInfo" placeholder="Phone number" {...register("contactInfo")} className="bg-background/50" />
      </div>

      <div>
        <Label htmlFor="address">Address</Label>
        <Input id="address" {...register("address")} className="bg-background/50" />
      </div>

      <div>
        <Label htmlFor="dateOfBirth">Date of Birth</Label>
        <Input id="dateOfBirth" type="date" {...register("dateOfBirth")} className="bg-background/50" />
      </div>

      <div>
        <Label htmlFor="hospitalName">Hospital Name</Label>
        <Input id="hospitalName" {...register("hospitalName")} className="bg-background/50" />
      </div>

      <div>
        <Label htmlFor="hospitalId">Hospital ID</Label>
        <Input id="hospitalId" {...register("hospitalId")} className="bg-background/50" />
      </div>

      <Button type="submit" disabled={isLoading} className="w-full bg-secondary hover:bg-secondary/90">
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Register
      </Button>
    </form>
  );
};

export default StaffRegister;
