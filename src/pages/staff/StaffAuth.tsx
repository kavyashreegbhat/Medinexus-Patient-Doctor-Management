import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StaffLogin from "@/components/staff/StaffLogin";
import StaffRegister from "@/components/staff/StaffRegister";
import { ThemeToggle } from "@/components/ThemeToggle";

const StaffAuth = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        <Card className="bg-card border-border">
          <CardContent className="pt-8 pb-8 px-6">
            <div className="flex flex-col items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <Stethoscope className="w-8 h-8 text-secondary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Staff Portal</h1>
              <p className="text-muted-foreground text-center">
                Access hospital management system
              </p>
            </div>

            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="register">Register</TabsTrigger>
              </TabsList>

              <TabsContent value="signin">
                <StaffLogin />
              </TabsContent>

              <TabsContent value="register">
                <StaffRegister />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StaffAuth;
