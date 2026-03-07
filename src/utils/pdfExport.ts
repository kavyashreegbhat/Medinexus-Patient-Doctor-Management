import jsPDF from "jspdf";
import { Medication, Appointment, MedicalHistory, Symptom } from "@/hooks/usePatientData";

interface PatientProfile {
  full_name: string;
  email: string;
  date_of_birth?: string;
  blood_group?: string;
  contact_info?: string;
  emergency_contact_1?: string;
  emergency_contact_2?: string;
  hospital_name?: string;
}

export const generateMedicalReportPDF = (
  profile: PatientProfile,
  medications: Medication[],
  appointments: Appointment[],
  medicalHistory: MedicalHistory[],
  symptoms: Symptom[]
) => {
  const doc = new jsPDF();
  let yPos = 20;

  // Header
  doc.setFontSize(20);
  doc.setTextColor(16, 185, 231); // Primary color
  doc.text("MediNexus Medical Report", 105, yPos, { align: "center" });
  
  yPos += 10;
  doc.setFontSize(10);
  doc.setTextColor(128, 128, 128);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 105, yPos, { align: "center" });
  
  yPos += 15;
  doc.setDrawColor(16, 185, 231);
  doc.line(20, yPos, 190, yPos);
  yPos += 10;

  // Patient Information
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text("Patient Information", 20, yPos);
  yPos += 8;

  doc.setFontSize(10);
  const patientInfo = [
    `Name: ${profile.full_name}`,
    `Email: ${profile.email}`,
    `Date of Birth: ${profile.date_of_birth || "N/A"}`,
    `Blood Group: ${profile.blood_group || "N/A"}`,
    `Contact: ${profile.contact_info || "N/A"}`,
    `Emergency Contact 1: ${profile.emergency_contact_1 || "N/A"}`,
    `Emergency Contact 2: ${profile.emergency_contact_2 || "N/A"}`,
    `Hospital: ${profile.hospital_name || "N/A"}`,
  ];

  patientInfo.forEach(info => {
    doc.text(info, 25, yPos);
    yPos += 6;
  });

  yPos += 5;

  // Medications
  if (medications.length > 0) {
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Current Medications", 20, yPos);
    yPos += 8;

    doc.setFontSize(9);
    medications.forEach((med, idx) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.text(`${idx + 1}. ${med.medication_name}`, 25, yPos);
      yPos += 5;
      doc.text(`   Dosage: ${med.dosage} | Frequency: ${med.frequency}`, 25, yPos);
      yPos += 5;
      doc.text(`   Times: ${med.times.join(", ")}`, 25, yPos);
      yPos += 5;
      doc.text(`   Start: ${new Date(med.start_date).toLocaleDateString()}`, 25, yPos);
      yPos += 7;
    });
  }

  // Appointments
  if (appointments.length > 0) {
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    
    yPos += 5;
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Upcoming Appointments", 20, yPos);
    yPos += 8;

    doc.setFontSize(9);
    appointments.forEach((appt, idx) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.text(`${idx + 1}. ${appt.appointment_type}`, 25, yPos);
      yPos += 5;
      doc.text(`   Doctor: ${appt.doctor_name}`, 25, yPos);
      yPos += 5;
      doc.text(`   Date: ${new Date(appt.appointment_date).toLocaleDateString()} at ${appt.appointment_time}`, 25, yPos);
      yPos += 7;
    });
  }

  // Medical History
  if (medicalHistory.length > 0) {
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    
    yPos += 5;
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Medical History", 20, yPos);
    yPos += 8;

    doc.setFontSize(9);
    medicalHistory.forEach((record, idx) => {
      if (yPos > 260) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.text(`${idx + 1}. ${record.condition}`, 25, yPos);
      yPos += 5;
      doc.text(`   Diagnosed: ${new Date(record.diagnosis_date).toLocaleDateString()}`, 25, yPos);
      yPos += 5;
      if (record.treatment) {
        const splitText = doc.splitTextToSize(`   Treatment: ${record.treatment}`, 160);
        doc.text(splitText, 25, yPos);
        yPos += splitText.length * 5;
      }
      if (record.medications) {
        doc.text(`   Medications: ${record.medications}`, 25, yPos);
        yPos += 5;
      }
      yPos += 3;
    });
  }

  // Recent Symptoms
  if (symptoms.length > 0) {
    if (yPos > 250) {
      doc.addPage();
      yPos = 20;
    }
    
    yPos += 5;
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Recent Symptoms", 20, yPos);
    yPos += 8;

    doc.setFontSize(9);
    symptoms.slice(0, 10).forEach((symptom, idx) => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.text(`${idx + 1}. ${new Date(symptom.symptom_date).toLocaleDateString()}`, 25, yPos);
      yPos += 5;
      const splitText = doc.splitTextToSize(`   ${symptom.description}`, 160);
      doc.text(splitText, 25, yPos);
      yPos += splitText.length * 5 + 3;
    });
  }

  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text(
      `MediNexus - Confidential Medical Record - Page ${i} of ${pageCount}`,
      105,
      285,
      { align: "center" }
    );
  }

  // Save the PDF
  const fileName = `MedicalReport_${profile.full_name.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.pdf`;
  doc.save(fileName);
};
