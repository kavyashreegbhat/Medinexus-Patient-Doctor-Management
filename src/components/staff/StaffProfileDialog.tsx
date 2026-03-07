import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface StaffProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
}

export const StaffProfileDialog = ({ open, onOpenChange, userId }: StaffProfileDialogProps) => {
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (open && userId) {
      fetchProfile();
    }
  }, [open, userId]);

  const fetchProfile = async () => {
    const { data } = await supabase
      .from("staff_profiles")
      .select("*")
      .eq("user_id", userId)
      .single();
    
    if (data) setProfile(data);
  };

  const handleSave = async () => {
    setLoading(true);
    const { error } = await supabase
      .from("staff_profiles")
      .update({
        full_name: profile.full_name,
        contact_info: profile.contact_info,
        date_of_birth: profile.date_of_birth,
        hospital_name: profile.hospital_name,
        hospital_id: profile.hospital_id,
        address: profile.address,
        blood_group: profile.blood_group,
      })
      .eq("user_id", userId);

    setLoading(false);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: "Profile updated successfully",
      });
      onOpenChange(false);
    }
  };

  if (!profile) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>View & Edit Profile</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label>Full Name</Label>
            <Input
              value={profile.full_name || ""}
              onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
            />
          </div>

          <div>
            <Label>Contact Number</Label>
            <Input
              value={profile.contact_info || ""}
              onChange={(e) => setProfile({ ...profile, contact_info: e.target.value })}
            />
          </div>

          <div>
            <Label>Date of Birth</Label>
            <Input
              type="date"
              value={profile.date_of_birth || ""}
              onChange={(e) => setProfile({ ...profile, date_of_birth: e.target.value })}
            />
          </div>

          <div>
            <Label>Hospital Name</Label>
            <Input
              value={profile.hospital_name || ""}
              onChange={(e) => setProfile({ ...profile, hospital_name: e.target.value })}
            />
          </div>

          <div>
            <Label>Hospital ID</Label>
            <Input
              value={profile.hospital_id || ""}
              onChange={(e) => setProfile({ ...profile, hospital_id: e.target.value })}
            />
          </div>

          <div>
            <Label>Staff ID</Label>
            <Input value={profile.staff_id || ""} disabled />
          </div>

          <div>
            <Label>Address</Label>
            <Input
              value={profile.address || ""}
              onChange={(e) => setProfile({ ...profile, address: e.target.value })}
            />
          </div>

          <div>
            <Label>Blood Group</Label>
            <Input
              value={profile.blood_group || ""}
              onChange={(e) => setProfile({ ...profile, blood_group: e.target.value })}
            />
          </div>

          <div>
            <Label>Email</Label>
            <Input value={profile.email || ""} disabled />
          </div>

          <Button onClick={handleSave} disabled={loading} className="w-full">
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
