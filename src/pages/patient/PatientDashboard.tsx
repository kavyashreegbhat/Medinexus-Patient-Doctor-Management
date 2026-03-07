import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, LogOut, Heart, User, Download, MessageSquare } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePatientData } from "@/hooks/usePatientData";
import { useNotifications } from "@/hooks/useNotifications";
import { DashboardOverview } from "@/components/patient/DashboardOverview";
import { MedicationsTab } from "@/components/patient/MedicationsTab";
import { AppointmentsTab } from "@/components/patient/AppointmentsTab";
import { CalendarTab } from "@/components/patient/CalendarTab";
import { MedicalHistoryTab } from "@/components/patient/MedicalHistoryTab";
import { SymptomLogTab } from "@/components/patient/SymptomLogTab";
import { ProfileDialog } from "@/components/patient/ProfileDialog";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AIHealthAssistant } from "@/components/patient/AIHealthAssistant";
import { generateMedicalReportPDF } from "@/utils/pdfExport";

const PatientDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const { medications, appointments, medicalHistory, symptoms, refetch } = usePatientData(profile?.user_id);
  useNotifications(medications, appointments);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/patient/auth");
        return;
      }

      const { data: patientProfile } = await supabase
        .from("patient_profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (!patientProfile) {
        navigate("/patient/auth");
        return;
      }

      setProfile(patientProfile);
      
      // Hide welcome message after 5 seconds
      setTimeout(() => {
        setShowWelcome(false);
      }, 5000);
    } catch (error) {
      console.error("Error checking user:", error);
      navigate("/patient/auth");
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

  const handleExportPDF = () => {
    if (!profile) return;
    
    generateMedicalReportPDF(profile, medications, appointments, medicalHistory, symptoms);
    toast({
      title: "Success",
      description: "Medical report downloaded successfully",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (showWelcome) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center animate-in fade-in zoom-in duration-1000">
          <Heart className="w-24 h-24 text-primary mx-auto mb-6 animate-pulse" />
          <h1 className="text-5xl font-bold text-foreground mb-4">
            Welcome, {profile?.full_name}!
          </h1>
          <p className="text-xl text-muted-foreground">
            Accessing Patient Portal...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-4">
            <Heart className="w-12 h-12 text-primary" />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">Welcome, {profile?.full_name}</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <ThemeToggle />
            <Button onClick={handleExportPDF} variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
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

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="ai-assistant">
              <MessageSquare className="w-4 h-4 mr-2" />
              AI Assistant
            </TabsTrigger>
            <TabsTrigger value="medications">Medications</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
            <TabsTrigger value="medical-history">Medical History</TabsTrigger>
            <TabsTrigger value="symptom-log">Symptom Log</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <DashboardOverview medications={medications} appointments={appointments} symptoms={symptoms} />
          </TabsContent>

          <TabsContent value="ai-assistant">
            <AIHealthAssistant />
          </TabsContent>

          <TabsContent value="medications">
            <MedicationsTab medications={medications} userId={profile.user_id} refetch={refetch} />
          </TabsContent>

          <TabsContent value="appointments">
            <AppointmentsTab appointments={appointments} userId={profile.user_id} refetch={refetch} />
          </TabsContent>

          <TabsContent value="calendar">
            <CalendarTab medications={medications} appointments={appointments} />
          </TabsContent>

          <TabsContent value="medical-history">
            <MedicalHistoryTab medicalHistory={medicalHistory} userId={profile.user_id} refetch={refetch} />
          </TabsContent>

          <TabsContent value="symptom-log">
            <SymptomLogTab symptoms={symptoms} userId={profile.user_id} refetch={refetch} />
          </TabsContent>
        </Tabs>

        <ProfileDialog open={profileDialogOpen} onOpenChange={setProfileDialogOpen} userId={profile?.user_id} />
      </div>
    </div>
  );
};

export default PatientDashboard;
