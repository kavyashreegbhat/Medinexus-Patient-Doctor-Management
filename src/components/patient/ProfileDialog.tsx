import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
}

export const ProfileDialog = ({ open, onOpenChange, userId }: ProfileDialogProps) => {
  const { toast } = useToast();
  const [profile, setProfile] = useState<any>(null);
  const [formData, setFormData] = useState({
    full_name: "",
    contact_info: "",
    date_of_birth: "",
    hospital_name: "",
    address: "",
    blood_group: "",
    emergency_contact_1: "",
    emergency_contact_2: "",
  });

  useEffect(() => {
    if (open && userId) {
      fetchProfile();
    }
  }, [open, userId]);

  const fetchProfile = async () => {
    const { data } = await supabase.from("patient_profiles").select("*").eq("user_id", userId).single();

    if (data) {
      setProfile(data);
      setFormData({
        full_name: data.full_name || "",
        contact_info: data.contact_info || "",
        date_of_birth: data.date_of_birth || "",
        hospital_name: data.hospital_name || "",
        address: data.address || "",
        blood_group: data.blood_group || "",
        emergency_contact_1: data.emergency_contact_1 || "",
        emergency_contact_2: data.emergency_contact_2 || "",
      });
    }
  };

  const handleSave = async () => {
    const { error } = await supabase
      .from("patient_profiles")
      .update(formData)
      .eq("user_id", userId);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Profile updated successfully" });
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>View & Edit Profile</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] pr-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Contact Number</Label>
              <Input
                value={formData.contact_info}
                onChange={(e) => setFormData({ ...formData, contact_info: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Date of Birth</Label>
              <Input
                type="date"
                value={formData.date_of_birth}
                onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Hospital Name</Label>
              <Input
                value={formData.hospital_name}
                onChange={(e) => setFormData({ ...formData, hospital_name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Input
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Blood Group</Label>
              <Input
                value={formData.blood_group}
                onChange={(e) => setFormData({ ...formData, blood_group: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Emergency Contact 1</Label>
              <Input
                value={formData.emergency_contact_1}
                onChange={(e) => setFormData({ ...formData, emergency_contact_1: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Emergency Contact 2</Label>
              <Input
                value={formData.emergency_contact_2}
                onChange={(e) => setFormData({ ...formData, emergency_contact_2: e.target.value })}
              />
            </div>
            <Button onClick={handleSave} className="w-full mt-4">
              Save Changes
            </Button>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
