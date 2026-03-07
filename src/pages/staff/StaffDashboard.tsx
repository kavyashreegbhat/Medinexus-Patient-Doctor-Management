import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, LogOut, Stethoscope, Users, Bed, Package, Activity, Calendar, User, BarChart3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useStaffData } from "@/hooks/useStaffData";
import { PatientsTab } from "@/components/staff/PatientsTab";
import { AppointmentsTab } from "@/components/staff/AppointmentsTab";
import { BedsTab } from "@/components/staff/BedsTab";
import { StockTab } from "@/components/staff/StockTab";
import { SurgeryTab } from "@/components/staff/SurgeryTab";
import { StaffProfileDialog } from "@/components/staff/StaffProfileDialog";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StaffAnalytics } from "@/components/staff/StaffAnalytics";

const StaffDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [userId, setUserId] = useState<string>("");
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { patients, beds, stock, surgeries, staffAppointments, refetch } = useStaffData(userId);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/staff/auth");
        return;
      }

      const { data: staffProfile } = await supabase
        .from("staff_profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (!staffProfile) {
        navigate("/staff/auth");
        return;
      }

      setProfile(staffProfile);
      setUserId(user.id);
      
      // Hide welcome message after 3 seconds
      setTimeout(() => {
        setShowWelcome(false);
      }, 3000);
    } catch (error) {
      console.error("Error checking user:", error);
      navigate("/staff/auth");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-secondary" />
      </div>
    );
  }

  if (showWelcome) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center animate-in fade-in zoom-in duration-1000">
          <Stethoscope className="w-24 h-24 text-secondary mx-auto mb-6 animate-pulse" />
          <h1 className="text-5xl font-bold text-foreground mb-4">
            Welcome, {profile?.full_name}!
          </h1>
          <p className="text-xl text-muted-foreground">
            Accessing Staff Portal...
          </p>
        </div>
      </div>
    );
  }

  const todaysSurgeries = surgeries.filter(s => s.surgery_date === new Date().toISOString().split('T')[0]).length;
  const availableBeds = beds.filter(b => b.status === "Available").length;
  const lowStockCount = stock.filter(item => item.quantity < item.low_stock_limit).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card/50 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Stethoscope className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Welcome, {profile?.full_name}</h1>
                <p className="text-sm text-muted-foreground">Hospital: {profile?.hospital_name || "H001"}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <ThemeToggle />
              <Button onClick={() => setProfileDialogOpen(true)} variant="outline">
                <User className="mr-2 h-4 w-4" />
                View Profile
              </Button>
              <Button onClick={handleLogout} variant="outline">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Total Patients</h3>
                <p className="text-3xl font-bold text-primary">{patients.length}</p>
              </div>
              <Users className="w-12 h-12 text-primary" />
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Available Beds</h3>
                <p className="text-3xl font-bold text-green-500">{availableBeds}</p>
              </div>
              <Bed className="w-12 h-12 text-green-500" />
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Low Stock Items</h3>
                <p className="text-3xl font-bold text-yellow-500">{lowStockCount}</p>
              </div>
              <Package className="w-12 h-12 text-yellow-500" />
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Surgeries Today</h3>
                <p className="text-3xl font-bold text-red-500">{todaysSurgeries}</p>
              </div>
              <Activity className="w-12 h-12 text-red-500" />
            </div>
          </div>
        </div>

        <Tabs defaultValue="patients" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="patients">
              <Users className="w-4 h-4 mr-2" />
              Patients
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="appointments">
              <Calendar className="w-4 h-4 mr-2" />
              Appointments
            </TabsTrigger>
            <TabsTrigger value="beds">
              <Bed className="w-4 h-4 mr-2" />
              Beds
            </TabsTrigger>
            <TabsTrigger value="stock">
              <Package className="w-4 h-4 mr-2" />
              Stock
            </TabsTrigger>
            <TabsTrigger value="surgery">
              <Activity className="w-4 h-4 mr-2" />
              Surgery
            </TabsTrigger>
          </TabsList>

          <TabsContent value="patients" className="mt-6">
            <PatientsTab patients={patients} userId={userId} refetch={refetch} profile={profile} />
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <StaffAnalytics stock={stock} beds={beds} surgeries={surgeries} />
          </TabsContent>

          <TabsContent value="appointments" className="mt-6">
            <AppointmentsTab appointments={staffAppointments} userId={userId} refetch={refetch} />
          </TabsContent>

          <TabsContent value="beds" className="mt-6">
            <BedsTab beds={beds} userId={userId} refetch={refetch} />
          </TabsContent>

          <TabsContent value="stock" className="mt-6">
            <StockTab stock={stock} userId={userId} refetch={refetch} />
          </TabsContent>

          <TabsContent value="surgery" className="mt-6">
            <SurgeryTab surgeries={surgeries} userId={userId} refetch={refetch} />
          </TabsContent>
        </Tabs>
      </div>

      <StaffProfileDialog
        open={profileDialogOpen}
        onOpenChange={setProfileDialogOpen}
        userId={userId}
      />
    </div>
  );
};

export default StaffDashboard;
