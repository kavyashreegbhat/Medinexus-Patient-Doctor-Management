import { z } from "zod";

// Name validation: Only letters, spaces, hyphens, and apostrophes
export const nameValidation = z
  .string()
  .trim()
  .min(1, "Name is required")
  .max(100, "Name must be less than 100 characters")
  .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes");

// Phone validation: Only digits, spaces, hyphens, parentheses, and plus
export const phoneValidation = z
  .string()
  .trim()
  .min(1, "Phone number is required")
  .regex(/^[\d\s\-\(\)\+]+$/, "Phone number can only contain digits and common phone characters")
  .min(10, "Phone number must be at least 10 digits")
  .max(20, "Phone number must be less than 20 characters");

// Email validation
export const emailValidation = z
  .string()
  .trim()
  .email("Invalid email address")
  .max(255, "Email must be less than 255 characters");

// Password validation
export const passwordValidation = z
  .string()
  .min(6, "Password must be at least 6 characters");

// Age validation: Positive number between 0 and 150
export const ageValidation = z
  .number()
  .int("Age must be a whole number")
  .min(0, "Age must be positive")
  .max(150, "Please enter a valid age");

// Quantity validation: Positive number
export const quantityValidation = z
  .number()
  .int("Quantity must be a whole number")
  .min(0, "Quantity must be positive");

// Text input validation with no numbers
export const textOnlyValidation = z
  .string()
  .trim()
  .min(1, "This field is required")
  .regex(/^[^0-9]*$/, "This field cannot contain numbers");

// Alphanumeric validation (for IDs, etc.)
export const alphanumericValidation = z
  .string()
  .trim()
  .min(1, "This field is required")
  .regex(/^[a-zA-Z0-9\s\-_]+$/, "Only letters, numbers, spaces, hyphens, and underscores allowed");

// Helper function to format phone number input (removes non-digit characters for validation)
export const formatPhoneForValidation = (phone: string): string => {
  return phone.replace(/\D/g, '');
};

// Helper function to prevent number input in name fields
export const handleNameInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (/[0-9]/.test(e.key)) {
    e.preventDefault();
  }
};

// Helper function to allow only numbers in number fields
export const handleNumberInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (!/[0-9]/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Delete' && e.key !== 'Tab' && e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') {
    e.preventDefault();
  }
};
