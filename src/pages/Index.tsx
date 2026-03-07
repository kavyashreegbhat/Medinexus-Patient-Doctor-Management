import { Link } from "react-router-dom";
import { Users, Stethoscope, Heart, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="py-8 px-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1 justify-center">
            <Activity className="w-8 h-8 text-primary" />
            <Heart className="w-8 h-8 text-primary" />
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 pb-16">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-primary via-primary to-foreground bg-clip-text text-transparent">
              MediNexus
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground mb-6">
              The Intelligent Medical Control Hub
            </p>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Revolutionizing healthcare management with real-time patient care, emergency
              response, and comprehensive medical oversight
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Patient Portal Card */}
            <Card className="bg-card border-border hover:border-primary transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-left-8 duration-700">
              <CardContent className="p-8 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6 animate-pulse">
                  <Users className="w-12 h-12 text-primary" />
                </div>
                
                <h2 className="text-3xl font-bold mb-4 text-foreground">Patient Portal</h2>
                <p className="text-muted-foreground mb-6">
                  Access your medical records, track medications, schedule appointments, and
                  monitor your health journey
                </p>
                
                <ul className="text-sm text-muted-foreground space-y-2 mb-8 text-left w-full max-w-xs">
                  <li>• Health Score Tracking</li>
                  <li>• Medication Reminders</li>
                  <li>• Appointment Management</li>
                  <li>• Symptom Logging</li>
                </ul>

                <Button 
                  asChild 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  <Link to="/patient/auth">Enter Patient Portal</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Staff Portal Card */}
            <Card className="bg-card border-border hover:border-secondary transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-right-8 duration-700">
              <CardContent className="p-8 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-secondary/10 flex items-center justify-center mb-6 animate-pulse">
                  <Stethoscope className="w-12 h-12 text-secondary" />
                </div>
                
                <h2 className="text-3xl font-bold mb-4 text-foreground">Staff Portal</h2>
                <p className="text-muted-foreground mb-6">
                  Manage patients, inventory, surgeries, beds, and emergency responses with
                  intelligent automation
                </p>
                
                <ul className="text-sm text-muted-foreground space-y-2 mb-8 text-left w-full max-w-xs">
                  <li>• Patient Management</li>
                  <li>• Real-time Emergency SoS</li>
                  <li>• Bed & Surgery Tracking</li>
                  <li>• Inventory Management</li>
                </ul>

                <Button 
                  asChild 
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold"
                >
                  <Link to="/staff/auth">Enter Staff Portal</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-4 border-t border-border">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          Secure • Real-time • HIPAA Compliant • 24/7 Access
        </div>
      </footer>
    </div>
  );
};

export default Index;
