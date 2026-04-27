interface BloodPressureReading {
  value: number;
  levels: string;
}

interface DiagnosisEntry {
  month: string;
  year: number;
  blood_pressure: {
    systolic: BloodPressureReading;
    diastolic: BloodPressureReading;
  };
  heart_rate: {
    value: number;
    levels: string;
  };
  respiratory_rate: {
    value: number;
    levels: string;
  };
  temperature: {
    value: number;
    levels: string;
  };
}

interface DiagnosticItem {
  name: string;
  description: string;
  status: string;
}

interface Patient {
  name: string;
  gender: string;
  age: number;
  profile_picture: string;
  date_of_birth: string;
  phone_number: string;
  emergency_contact: string;
  insurance_type: string;
  diagnosis_history: DiagnosisEntry[];
  diagnostic_list: DiagnosticItem[];
  lab_results: string[];
}
