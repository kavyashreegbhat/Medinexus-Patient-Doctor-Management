import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface NotificationParams {
  phoneNumber: string;
  message: string;
  type: 'sms' | 'whatsapp';
}

export const useEmergencyNotification = () => {
  const sendNotification = async ({ phoneNumber, message, type }: NotificationParams) => {
    try {
      const { data, error } = await supabase.functions.invoke('send-notification', {
        body: { phoneNumber, message, type }
      });

      if (error) throw error;

      toast({
        title: "Notification Sent",
        description: `${type.toUpperCase()} sent to ${phoneNumber}`,
      });

      return { success: true, data };
    } catch (error: any) {
      console.error('Error sending notification:', error);
      toast({
        title: "Failed to Send",
        description: error.message || `Could not send ${type}`,
        variant: "destructive",
      });
      return { success: false, error };
    }
  };

  return { sendNotification };
};
