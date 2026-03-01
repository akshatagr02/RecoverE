import { FileText, CreditCard, Car, GraduationCap, Globe, ShieldCheck } from "lucide-react";

export interface RecoveryStep {
  title: string;
  description: string;
}

export interface DocumentInfo {
  id: string;
  title: string;
  icon: any;
  description: string;
  recoverySteps: RecoveryStep[];
  requiredDocuments: string[];
  officialLinks: { label: string; url: string }[];
  downloadableForms?: { label: string; url: string; description?: string }[];
  contacts: { label: string; phone?: string; email?: string }[];
  first24Hours?: string[];
  offlineProcess?: {
    title: string;
    steps: string[];
    locations?: string[];
  };
}

export const documents: DocumentInfo[] = [
  {
    id: "aadhaar",
    title: "Aadhaar Card",
    icon: ShieldCheck,
    description: "Your unique 12-digit identification number issued by UIDAI.",
    recoverySteps: [
      {
        title: "Visit UIDAI Website",
        description: "Go to the official UIDAI website (uidai.gov.in) and navigate to the 'My Aadhaar' section."
      },
      {
        title: "Select 'Retrieve EID/UID'",
        description: "Click on the 'Retrieve Lost or Forgotten EID/UID' option."
      },
      {
        title: "Enter Details",
        description: "Enter your full name, registered mobile number or email address, and the captcha code."
      },
      {
        title: "Verify OTP",
        description: "You will receive an OTP on your registered mobile/email. Enter it to verify."
      },
      {
        title: "Receive Aadhaar Number",
        description: "Your Aadhaar number will be sent to your registered mobile number."
      },
      {
        title: "Download e-Aadhaar",
        description: "Use the retrieved Aadhaar number to download your e-Aadhaar from the same portal."
      }
    ],
    requiredDocuments: [
      "Registered Mobile Number",
      "Email Address (if linked)",
      "Full Name (as per Aadhaar)"
    ],
    officialLinks: [
      { label: "UIDAI Official Website", url: "https://uidai.gov.in" },
      { label: "Retrieve EID/UID", url: "https://myaadhaar.uidai.gov.in/retrieve-eid-uid" }
    ],
    contacts: [
      { label: "UIDAI Helpdesk", phone: "1947", email: "help@uidai.gov.in" }
    ],
    first24Hours: [
      "Check if you have a digital copy (e-Aadhaar) or a photo of your Aadhaar stored on your phone or email.",
      "If you suspect identity theft, lock your biometrics immediately via the mAadhaar app or UIDAI website.",
      "Search your home for any previous xerox copies which might have the Aadhaar number."
    ],
    offlineProcess: {
      title: "Visit an Aadhaar Seva Kendra",
      steps: [
        "Locate the nearest Permanent Enrolment Centre or Aadhaar Seva Kendra.",
        "Carry any alternative identity proof (Voter ID, PAN, Passport, etc.).",
        "Fill out the correction/enrolment form.",
        "Provide your biometric details (fingerprints and iris scan) to retrieve your data.",
        "Pay a nominal fee (usually ₹30-₹50) for a printout of your Aadhaar."
      ],
      locations: ["Banks", "Post Offices", "BSNL Centres", "State Government Offices"]
    }
  },
  {
    id: "pan-card",
    title: "PAN Card",
    icon: CreditCard,
    description: "Permanent Account Number card issued by the Income Tax Department.",
    recoverySteps: [
      {
        title: "File FIR (If Stolen)",
        description: "If your PAN card was stolen, file an FIR at the nearest police station. This is optional for lost cards but recommended."
      },
      {
        title: "Visit NSDL or UTIITSL Website",
        description: "Go to the NSDL (Protean) or UTIITSL portal for PAN services."
      },
      {
        title: "Choose 'Reprint PAN Card'",
        description: "Select the option for 'Reprint of PAN Card' or 'Changes/Correction in PAN Data'."
      },
      {
        title: "Fill Application Form",
        description: "Fill out the online application form. You will need your existing PAN number."
      },
      {
        title: "Pay Fee",
        description: "Pay the nominal fee (approx. ₹50 for Indian address) online."
      },
      {
        title: "Submit & Track",
        description: "Submit the application. You will receive an acknowledgement number to track the status."
      }
    ],
    requiredDocuments: [
      "Existing PAN Number",
      "Proof of Identity (Aadhaar, Voter ID, etc.)",
      "Proof of Address",
      "Proof of Date of Birth"
    ],
    officialLinks: [
      { label: "NSDL (Protean) Portal", url: "https://www.onlineservices.nsdl.com/paam/ReprintEPan.html" },
      { label: "UTIITSL Portal", url: "https://www.pan.utiitsl.com/PAN/" }
    ],
    downloadableForms: [
      { label: "Request for New PAN Card or/and Changes or Correction in PAN Data Form", url: "https://www.incometaxindia.gov.in/forms/income-tax%20rules/103120000000007845.pdf", description: "Form to be used for reprint of PAN card or correction in PAN data." }
    ],
    contacts: [
      { label: "Income Tax Department", phone: "1800-180-1961" }
    ],
    first24Hours: [
      "If stolen with wallet, block all credit/debit cards immediately.",
      "File a 'Lost Article Report' or FIR at the nearest police station if you suspect theft.",
      "Note down your PAN number from old tax returns, salary slips, or bank statements."
    ],
    offlineProcess: {
      title: "Apply via PAN Agencies",
      steps: [
        "Visit a TIN-Facilitation Centre (TIN-FC) or PAN Centre managed by NSDL or UTIITSL.",
        "Obtain the 'Request for New PAN Card or/and Changes or Correction in PAN Data' form.",
        "Fill the form with black ink and paste two recent passport-sized photographs.",
        "Submit the form along with self-attested copies of proof of identity, address, and date of birth.",
        "Pay the processing fee via cash or demand draft."
      ],
      locations: ["TIN-Facilitation Centres", "PAN Centres", "Authorized Tax Consultants"]
    }
  },
  {
    id: "driving-license",
    title: "Driving License",
    icon: Car,
    description: "Official document permitting an individual to operate a motorized vehicle.",
    recoverySteps: [
      {
        title: "File FIR",
        description: "Visit the nearest police station and file an FIR for the lost license. Get a copy of the FIR."
      },
      {
        title: "Visit Parivahan Sewa Website",
        description: "Go to the Parivahan Sewa website (parivahan.gov.in) and select 'Driving License Related Services'."
      },
      {
        title: "Select State",
        description: "Choose the state where your license was issued."
      },
      {
        title: "Apply for Duplicate DL",
        description: "Select 'Apply for Duplicate DL' from the menu. Fill in your license number and date of birth."
      },
      {
        title: "Upload Documents",
        description: "Upload the FIR copy, address proof, and other required documents."
      },
      {
        title: "Pay Fees & Book Slot",
        description: "Pay the required fees and book an appointment at the RTO if necessary (some states allow fully online process)."
      }
    ],
    requiredDocuments: [
      "Copy of FIR / NCR",
      "Form LLD (Application for Duplicate DL)",
      "Proof of Address",
      "Proof of Identity",
      "Passport Size Photographs"
    ],
    officialLinks: [
      { label: "Parivahan Sewa", url: "https://parivahan.gov.in/parivahan/" }
    ],
    downloadableForms: [
      { label: "Form LLD", url: "https://vahan.parivahan.gov.in/vahan/vahan/ui/eapplication/form_lld.xhtml", description: "Application for the issue of Duplicate Driving License." }
    ],
    contacts: [
      { label: "Parivahan Helpdesk", phone: "0120-2459169", email: "helpdesk-mparivahan@gov.in" }
    ],
    first24Hours: [
      "File an FIR or a Non-Cognizable Report (NCR) at the local police station immediately. This is mandatory for a duplicate license.",
      "Do not drive without a license or the FIR copy (which acts as a temporary permit in some cases).",
      "Check DigiLocker or mParivahan app for a digital copy of your license."
    ],
    offlineProcess: {
      title: "Visit the RTO",
      steps: [
        "Visit the Regional Transport Office (RTO) that issued your original license.",
        "Collect Form LLD (for duplicate license) or download it beforehand.",
        "Submit the filled form along with the FIR copy, address proof, and fee receipt.",
        "Pay the duplicate license fee at the cash counter.",
        "You may need to get your biometrics verified again."
      ],
      locations: ["Regional Transport Office (RTO)"]
    }
  },
  {
    id: "academic-certificates",
    title: "Academic Certificates",
    icon: GraduationCap,
    description: "Mark sheets and degree certificates from school or university.",
    recoverySteps: [
      {
        title: "File FIR",
        description: "File an FIR for the lost certificates at the local police station."
      },
      {
        title: "Publish Newspaper Advertisement",
        description: "Publish a notice in a local newspaper stating the loss of certificates."
      },
      {
        title: "Prepare Affidavit",
        description: "Get an affidavit prepared on stamp paper, notarized, stating the details of the lost documents."
      },
      {
        title: "Contact Institution/Board",
        description: "Visit your school/college or the respective board/university website (e.g., CBSE, State Board)."
      },
      {
        title: "Submit Application",
        description: "Submit the application form for duplicate certificates along with the FIR, affidavit, and newspaper clipping."
      },
      {
        title: "Pay Fees",
        description: "Pay the prescribed fee for duplicate certificates."
      }
    ],
    requiredDocuments: [
      "Copy of FIR",
      "Affidavit on Stamp Paper",
      "Newspaper Advertisement Clipping",
      "Identity Proof",
      "Previous Marksheet Copies (if available)"
    ],
    officialLinks: [
      { label: "CBSE Duplicate Documents", url: "https://cbseit.in/cbse/web/dads/home.aspx" },
      { label: "DigiLocker (Digital Copies)", url: "https://www.digilocker.gov.in/" },
      { label: "CBSE Regional Offices Contact", url: "https://www.cbse.gov.in/cbsenew/contact-us.html" }
    ],
    contacts: [
      { label: "CBSE Helpline", phone: "1800-11-8002", email: "info.cbse@gov.in" },
      { label: "Regional Board Office", phone: "Check website for local number" }
    ],
    first24Hours: [
      "File an FIR immediately as it is a mandatory document for re-issuance.",
      "Contact your school or college administration to inform them about the loss.",
      "Check if you have digital copies on DigiLocker, which are legally valid."
    ],
    offlineProcess: {
      title: "Visit Board/University Office",
      steps: [
        "Visit the regional office of the Board (e.g., CBSE Regional Office) or the University registrar.",
        "Obtain the application form for duplicate certificates.",
        "Submit the form with the FIR copy, Affidavit, and Newspaper cutting.",
        "Pay the fees via Demand Draft or Challan.",
        "Collect the acknowledgement slip."
      ],
      locations: ["School/College Administration Office", "University Registrar Office", "Board Regional Office"]
    }
  },
  {
    id: "passport",
    title: "Passport",
    icon: Globe,
    description: "Travel document issued by the country's government.",
    recoverySteps: [
      {
        title: "File FIR Immediately",
        description: "File an FIR at the nearest police station immediately."
      },
      {
        title: "Visit Passport Seva Website",
        description: "Go to passportindia.gov.in and log in to your account."
      },
      {
        title: "Apply for Re-issue",
        description: "Select 'Apply for Re-issue of Passport'. Choose the reason as 'Lost/Damaged Passport'."
      },
      {
        title: "Fill Details & Submit",
        description: "Fill in the required details. You will need to provide details of the lost passport if available."
      },
      {
        title: "Pay & Schedule Appointment",
        description: "Pay the fee online and schedule an appointment at the nearest Passport Seva Kendra (PSK)."
      },
      {
        title: "Visit PSK",
        description: "Visit the PSK with original documents, FIR copy, and affidavit (Annexure F)."
      }
    ],
    requiredDocuments: [
      "Copy of FIR",
      "Affidavit (Annexure F)",
      "Proof of Address",
      "Proof of Date of Birth",
      "Self-attested photocopy of old passport (first and last two pages, if available)"
    ],
    officialLinks: [
      { label: "Passport Seva Portal", url: "https://www.passportindia.gov.in/" }
    ],
    downloadableForms: [
      { label: "Annexure F", url: "https://www.passportindia.gov.in/AppOnlineProject/pdf/AnnexureF.pdf", description: "Specimen Affidavit for a passport in lieu of lost/damaged passport." }
    ],
    contacts: [
      { label: "Passport Call Center", phone: "1800-258-1800" }
    ],
    first24Hours: [
      "File an FIR immediately. This is critical to prevent misuse of your passport.",
      "If lost abroad, contact the nearest Indian Mission/Embassy immediately.",
      "Inform the Passport Office about the loss."
    ],
    offlineProcess: {
      title: "Visit Passport Seva Kendra (PSK)",
      steps: [
        "While the application is online, the verification is offline.",
        "Visit the PSK at your scheduled appointment time.",
        "Carry all original documents, the FIR, and the Affidavit.",
        "Go through the biometric verification and document verification counters.",
        "The new passport will be dispatched by post after police verification."
      ],
      locations: ["Passport Seva Kendra (PSK)", "Post Office Passport Seva Kendra (POPSK)"]
    }
  }
];
