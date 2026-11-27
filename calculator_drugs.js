const CALCULATOR_DRUGS = [
  {
    "id": "neofax_1",
    "name": "Acetaminophen",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 1,
    "page_index": 7,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Fever",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 12.5,
        "dose_min": 12.5,
        "dose_max": 12.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Gestational age 32 weeks or more: 12.5 mg/kg/dose IV every 6 hours up to a MAX 50"
      },
      {
        "id": "ind_2",
        "name": "Fever/Pain",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 25.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Preterm infants less than 32 weeks Postmenstrual Age: 20 to 25 mg/kg orally; then"
      },
      {
        "id": "ind_3",
        "name": "Fever/Pain",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 12.0,
        "dose_min": 12.0,
        "dose_max": 15.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "12 to 15 mg/kg/dose every 12 hours as needed or around-the-clock."
      },
      {
        "id": "ind_4",
        "name": "Fever/Pain",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 12.0,
        "dose_min": 12.0,
        "dose_max": 15.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "mg/kg orally; then 12 to 15 mg/kg/dose every 8 hours as needed or around-the-clock."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_2",
    "name": "AcetaZOLAMIDE",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 7,
    "page_index": 13,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Metabolic Alkalosis: 5 mg/kg IV every 6 to 8 hours [1][2][3][4]"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_3",
    "name": "Acetylcysteine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 12,
    "page_index": 18,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_4",
    "name": "Acyclovir",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 20,
    "page_index": 26,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Less than 34 weeks postmenstrual age: 20 mg/kg IV every 12 hours for 21 days; infuse"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_5",
    "name": "Adenosine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 27,
    "page_index": 33,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Initial dose: 50 to 100 mcg/kg (0.05 to ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 50.0,
        "dose_min": 50.0,
        "dose_max": 100.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Initial dose: 50 to 100 mcg/kg (0.05 to 0.1 mg/kg) rapid IV push [1]."
      },
      {
        "id": "ind_2",
        "name": "doses increasing in increments of 50 to ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 50.0,
        "dose_min": 50.0,
        "dose_max": 100.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "doses increasing in increments of 50 to 100 mcg/kg/dose (0.05 to 0.1 mg/kg/dose) IV [1]"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_6",
    "name": "Albumin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 30,
    "page_index": 36,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 1.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "1 g/kg of 25% albumin IV administered approximately 1 hour prior to exchange transfusion"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_7",
    "name": "Albuterol",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 38,
    "page_index": 44,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Bronchodilation: 0.1 to 0.5 mg/kg/dose e",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.1,
        "dose_min": 0.1,
        "dose_max": 0.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 12.0,
        "frequency": "q2h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Bronchodilation: 0.1 to 0.5 mg/kg/dose every 2 to 6 hours via nebulizer."
      },
      {
        "id": "ind_2",
        "name": "Oral: 0.1 to 0.3 mg/kg/dose orally every",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.1,
        "dose_min": 0.1,
        "dose_max": 0.3,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Oral: 0.1 to 0.3 mg/kg/dose orally every 6 to 8 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_8",
    "name": "Alprostadil",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 47,
    "page_index": 53,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 200.0,
        "dose_min": 200.0,
        "dose_max": 200.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Dissolution of intravascular thrombi: 200 mcg/kg per hour (0.2 mg/kg per hour)."
      },
      {
        "id": "ind_2",
        "name": "authors used loading doses, others did n",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 500.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "authors used loading doses, others did not. Infused doses ranged from 20 to 500 mcg/kg per"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_9",
    "name": "Amikacin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 48,
    "page_index": 54,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_10",
    "name": "Alteplase",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 52,
    "page_index": 58,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 16.0,
        "dose_min": 16.0,
        "dose_max": 16.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "16 mg/kg/dose"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_11",
    "name": "Aminocaproic Acid",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 61,
    "page_index": 67,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Hemorrhage Prophylaxis",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 100.0,
        "dose_min": 100.0,
        "dose_max": 100.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Extracorporeal membrane oxygenation (ECMO): 100 mg/kg followed by 30 mg/kg/hr."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_12",
    "name": "Aminophylline",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 66,
    "page_index": 72,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 8.0,
        "dose_min": 8.0,
        "dose_max": 8.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Loading dose: 8 mg/kg IV infusion over 30 to 60 minutes, or orally."
      },
      {
        "id": "ind_2",
        "name": "Maintenance dose: 1.5 to 3 mg/kg/dose or",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.5,
        "dose_min": 1.5,
        "dose_max": 3.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Maintenance dose: 1.5 to 3 mg/kg/dose orally, or IV every 8 to 12 hours (start"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_13",
    "name": "Amiodarone",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 69,
    "page_index": 75,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "IV Loading Dose: 5 mg/kg IV infusion given over 20 to 60 minutes, preferably in a central"
      },
      {
        "id": "ind_2",
        "name": "Maintenance Infusion: 7 to 15 mcg/kg/min",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 7.0,
        "dose_min": 7.0,
        "dose_max": 15.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Maintenance Infusion: 7 to 15 mcg/kg/minute (10 to 20 mg/kg per 24 hours). Begin at 7"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_14",
    "name": "Amoxicillin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 77,
    "page_index": 83,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 30.0,
        "dose_min": 30.0,
        "dose_max": 30.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Max 30 mg/kg/day orally divided every 12 hours (manufacturer recommended) . Continue"
      },
      {
        "id": "ind_2",
        "name": "Anthrax[6]",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 15.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Urinary Tract Infection, Prophylaxis: 10 to 15 mg/kg/day orally once daily [7][8]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_15",
    "name": "Amphotericin B Lipid Complex",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 82,
    "page_index": 88,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Dosage (alternative therapy): 5 mg/kg IV every 24 hours [1]"
      },
      {
        "id": "ind_2",
        "name": "Dosage (alternative therapy): 2.5 to 5 m",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.5,
        "dose_min": 2.5,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Dosage (alternative therapy): 2.5 to 5 mg/kg/dose IV infusion every 24 hours; dose"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_16",
    "name": "Amphotericin B Liposome",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 86,
    "page_index": 92,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "2.5 to 7 mg/kg/dose every 24 hours IV in",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.5,
        "dose_min": 2.5,
        "dose_max": 7.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "2.5 to 7 mg/kg/dose every 24 hours IV infusion [1]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_17",
    "name": "Amphotericin B",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 91,
    "page_index": 97,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Fungal Infections, Suspected or Documented",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 1.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "1 mg/kg every 24 hours IV infusion [1][2][3][4][5]. A dose range of 1 to 1.5 mg/kg/day has"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_18",
    "name": "Ampicillin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 97,
    "page_index": 103,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "25 to 50 mg/kg/dose [1][2] by IV slow pu",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 50.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "25 to 50 mg/kg/dose [1][2] by IV slow push, or IM."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_19",
    "name": "Anidulafungin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 107,
    "page_index": 113,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 3.0,
        "dose_min": 3.0,
        "dose_max": 3.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Loading dose: 3 mg/kg IV for 1 dose [1][2]. A higher dose may be required in patients"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_20",
    "name": "Arginine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 113,
    "page_index": 119,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.15,
        "dose_min": 0.15,
        "dose_max": 0.15,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Premedication for loading dose: Ondansetron 0.15 mg/kg IV [1]"
      },
      {
        "id": "ind_2",
        "name": "Alternative dose: 250 to 400 mg/kg IV bo",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 250.0,
        "dose_min": 250.0,
        "dose_max": 400.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Alternative dose: 250 to 400 mg/kg IV bolus in combination with sodium phenylacetate"
      },
      {
        "id": "ind_3",
        "name": "250 to 500 mg/kg/day and sodium benzoate",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 250.0,
        "dose_min": 250.0,
        "dose_max": 500.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IM",
        "notes": "250 to 500 mg/kg/day and sodium benzoate 250 to 500 mg/kg/day. Maximum arginine"
      },
      {
        "id": "ind_4",
        "name": "250 to 500 mg/kg/day and sodium benzoate",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 250.0,
        "dose_min": 250.0,
        "dose_max": 500.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IM",
        "notes": "250 to 500 mg/kg/day and sodium benzoate 250 to 500 mg/kg/day. Maximum arginine"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_21",
    "name": "Ascorbic Acid",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 116,
    "page_index": 122,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Preterm: 18 to 24 mg/kg/day enterally [1",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 18.0,
        "dose_min": 18.0,
        "dose_max": 24.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Preterm: 18 to 24 mg/kg/day enterally [1]."
      },
      {
        "id": "ind_2",
        "name": "Preterm: 15 to 25 mg/kg/day IV. Multivit",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 15.0,
        "dose_min": 15.0,
        "dose_max": 25.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Preterm: 15 to 25 mg/kg/day IV. Multivitamin formulations (80 mg/5 mL): 5 mL for infants"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_22",
    "name": "Aspirin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 119,
    "page_index": 125,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Acute Ischemic Stroke (AIS), Recurrent: ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Acute Ischemic Stroke (AIS), Recurrent: 1 to 5 mg/kg orally once daily [1][2]."
      },
      {
        "id": "ind_2",
        "name": "Thrombosis; Prophylaxis",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "1 to 5 mg/kg orally once daily [1][3][4][5]."
      },
      {
        "id": "ind_3",
        "name": "Thrombosis; Prophylaxis",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 6.0,
        "dose_min": 6.0,
        "dose_max": 10.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Higher doses (6 to 10 mg/kg/day) have been used in neonates undergoing heart surgery"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_23",
    "name": "Atropine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 122,
    "page_index": 128,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "IV: 0.01 to 0.03 mg/kg/dose IV [1][2] ov",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.01,
        "dose_min": 0.01,
        "dose_max": 0.03,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "IV: 0.01 to 0.03 mg/kg/dose IV [1][2] over 1 minute, or IM. Dose can be repeated every 10"
      },
      {
        "id": "ind_2",
        "name": "ET: 0.01 to 0.03 mg/kg/dose immediately ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.01,
        "dose_min": 0.01,
        "dose_max": 0.03,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IM",
        "notes": "ET: 0.01 to 0.03 mg/kg/dose immediately followed by 1 mL NS."
      },
      {
        "id": "ind_3",
        "name": "0.01 to 0.02 mg/kg IV over 1 minute imme",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.01,
        "dose_min": 0.01,
        "dose_max": 0.02,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0.01 to 0.02 mg/kg IV over 1 minute immediately prior to other premedications [3][4]"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_24",
    "name": "Azithromycin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 127,
    "page_index": 133,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 10.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Treatment and Prophylaxis of Pertussis Infections: 10 mg/kg/dose orally once daily"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_25",
    "name": "Aztreonam",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 132,
    "page_index": 138,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 30.0,
        "dose_min": 30.0,
        "dose_max": 30.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "30 mg/kg/dose IV or IM."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_26",
    "name": "Beractant",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 135,
    "page_index": 141,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_27",
    "name": "Bevacizumab",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 139,
    "page_index": 145,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_28",
    "name": "Bumetanide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 145,
    "page_index": 151,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "0.005 to 0.05 mg/kg/dose IV slow push, I",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.005,
        "dose_min": 0.005,
        "dose_max": 0.05,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "0.005 to 0.05 mg/kg/dose IV slow push, IM, or orally. Doses up to 0.1 mg/kg have been used"
      },
      {
        "id": "ind_2",
        "name": "infants, single IV doses ranging from 0.",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.005,
        "dose_min": 0.005,
        "dose_max": 0.1,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "infants, single IV doses ranging from 0.005 to 0.1 mg/kg (increases in increments of 0.005"
      },
      {
        "id": "ind_3",
        "name": "maximal effect was 0.035 to 0.04 mg/kg. ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.035,
        "dose_min": 0.035,
        "dose_max": 0.04,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IM",
        "notes": "maximal effect was 0.035 to 0.04 mg/kg. There were no pharmacodynamic advantages"
      },
      {
        "id": "ind_4",
        "name": "Diuresis, in Critically-Ill Patients: 1 ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 10.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Diuresis, in Critically-Ill Patients: 1 to 10 mcg/kg/hr continuous IV infusion; mean study"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_29",
    "name": "Bupivacaine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 149,
    "page_index": 155,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_30",
    "name": "Buprenorphine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 157,
    "page_index": 163,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 15.9,
        "dose_min": 15.9,
        "dose_max": 15.9,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Neonatal abstinence syndrome: Initial dose, 15.9 mcg/kg/day sublingually in 3 divided"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_31",
    "name": "Caffeine Citrate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 164,
    "page_index": 170,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Loading dose: 20 mg/kg (1 mL/kg) IV over 30 minutes [1][2]"
      },
      {
        "id": "ind_2",
        "name": "Loading dose: Median, 20 mg/kg IV (range",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 19.0,
        "dose_min": 19.0,
        "dose_max": 23.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Loading dose: Median, 20 mg/kg IV (range, 19 to 23 mg/kg) [3]"
      },
      {
        "id": "ind_3",
        "name": "Maintenance dose: Median, 8 mg/kg/day (r",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 10.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Maintenance dose: Median, 8 mg/kg/day (range 5 to 10 mg/kg/day) [3]"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_32",
    "name": "Calcium – Oral",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 170,
    "page_index": 176,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Hypocalcemia, non-acute: 20 to 80 mg/kg/",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 80.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Hypocalcemia, non-acute: 20 to 80 mg/kg/day elemental calcium orally in 2 to 4 divided"
      },
      {
        "id": "ind_2",
        "name": "mg/kg/day of elemental calcium and 40 to",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 40.0,
        "dose_min": 40.0,
        "dose_max": 50.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "mg/kg/day of elemental calcium and 40 to 50 mg/kg/day of elemental"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_33",
    "name": "Calcium chloride",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 172,
    "page_index": 178,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Calcium Channel Blocker Toxicity: 20 mg/kg/dose calcium chloride (0.2 mL/kg calcium"
      },
      {
        "id": "ind_2",
        "name": "beneficial, may start an infusion at 20 ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 50.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "beneficial, may start an infusion at 20 to 50 mg/kg/hour (PALS guideline dosage) [3] or 20 to"
      },
      {
        "id": "ind_3",
        "name": "FDA Dosage: 2.7 to 5 mg/kg IV of calcium",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.7,
        "dose_min": 2.7,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "FDA Dosage: 2.7 to 5 mg/kg IV of calcium chloride (0.027 to 0.05 mL/kg of 10% calcium"
      },
      {
        "id": "ind_4",
        "name": "achievement of normal calcium values aft",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 40.0,
        "dose_min": 40.0,
        "dose_max": 80.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "achievement of normal calcium values after IV therapy: 40 to 80 mg/kg/day"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_34",
    "name": "Calcium gluconate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 177,
    "page_index": 183,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 60.0,
        "dose_min": 60.0,
        "dose_max": 60.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Calcium Channel Blocker Toxicity: Initial: 60 mg/kg calcium gluconate (0.28 mEq"
      },
      {
        "id": "ind_2",
        "name": "hypermagnesemia, or calcium channel bloc",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 60.0,
        "dose_min": 60.0,
        "dose_max": 100.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "hypermagnesemia, or calcium channel blocker overdose ): 60 to 100 mg/kg calcium"
      },
      {
        "id": "ind_3",
        "name": "achievement of normal calcium values aft",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 40.0,
        "dose_min": 40.0,
        "dose_max": 80.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "achievement of normal calcium values after IV therapy: 40 to 80 mg/kg/day"
      },
      {
        "id": "ind_4",
        "name": "elemental calcium IV or orally in 3 to 4",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 430.0,
        "dose_min": 430.0,
        "dose_max": 860.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "elemental calcium IV or orally in 3 to 4 divided doses (equivalent to 430 to 860 mg/kg/day"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_35",
    "name": "Calfactant",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 182,
    "page_index": 188,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_36",
    "name": "Captopril",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 186,
    "page_index": 192,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.01,
        "dose_min": 0.01,
        "dose_max": 0.01,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Initial dose: 0.01 mg/kg/dose orally every 12 hours. Incrementally increase dose [1][2]."
      },
      {
        "id": "ind_2",
        "name": "Dosage: 0.1 to 0.4 mg/kg/dose orally eve",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.1,
        "dose_min": 0.1,
        "dose_max": 0.4,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Dosage: 0.1 to 0.4 mg/kg/dose orally every 6 hours [2][3] to 24 hours [3] has been"
      },
      {
        "id": "ind_3",
        "name": "suggested for hypertension. In neonates ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.4,
        "dose_min": 0.4,
        "dose_max": 1.6,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "suggested for hypertension. In neonates with heart failure, 0.4 to 1.6 mg/kg/day orally"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_37",
    "name": "Carglumic Acid",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 189,
    "page_index": 195,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Usual dosage: 100 to 250 mg/kg/day orall",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 100.0,
        "dose_min": 100.0,
        "dose_max": 250.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Usual dosage: 100 to 250 mg/kg/day orally or via NG tube divided into 2 to 4 doses per"
      },
      {
        "id": "ind_2",
        "name": "Usual dosage: 10 to 100 mg/kg/day orally",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 100.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Usual dosage: 10 to 100 mg/kg/day orally or via NG tube divided into 2 to 4 doses"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_38",
    "name": "Caspofungin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 193,
    "page_index": 199,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_39",
    "name": "CeFAZolin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 198,
    "page_index": 204,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 25.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "25 mg/kg/dose IV or IM."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_40",
    "name": "Cefepime",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 204,
    "page_index": 210,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_41",
    "name": "Cefotaxime",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 209,
    "page_index": 215,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "0 to 7 days of age: 100 to 150 mg/kg/day",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 100.0,
        "dose_min": 100.0,
        "dose_max": 150.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0 to 7 days of age: 100 to 150 mg/kg/day IV divided every 8 to 12 hours. Consider smaller"
      },
      {
        "id": "ind_2",
        "name": "8 days or older: 150 to 200 mg/kg/day IV",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 150.0,
        "dose_min": 150.0,
        "dose_max": 200.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "8 days or older: 150 to 200 mg/kg/day IV divided every 6 to 8 hours. Consider smaller"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_42",
    "name": "CefOXitin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 216,
    "page_index": 222,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "90 to 100 mg/kg/day IV divided every 8 h",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 90.0,
        "dose_min": 90.0,
        "dose_max": 100.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "90 to 100 mg/kg/day IV divided every 8 hours [1][2][3]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_43",
    "name": "CefTAZidime",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 219,
    "page_index": 225,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 30.0,
        "dose_min": 30.0,
        "dose_max": 30.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Usual dose: 30 mg/kg/dose IV infusion or IM."
      },
      {
        "id": "ind_2",
        "name": "Meningitis",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 100.0,
        "dose_min": 100.0,
        "dose_max": 150.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0 to 7 days of age: 100 to 150 mg/kg/day IV divided every 8 to 12 hours. Smaller doses"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_44",
    "name": "CefTRIAXone",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 225,
    "page_index": 231,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 50.0,
        "dose_min": 50.0,
        "dose_max": 50.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Sepsis: 50 mg/kg IV every 24 hours."
      },
      {
        "id": "ind_2",
        "name": "Gonococcal Infections",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 50.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Disseminated Gonococcal Infections and Scalp Abscesses: 25 to 50 mg/kg/day IV/IM"
      },
      {
        "id": "ind_3",
        "name": "Gonococcal Infections",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 50.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Gonococcal Infection (neonates born to untreated mothers): 25 to 50 mg/kg (MAX"
      },
      {
        "id": "ind_4",
        "name": "Gonococcal Infections",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 50.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Gonococcal Ophthalmia Neonatorum: 25 to 50 mg/kg (MAX 250 mg) IV/IM as a single"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_45",
    "name": "Chloral hydrate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 233,
    "page_index": 239,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "25 to 75 mg/kg per dose orally or rectal",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 75.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "25 to 75 mg/kg per dose orally or rectally."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_46",
    "name": "Chloramphenicol",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 235,
    "page_index": 241,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_47",
    "name": "Chlorothiazide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 238,
    "page_index": 244,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Diuresis: 10 to 20 mg/kg/dose orally eve",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Diuresis: 10 to 20 mg/kg/dose orally every 12 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_48",
    "name": "Cimetidine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 241,
    "page_index": 247,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "2.5 to 5 mg/kg/dose every 6 to 12 hours ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.5,
        "dose_min": 2.5,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "2.5 to 5 mg/kg/dose every 6 to 12 hours orally or IV infusion over 15 to 20 minutes."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_49",
    "name": "Clindamycin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 245,
    "page_index": 251,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Usual dosage: 15 to 20 mg/kg/day IV divi",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 15.0,
        "dose_min": 15.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Usual dosage: 15 to 20 mg/kg/day IV divided into 3 to 4 equal doses [1]"
      },
      {
        "id": "ind_2",
        "name": "• Dosage: 5 to 7.5 mg/kg orally/IV every",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 7.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "• Dosage: 5 to 7.5 mg/kg orally/IV every 6 hours (MAX 600 mg/dose)[3]"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_50",
    "name": "CloNIDine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 253,
    "page_index": 259,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "35 weeks GA or older: Initial, 0.5 to 1 ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.5,
        "dose_min": 0.5,
        "dose_max": 1.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "35 weeks GA or older: Initial, 0.5 to 1 mcg/kg, followed by 0.5 to 1.25 mcg/kg/dose orally"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_51",
    "name": "Clopidogrel",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 258,
    "page_index": 264,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Thrombosis; Prophylaxis",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.2,
        "dose_min": 0.2,
        "dose_max": 0.2,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "35 weeks of gestation or greater: initial, 0.2 mg/kg orally once daily [1]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_52",
    "name": "Colistin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 262,
    "page_index": 268,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_53",
    "name": "Cosyntropin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 268,
    "page_index": 274,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.015,
        "dose_min": 0.015,
        "dose_max": 0.015,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "use 0.015 mg/kg IV for infants [2]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_54",
    "name": "Cyclopentolate (Ophthalmic)",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 271,
    "page_index": 277,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_55",
    "name": "Dexamethasone",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 273,
    "page_index": 279,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.075,
        "dose_min": 0.075,
        "dose_max": 0.075,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "DART trial protocol: 0.075 mg/kg/dose every 12 hours for 3 days, 0.05 mg/kg/dose every"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_56",
    "name": "Dextrose",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 279,
    "page_index": 285,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.2,
        "dose_min": 0.2,
        "dose_max": 0.2,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Initial Dose: 0.2 g/kg IV (2 mL/kg) as D10W [1][2]."
      },
      {
        "id": "ind_2",
        "name": "(10 to 20 mg/kg/minute) to maintain acce",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "(10 to 20 mg/kg/minute) to maintain acceptable blood glucose levels, particularly in patients"
      },
      {
        "id": "ind_3",
        "name": "Initial, continuous IV infusion of 0.5 g",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.1,
        "dose_min": 0.1,
        "dose_max": 0.2,
        "dose_unit": "units/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Initial, continuous IV infusion of 0.5 g/kg/hour dextrose and 0.1 to 0.2 units/kg/hour regular"
      },
      {
        "id": "ind_4",
        "name": "An initial dextrose infusion rate of 6 t",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 6.0,
        "dose_min": 6.0,
        "dose_max": 8.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "An initial dextrose infusion rate of 6 to 8 mg/kg/minute, advanced as tolerated to a goal rate"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_57",
    "name": "Diazoxide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 283,
    "page_index": 289,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 10.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Initial: 10 mg/kg/day orally divided every 8 hours [1]."
      },
      {
        "id": "ind_2",
        "name": "Usual Maintenance: 8 to 15 mg/kg/day ora",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 8.0,
        "dose_min": 8.0,
        "dose_max": 15.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Usual Maintenance: 8 to 15 mg/kg/day orally in equally divided doses every 8 to 12 hours"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_58",
    "name": "Didanosine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 289,
    "page_index": 295,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_59",
    "name": "Digoxin Immune Fab (Ovine)",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 293,
    "page_index": 299,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_60",
    "name": "Digoxin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 296,
    "page_index": 302,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_61",
    "name": "DOBUTamine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 300,
    "page_index": 306,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Usual dose: 2 to 25 mcg/kg per minute co",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 25.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Usual dose: 2 to 25 mcg/kg per minute continuous IV infusion. Begin at a low dose and"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_62",
    "name": "DOPamine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 305,
    "page_index": 311,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Usual dose: 2 to 20 mcg/kg per minute co",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 20.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Usual dose: 2 to 20 mcg/kg per minute continuous IV infusion. Begin at a low dose and"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_63",
    "name": "Dornase alfa",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 310,
    "page_index": 316,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_64",
    "name": "Doxycycline",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 312,
    "page_index": 318,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Anthrax",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "• 32 to 37 weeks gestational age: 5 mg/kg orally every 12 hours [1]"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_65",
    "name": "Electrolytes/Minerals",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 318,
    "page_index": 324,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_66",
    "name": "Emtricitabine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 319,
    "page_index": 325,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "HIV Infection",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 3.0,
        "dose_min": 3.0,
        "dose_max": 3.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "3 mg/kg orally once daily [1]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_67",
    "name": "Enalapril maleate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 328,
    "page_index": 334,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 40.0,
        "dose_min": 40.0,
        "dose_max": 40.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Begin with 40 mcg/kg per dose (0.04 mg/kg per dose) given orally every 24 hours. Usual"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_68",
    "name": "Enalaprilat",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 331,
    "page_index": 337,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 10.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Begin with 10 mcg/kg per dose (0.01 mg/kg per dose) IV over 5 minutes every 24 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_69",
    "name": "Enoxaparin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 334,
    "page_index": 340,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.7,
        "dose_min": 1.7,
        "dose_max": 1.7,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Term infants: initial, 1.7 mg/kg per dose subQ every 12 hours [2][3]."
      },
      {
        "id": "ind_2",
        "name": "variable, ranging from 0.8 to 3 mg/kg ev",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.8,
        "dose_min": 0.8,
        "dose_max": 3.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "variable, ranging from 0.8 to 3 mg/kg every 12 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_70",
    "name": "EPINEPHrine (Adrenaline)",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 340,
    "page_index": 346,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 1.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Intravenous/Intraosseous (Low-dose): 1 mcg/kg (0.001 mg/kg) IV/IO via central"
      },
      {
        "id": "ind_2",
        "name": "Intravenous 0.01 to 0.03 mg/kg (10 to 30",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.01,
        "dose_min": 0.01,
        "dose_max": 0.03,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Intravenous 0.01 to 0.03 mg/kg (10 to 30 mcg/kg) IV with 0.1 mg/mL EPINEPHrine"
      },
      {
        "id": "ind_3",
        "name": "Endotracheal 0.05 to 0.1 mg/kg (50 to 10",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.05,
        "dose_min": 0.05,
        "dose_max": 0.1,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Endotracheal 0.05 to 0.1 mg/kg (50 to 100 mcg/kg) via endotracheal tube with 0.1 mg/mL"
      },
      {
        "id": "ind_4",
        "name": "Intravenous 0.05 to 0.3 mcg/kg/min IV [8",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.05,
        "dose_min": 0.05,
        "dose_max": 0.3,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Intravenous 0.05 to 0.3 mcg/kg/min IV [8]"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_71",
    "name": "Epoetin alfa",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 348,
    "page_index": 354,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "200 to 400 units/kg/dose subQ or IV, 3 t",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 200.0,
        "dose_min": 200.0,
        "dose_max": 400.0,
        "dose_unit": "units/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "200 to 400 units/kg/dose subQ or IV, 3 to 5 times per week, for 2 to 6 weeks."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_72",
    "name": "Erythromycin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 353,
    "page_index": 359,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 12.5,
        "dose_min": 12.5,
        "dose_max": 12.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Pneumonitis and conjunctivitis due to Chlamydia trachomatis: 12.5 mg/kg per dose"
      },
      {
        "id": "ind_2",
        "name": "Feeding intolerance due to dysmotility: ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 40.0,
        "dose_min": 40.0,
        "dose_max": 50.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Feeding intolerance due to dysmotility: 40 to 50 mg/kg/day orally in divided doses; may"
      },
      {
        "id": "ind_3",
        "name": "Severe infections when oral route unavai",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 10.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Severe infections when oral route unavailable: 5 to 10 mg/kg per dose IV infusion by"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_73",
    "name": "Esmolol",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 358,
    "page_index": 364,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Loading dose: 100 to 500 mcg/kg IV over ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 100.0,
        "dose_min": 100.0,
        "dose_max": 500.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Loading dose: 100 to 500 mcg/kg IV over 1 minute [1]"
      },
      {
        "id": "ind_2",
        "name": "Maintenance dose: 25 to 100 mcg/kg/min c",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 100.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Maintenance dose: 25 to 100 mcg/kg/min continuous IV infusion, titrated by 25 to 50"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_74",
    "name": "Factor IX (Recombinant), Fc Fusion Protein",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 361,
    "page_index": 367,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_75",
    "name": "Factor VIIa, recombinant",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 368,
    "page_index": 374,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 90.0,
        "dose_min": 90.0,
        "dose_max": 90.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 12.0,
        "frequency": "q2h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Hemostatic: 90 mcg/kg IV every 2 hours until hemostasis is achieved or treatment failure;"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_76",
    "name": "Factor X Human",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 372,
    "page_index": 378,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_77",
    "name": "Factor XIII Concentrate, Human",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 376,
    "page_index": 382,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_78",
    "name": "Famotidine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 379,
    "page_index": 385,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "IV: 0.25 to 0.5 mg/kg/dose IV every 24 h",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.25,
        "dose_min": 0.25,
        "dose_max": 0.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "IV: 0.25 to 0.5 mg/kg/dose IV every 24 hours."
      },
      {
        "id": "ind_2",
        "name": "Oral: 0.5 to 1 mg/kg/dose orally every 2",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.5,
        "dose_min": 0.5,
        "dose_max": 1.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Oral: 0.5 to 1 mg/kg/dose orally every 24 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_79",
    "name": "Fat Emulsion",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 383,
    "page_index": 389,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "prophylaxis)",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.5,
        "dose_min": 0.5,
        "dose_max": 0.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Birth (including preterm and term neonates) to 2 years: Initial, 0.5 g/kg/day IV,"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_80",
    "name": "FentaNYL",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 394,
    "page_index": 400,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_81",
    "name": "Ferrous sulfate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 401,
    "page_index": 407,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 2.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IM",
        "notes": "2 mg/kg/day of elemental iron for growing premature infants. (Maximum of 15 mg/day)."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_82",
    "name": "Flecainide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 403,
    "page_index": 409,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 2.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Begin at 2 mg/kg per dose every 12 hours orally. Adjust dose based on response and serum"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_83",
    "name": "Fluconazole",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 406,
    "page_index": 412,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Coccidioidomycosis: 6 to 12 mg/kg/day IV",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 6.0,
        "dose_min": 6.0,
        "dose_max": 12.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Coccidioidomycosis: 6 to 12 mg/kg/day IV or orally; continue empiric therapy until"
      },
      {
        "id": "ind_2",
        "name": "infection can be ruled out [1].",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 12.0,
        "dose_min": 12.0,
        "dose_max": 25.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Invasive Candidiasis: 12 to 25 mg/kg loading dose, then 6 to 12 mg/kg per dose IV, or"
      },
      {
        "id": "ind_3",
        "name": "infection can be ruled out [1].",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 3.0,
        "dose_min": 3.0,
        "dose_max": 6.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "1500 g):[8] 3 to 6 mg/kg/dose IV or orally twice weekly for 6 weeks in neonatal intensive"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_84",
    "name": "Flucytosine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 413,
    "page_index": 419,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "12.5 to 37.5 mg/kg per dose every 6 hour",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 12.5,
        "dose_min": 12.5,
        "dose_max": 37.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "12.5 to 37.5 mg/kg per dose every 6 hours orally. Increase dosing interval if renal"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_85",
    "name": "Flumazenil",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 416,
    "page_index": 422,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "IV: 5 to 10 mcg/kg/dose IV over 15 secon",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 10.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "IV: 5 to 10 mcg/kg/dose IV over 15 seconds. May repeat every 45 seconds until the patient"
      },
      {
        "id": "ind_2",
        "name": "Rectal: 15 to 30 mcg/kg/dose, may repeat",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 15.0,
        "dose_min": 15.0,
        "dose_max": 30.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Rectal: 15 to 30 mcg/kg/dose, may repeat if sedation not reversed within 15 to 20 minutes."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_86",
    "name": "Folic Acid",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 419,
    "page_index": 425,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Preterm: 25 to 50 mcg/kg/day orally [1];",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 50.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Preterm: 25 to 50 mcg/kg/day orally [1]; MAX 65 mcg/day."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_87",
    "name": "Fosphenytoin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 424,
    "page_index": 430,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_88",
    "name": "Furosemide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 432,
    "page_index": 438,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 1.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Initial Dose: 1 mg/kg IV, IM, or orally."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_89",
    "name": "Ganciclovir",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 437,
    "page_index": 443,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 6.0,
        "dose_min": 6.0,
        "dose_max": 6.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "6 mg/kg/dose IV every 12 hours. Treat for a minimum of 6 weeks if possible. Reduce the"
      },
      {
        "id": "ind_2",
        "name": "Chronic Oral Suppression: 30 to 40 mg/kg",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 30.0,
        "dose_min": 30.0,
        "dose_max": 40.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Chronic Oral Suppression: 30 to 40 mg/kg/dose orally every 8 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_90",
    "name": "Gentamicin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 441,
    "page_index": 447,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 0.6666666666666666,
        "frequency": "q36h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Preterm and Term: 5 mg/kg/dose IV every 36 hours achieved a mean Cmax of 9.2 mg/L"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_91",
    "name": "Glucagon",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 450,
    "page_index": 456,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 200.0,
        "dose_min": 200.0,
        "dose_max": 200.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "200 mcg/kg/dose (0.2 mg/kg/dose) IV push, IM, or subQ."
      },
      {
        "id": "ind_2",
        "name": "Continuous infusion: Begin with 10 to 20",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 20.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Continuous infusion: Begin with 10 to 20 mcg/kg/hour; doses of 0.5 to 1 mg per day"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_92",
    "name": "Heparin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 453,
    "page_index": 459,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 100.0,
        "dose_min": 100.0,
        "dose_max": 100.0,
        "dose_unit": "units/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Loading dose, before ECMO cannulation: 100 units/kg IV loading dose before ECMO"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_93",
    "name": "Hepatitis B Immune Globulin (Human)",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 457,
    "page_index": 463,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_94",
    "name": "Hepatitis B Vaccine (Recombinant)",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 459,
    "page_index": 465,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_95",
    "name": "Hib Conjugate\\Hepatitis B Combination Vaccine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 462,
    "page_index": 468,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_96",
    "name": "Hyaluronidase",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 464,
    "page_index": 470,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_97",
    "name": "HydrALAZINE",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 468,
    "page_index": 474,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Parenteral: Begin with 0.1 to 0.5 mg/kg/",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.1,
        "dose_min": 0.1,
        "dose_max": 0.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Parenteral: Begin with 0.1 to 0.5 mg/kg/dose IV every 6 to 8 hours. Dose may be gradually"
      },
      {
        "id": "ind_2",
        "name": "Oral: 0.25 to 1 mg/kg/dose orally every ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.25,
        "dose_min": 0.25,
        "dose_max": 1.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Oral: 0.25 to 1 mg/kg/dose orally every 6 to 8 hours, or approximately twice the required IV"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_98",
    "name": "HydroCHLOROthiazide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 471,
    "page_index": 477,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "1 to 2 mg/kg/dose orally every 12 hours.",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 2.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "1 to 2 mg/kg/dose orally every 12 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_99",
    "name": "Hydrocortisone",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 473,
    "page_index": 479,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Dosage: 5 mg/kg/day IV in 4 divided doses for 7 days, 3.75 mg/kg/day in 3 divided doses"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_100",
    "name": "Ibuprofen",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 482,
    "page_index": 488,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 10.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Standard dose: 10 mg/kg orally or IV, followed by 5 mg/kg/dose at 24 and 48 hours [1][2]."
      },
      {
        "id": "ind_2",
        "name": "High dose: 15 to 20 mg/kg orally followe",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 15.0,
        "dose_min": 15.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "High dose: 15 to 20 mg/kg orally followed by 7.5 to 10 mg/kg orally per day for a total of 3"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_101",
    "name": "Imipenem\\Cilastatin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 489,
    "page_index": 495,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "1 week or younger: 20 mg/kg/dose IV every 12 hours [1]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_102",
    "name": "Immune Globulin (Human)",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 494,
    "page_index": 500,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "threshold): 0.5 to 1 g/kg/dose IV over 2",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.5,
        "dose_min": 0.5,
        "dose_max": 1.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "threshold): 0.5 to 1 g/kg/dose IV over 2 hours; may repeat in 12 hours if necessary [3]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_103",
    "name": "Indomethacin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 504,
    "page_index": 510,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_104",
    "name": "INFUVITE® Pediatric",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 509,
    "page_index": 515,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_105",
    "name": "Insulin Human Regular",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 513,
    "page_index": 519,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "dose of insulin in infants receiving pum",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.15,
        "dose_min": 0.15,
        "dose_max": 1.0,
        "dose_unit": "units/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "dose of insulin in infants receiving pump therapy used ranged from 0.15 to 1 units/kg/day,"
      },
      {
        "id": "ind_2",
        "name": "with basal rates of 0.14 to 0.7 units/kg",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.14,
        "dose_min": 0.14,
        "dose_max": 0.7,
        "dose_unit": "units/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "with basal rates of 0.14 to 0.7 units/kg/day or 0.01 to 0.15 units/hr [1]"
      },
      {
        "id": "ind_3",
        "name": "Continuous IV infusion: 0.01 to 0.1 unit",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.01,
        "dose_min": 0.01,
        "dose_max": 0.1,
        "dose_unit": "units/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Continuous IV infusion: 0.01 to 0.1 unit/kg/hour (Beardsall 2008, Ditzenberger 1999,"
      },
      {
        "id": "ind_4",
        "name": "Initial: Regular insulin 0.1 to 0.2 unit",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.1,
        "dose_min": 0.1,
        "dose_max": 0.2,
        "dose_unit": "units/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Initial: Regular insulin 0.1 to 0.2 units/kg/hour in combination with 0.5 g/kg/hour of"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_106",
    "name": "Ipratropium",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 517,
    "page_index": 523,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_107",
    "name": "Iron Dextran",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 519,
    "page_index": 525,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "0.4 to 1 mg/kg (400 to 1000 mcg/kg) per ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.4,
        "dose_min": 0.4,
        "dose_max": 1.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0.4 to 1 mg/kg (400 to 1000 mcg/kg) per day IV continuous infusion ."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_108",
    "name": "Isoproterenol",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 521,
    "page_index": 527,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "0.05 to 0.5 mcg/kg/minute continuous IV ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.05,
        "dose_min": 0.05,
        "dose_max": 0.5,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0.05 to 0.5 mcg/kg/minute continuous IV infusion."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_109",
    "name": "LamiVUDine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 524,
    "page_index": 530,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 2.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Birth to 4 weeks' postnatal age: 2 mg/kg/dose orally every 12 hours [1]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_110",
    "name": "Lansoprazole",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 537,
    "page_index": 543,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "0.73 to 1.66 mg/kg/dose orally once dail",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.73,
        "dose_min": 0.73,
        "dose_max": 1.66,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "0.73 to 1.66 mg/kg/dose orally once daily."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_111",
    "name": "LevETIRAcetam",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 541,
    "page_index": 547,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 40.0,
        "dose_min": 40.0,
        "dose_max": 40.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Loading Dose: 40 mg/kg IV loading dose; if required, a second loading dose of 20 mg/kg"
      },
      {
        "id": "ind_2",
        "name": "Maintenance Dose: . 40 to 60 mg/kg/day I",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 40.0,
        "dose_min": 40.0,
        "dose_max": 60.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Maintenance Dose: . 40 to 60 mg/kg/day IV or orally, 3 times daily [1]"
      },
      {
        "id": "ind_3",
        "name": "Seizure Prophylaxis; Traumatic Brain Injury (TBI)",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 40.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "5 days and older: 5 to 40 mg/kg/day (median, 20 mg/kg/day) IV for 7 days was used in an"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_112",
    "name": "Levothyroxine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 546,
    "page_index": 552,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Initial oral dose: 10 to 15 mcg/kg/day o",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 15.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Initial oral dose: 10 to 15 mcg/kg/day orally [1]"
      },
      {
        "id": "ind_2",
        "name": "Initial IV dose: 5 to 8 mcg/kg/dose ever",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 8.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Initial IV dose: 5 to 8 mcg/kg/dose every 24 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_113",
    "name": "Lidocaine – Antiarrhythmic",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 551,
    "page_index": 557,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Initial bolus dose: 0.5 to 1 mg/kg IV pu",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.5,
        "dose_min": 0.5,
        "dose_max": 1.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Initial bolus dose: 0.5 to 1 mg/kg IV push over 5 minutes. Repeat"
      },
      {
        "id": "ind_2",
        "name": "Maintenance IV infusion: 10 to 50 mcg/kg",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 50.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Maintenance IV infusion: 10 to 50 mcg/kg/minute. Premature neonates should receive"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_114",
    "name": "Lidocaine - CNS",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 555,
    "page_index": 561,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 2.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Loading dose: 2 mg/kg IV, followed immediately by maintenance infusion."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_115",
    "name": "Lidocaine/Prilocaine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 559,
    "page_index": 565,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_116",
    "name": "Linezolid",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 562,
    "page_index": 568,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 10.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Usual dose, 10 mg/kg/dose IV or orally every 8 hours [1][2]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_117",
    "name": "Lopinavir\\Ritonavir",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 568,
    "page_index": 574,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "HIV Infection",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 16.0,
        "dose_min": 16.0,
        "dose_max": 16.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "14 days or older: Lopinavir 16 mg/kg and ritonavir 4 mg/kg orally twice daily OR lopinavir"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_118",
    "name": "LORazepam",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 578,
    "page_index": 584,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "0.05 to 0.1 mg/kg per dose IV slow push.",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.05,
        "dose_min": 0.05,
        "dose_max": 0.1,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "0.05 to 0.1 mg/kg per dose IV slow push. Repeat doses based on clinical response."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_119",
    "name": "Lucinactant",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 583,
    "page_index": 589,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_120",
    "name": "Magnesium sulfate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 587,
    "page_index": 593,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "25 to 50 mg/kg IV/intraosseous rapid inf",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 50.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "25 to 50 mg/kg IV/intraosseous rapid infusion (over several minutes) [1][2]."
      },
      {
        "id": "ind_2",
        "name": "25 to 50 mg/kg IV infusion over 10 to 20",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 50.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "25 to 50 mg/kg IV infusion over 10 to 20 minutes [1]"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_121",
    "name": "Mannitol",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 590,
    "page_index": 596,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.25,
        "dose_min": 0.25,
        "dose_max": 0.25,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0.25 g/kg IV over 30 minutes; may repeat every 6 to 8 hours [1]."
      },
      {
        "id": "ind_2",
        "name": "1.5 to 2 g/kg of a 20% w/v solution (7.5",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.5,
        "dose_min": 1.5,
        "dose_max": 2.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "1.5 to 2 g/kg of a 20% w/v solution (7.5 to 10 mL/kg) or as a 15% w/v solution (10 to 13"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_122",
    "name": "MCT Oil",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 594,
    "page_index": 600,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_123",
    "name": "Meropenem",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 596,
    "page_index": 602,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0 to 1 week: 20 mg/kg/dose IV every 8 hours"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_124",
    "name": "Methadone",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 602,
    "page_index": 608,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Initial dose: 0.05 to 0.1 mg/kg per dose",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.05,
        "dose_min": 0.05,
        "dose_max": 0.1,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Initial dose: 0.05 to 0.1 mg/kg per dose orally every 6 to 24 hours [1][2][3][4][5]. Adjust"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_125",
    "name": "Metoclopramide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 609,
    "page_index": 615,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "0.033 to 0.1 mg/kg/dose orally or IV eve",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.033,
        "dose_min": 0.033,
        "dose_max": 0.1,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "0.033 to 0.1 mg/kg/dose orally or IV every 8 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_126",
    "name": "MetroNIDAZOLE",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 613,
    "page_index": 619,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Anaerobic Infections",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 15.0,
        "dose_min": 15.0,
        "dose_max": 15.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "24 to 25 weeks 15 mg/kg 7.5 mg/kg † ¶ 24 hours † ¶"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_127",
    "name": "Micafungin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 620,
    "page_index": 626,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 4.0,
        "dose_min": 4.0,
        "dose_max": 4.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Without meningoencephalitis and/or ocular dissemination: 4 mg/kg IV once daily"
      },
      {
        "id": "ind_2",
        "name": "Candidiasis - HIV Infection",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 12.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "• Neonates (alternate therapy): Up to 10 to 12 mg/kg IV daily may be required to"
      },
      {
        "id": "ind_3",
        "name": "Candidiasis - HIV Infection",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 12.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "• Critically-ill, neonates: Up to 10 to 12 mg/kg IV daily may be required to achieve"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_128",
    "name": "Microlipid®",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 627,
    "page_index": 633,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_129",
    "name": "Midazolam",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 629,
    "page_index": 635,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "IV: 0.05 to 0.15 mg/kg. Repeat as requir",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.05,
        "dose_min": 0.05,
        "dose_max": 0.15,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 12.0,
        "frequency": "q2h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "IV: 0.05 to 0.15 mg/kg. Repeat as required, usually every 2 to 4 hours. May also be given"
      },
      {
        "id": "ind_2",
        "name": "Continuous IV infusion: 0.01 to 0.06 mg/",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.01,
        "dose_min": 0.01,
        "dose_max": 0.06,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Continuous IV infusion: 0.01 to 0.06 mg/kg per hour (10 to 60 mcg/kg/hour). Dosage"
      },
      {
        "id": "ind_3",
        "name": "Intranasal: 0.2 to 0.3 mg/kg per dose us",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.2,
        "dose_min": 0.2,
        "dose_max": 0.3,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Intranasal: 0.2 to 0.3 mg/kg per dose using 5-mg/mL injectable form."
      },
      {
        "id": "ind_4",
        "name": "Maintenance infusion: 0.06 to 0.4 mg/kg ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.06,
        "dose_min": 0.06,
        "dose_max": 0.4,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Maintenance infusion: 0.06 to 0.4 mg/kg per hour (1 to 7 mcg/kg per minute)."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_130",
    "name": "Milrinone",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 634,
    "page_index": 640,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 50.0,
        "dose_min": 50.0,
        "dose_max": 50.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Loading dose: 50 mcg/kg IV over 15 minutes [1] or 75 mcg/kg IV infused over 60 minutes,"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_131",
    "name": "Morphine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 640,
    "page_index": 646,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "0.05 to 0.2 mg/kg per dose IV, IM, or su",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.05,
        "dose_min": 0.05,
        "dose_max": 0.2,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0.05 to 0.2 mg/kg per dose IV, IM, or subQ."
      },
      {
        "id": "ind_2",
        "name": "Pain",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.03,
        "dose_min": 0.03,
        "dose_max": 0.1,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 8.0,
        "frequency": "q3h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Initial dose: 0.03 to 0.1 mg/kg per dose orally every 3 to 4 hours. Maximum dose 0.2"
      },
      {
        "id": "ind_3",
        "name": "Pain",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.04,
        "dose_min": 0.04,
        "dose_max": 0.05,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "intermittent dose of 0.04 to 0.05 mg/kg/dose IV every 6 hours and a concentration of 10"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_132",
    "name": "Moxifloxacin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 649,
    "page_index": 655,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_133",
    "name": "Mupirocin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 651,
    "page_index": 657,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_134",
    "name": "Nafcillin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 653,
    "page_index": 659,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 25.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Usual dosage: 25 mg/kg/dose IV."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_135",
    "name": "Naloxone",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 658,
    "page_index": 664,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.1,
        "dose_min": 0.1,
        "dose_max": 0.1,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0.1 mg/kg IV/intraosseous [2]."
      },
      {
        "id": "ind_2",
        "name": "Opioid Depression (associated with thera",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.001,
        "dose_min": 0.001,
        "dose_max": 0.005,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Opioid Depression (associated with therapeutic opioid use): 0.001 to 0.005 mg/kg"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_136",
    "name": "Neostigmine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 665,
    "page_index": 671,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Reversal of neuromuscular blockade agent",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.03,
        "dose_min": 0.03,
        "dose_max": 0.07,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Reversal of neuromuscular blockade agent (NMBA): 0.03 to 0.07 mg/kg IV,"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_137",
    "name": "Netilmicin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 668,
    "page_index": 674,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_138",
    "name": "Nevirapine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 671,
    "page_index": 677,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "HIV Infection",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 2.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "0 to 2 weeks: 2 mg/kg orally twice daily [2]"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_139",
    "name": "NiCARdipine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 678,
    "page_index": 684,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.5,
        "dose_min": 0.5,
        "dose_max": 0.5,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Initial dose: 0.5 mcg/kg per minute continuous IV infusion."
      },
      {
        "id": "ind_2",
        "name": "Maintenance doses are usually 0.5 to 2 m",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.5,
        "dose_min": 0.5,
        "dose_max": 2.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Maintenance doses are usually 0.5 to 2 mcg/kg per minute."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_140",
    "name": "Nitric Oxide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 682,
    "page_index": 688,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_141",
    "name": "Norepinephrine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 689,
    "page_index": 695,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_142",
    "name": "Nystatin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 694,
    "page_index": 700,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_143",
    "name": "Octreotide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 697,
    "page_index": 703,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 1.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Initial dose: 1 mcg/kg/dose every 6 hours subQ or IV. Titrate upward to desired effect."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_144",
    "name": "Omeprazole",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 700,
    "page_index": 706,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "0.5 to 1.5 mg/kg/dose orally once daily.",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.5,
        "dose_min": 0.5,
        "dose_max": 1.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "0.5 to 1.5 mg/kg/dose orally once daily."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_145",
    "name": "Oseltamivir",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 704,
    "page_index": 710,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 1.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Postmenstrual age less than 38 weeks: 1 mg/kg/dose orally twice daily for 5 days."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_146",
    "name": "Oxacillin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 708,
    "page_index": 714,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 25.0,
        "dose_min": 25.0,
        "dose_max": 25.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Usual dosage: 25 mg/kg/dose IV over at least 10 minutes."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_147",
    "name": "Palivizumab",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 713,
    "page_index": 719,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Respiratory syncytial virus (RSV); prophylaxis",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 15.0,
        "dose_min": 15.0,
        "dose_max": 15.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IM",
        "notes": "15 mg/kg per dose IM, preferably in the anterolateral aspect of the thigh [2]. Once the"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_148",
    "name": "Pancuronium",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 717,
    "page_index": 723,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.02,
        "dose_min": 0.02,
        "dose_max": 0.02,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Test dose: 0.02 mg/kg IV to measure responsiveness [1]."
      },
      {
        "id": "ind_2",
        "name": "0.1 mg/kg (0.04 to 0.15 mg/kg) IV push, ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.04,
        "dose_min": 0.04,
        "dose_max": 0.15,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0.1 mg/kg (0.04 to 0.15 mg/kg) IV push, as needed for paralysis. Usual dosing interval is 1"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_149",
    "name": "Pantoprazole",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 720,
    "page_index": 726,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_150",
    "name": "Papaverine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 727,
    "page_index": 733,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_151",
    "name": "Penicillin G benzathine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 729,
    "page_index": 735,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "units/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IM",
        "notes": "Congenital Syphilis: 50,000 units/kg/dose IM as a single dose [1]."
      },
      {
        "id": "ind_2",
        "name": "• If aqueous or procaine penicillin G is",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 50.0,
        "dose_min": 50.0,
        "dose_max": 75.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "• If aqueous or procaine penicillin G is unavailable, ceftriaxone 50 to 75 mg/kg IV daily may"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_152",
    "name": "Penicillin G procaine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 733,
    "page_index": 739,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "units/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IM",
        "notes": "Congenital Syphilis: 50,000 units/kg/dose IM once daily for 10 days [1]."
      },
      {
        "id": "ind_2",
        "name": "• If aqueous or procaine penicillin G is",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 50.0,
        "dose_min": 50.0,
        "dose_max": 75.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "• If aqueous or procaine penicillin G is unavailable, ceftriaxone 50 to 75 mg/kg IV daily may"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_153",
    "name": "Penicillin G",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 736,
    "page_index": 742,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "units/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0 to 1 week of age: 100,000 units/kg/dose IV every 12 hours"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_154",
    "name": "PENTobarbital",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 746,
    "page_index": 752,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "2 to 6 mg/kg IV.",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 6.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "2 to 6 mg/kg IV."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_155",
    "name": "PHENobarbital",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 749,
    "page_index": 755,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Loading dose: 20 mg/kg IV [1][2][3]."
      },
      {
        "id": "ind_2",
        "name": "Guideline dosage: 3 to 5 mg/kg/day IV in",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 3.0,
        "dose_min": 3.0,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Guideline dosage: 3 to 5 mg/kg/day IV in 1 to 2 divided doses started 12 hours after the"
      },
      {
        "id": "ind_3",
        "name": "Maintenance: 1 to 4 mg/kg/dose orally ev",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 4.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Maintenance: 1 to 4 mg/kg/dose orally every 12 hours [7][8][9]."
      },
      {
        "id": "ind_4",
        "name": "mg/kg (95% CI, 9.9 to 19.8 mg/kg) IV ove",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 9.9,
        "dose_min": 9.9,
        "dose_max": 19.8,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "mg/kg (95% CI, 9.9 to 19.8 mg/kg) IV over 15 minutes; median maintenance dosage, 4"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_156",
    "name": "Phentolamine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 758,
    "page_index": 764,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_157",
    "name": "Phenylephrine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 760,
    "page_index": 766,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "IV bolus: 5 to 10 mcg/kg IV [1][2]",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 10.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "IV bolus: 5 to 10 mcg/kg IV [1][2]"
      },
      {
        "id": "ind_2",
        "name": "Continuous infusion: 2 to 5 mcg/kg/min [",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 5.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Continuous infusion: 2 to 5 mcg/kg/min [1]; titrate as needed to maintain adequate"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_158",
    "name": "Phenytoin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 762,
    "page_index": 768,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Loading dose: 15 to 20 mg/kg IV infusion",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 15.0,
        "dose_min": 15.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Loading dose: 15 to 20 mg/kg IV infusion."
      },
      {
        "id": "ind_2",
        "name": "Maintenance dose: 4 to 8 mg/kg every 24 ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 4.0,
        "dose_min": 4.0,
        "dose_max": 8.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Maintenance dose: 4 to 8 mg/kg every 24 hours IV slow push, or orally."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_159",
    "name": "Piperacillin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 769,
    "page_index": 775,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "50 to 100 mg/kg/dose IV infusion or IM.",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 50.0,
        "dose_min": 50.0,
        "dose_max": 100.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "50 to 100 mg/kg/dose IV infusion or IM."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_160",
    "name": "Piperacillin \\Tazobactam",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 772,
    "page_index": 778,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 100.0,
        "dose_min": 100.0,
        "dose_max": 100.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "or more ALL 100 mg/kg/dose 8 hours"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_161",
    "name": "Poractant alfa",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 780,
    "page_index": 786,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 200.0,
        "dose_min": 200.0,
        "dose_max": 200.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Initial dose: 2.5 mL/kg/dose (200 mg/kg/dose) intratracheally, administered as 1 or 2"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_162",
    "name": "Potassium chloride",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 784,
    "page_index": 790,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_163",
    "name": "Potassium Iodide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 787,
    "page_index": 793,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_164",
    "name": "Procainamide",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 789,
    "page_index": 795,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Initial bolus dose: 7 to 10 mg/kg IV.",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 7.0,
        "dose_min": 7.0,
        "dose_max": 10.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Initial bolus dose: 7 to 10 mg/kg IV."
      },
      {
        "id": "ind_2",
        "name": "Maintenance IV infusion: 20 to 80 mcg/kg",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 20.0,
        "dose_min": 20.0,
        "dose_max": 80.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Maintenance IV infusion: 20 to 80 mcg/kg per minute. Premature neonates should"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_165",
    "name": "Propranolol",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 792,
    "page_index": 798,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Starting oral dose: 0.25 to 1 mg/kg/dose",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.25,
        "dose_min": 0.25,
        "dose_max": 1.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Starting oral dose: 0.25 to 1 mg/kg/dose orally every 6 hours [1][2][3]."
      },
      {
        "id": "ind_2",
        "name": "child's weight increases. May re-initiat",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.3,
        "dose_min": 2.3,
        "dose_max": 3.4,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "child's weight increases. May re-initiate if hemangiomas recur [4]. 2.3 to 3.4 mg/kg/day was"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_166",
    "name": "Protamine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 798,
    "page_index": 804,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_167",
    "name": "Protein C Concentrate (Human)",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 801,
    "page_index": 807,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_168",
    "name": "Pyridoxine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 804,
    "page_index": 810,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_169",
    "name": "Quinupristin\\Dalfopristin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 807,
    "page_index": 813,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 7.5,
        "dose_min": 7.5,
        "dose_max": 7.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "7.5 mg/kg/dose every 12 hours by IV infusion."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_170",
    "name": "Ranibizumab",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 810,
    "page_index": 816,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_171",
    "name": "Ranitidine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 815,
    "page_index": 821,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 2.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Oral: 2 mg/kg/dose orally every 8 hours [2][3]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_172",
    "name": "Rifampin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 819,
    "page_index": 825,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 5.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0 to 4 weeks: 5 mg/kg/dose IV every 12 hours"
      },
      {
        "id": "ind_2",
        "name": "Staphylococcal infections, persistent",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Oral: 10 to 20 mg/kg/dose every 24 hours. May administer with feedings."
      },
      {
        "id": "ind_3",
        "name": "Staphylococcal infections, persistent",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 5.0,
        "dose_min": 5.0,
        "dose_max": 10.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "IV: 5 to 10 mg/kg/dose every 12 hours [4][5][6][7], given via syringe pump."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_173",
    "name": "Rocuronium",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 828,
    "page_index": 834,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.6,
        "dose_min": 0.6,
        "dose_max": 0.6,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Routine Tracheal Intubation: Initial, 0.6 mg/kg/dose IV; a lower dose of 0.45 mg/kg may"
      },
      {
        "id": "ind_2",
        "name": "Continuous infusion: 7 to 10 mcg/kg/minu",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 7.0,
        "dose_min": 7.0,
        "dose_max": 10.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Continuous infusion: 7 to 10 mcg/kg/minute IV at reappearance of T2 [1][4] with the"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_174",
    "name": "Sildenafil",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 832,
    "page_index": 838,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.4,
        "dose_min": 0.4,
        "dose_max": 0.4,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "IV: loading dose of 0.4 mg/kg over 3 hours, followed by a continuous infusion of 1.6"
      },
      {
        "id": "ind_2",
        "name": "Oral: 0.5 to 1 mg/kg/dose orally 3 times",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.5,
        "dose_min": 0.5,
        "dose_max": 1.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Oral: 0.5 to 1 mg/kg/dose orally 3 times daily [1]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_175",
    "name": "Simethicone",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 837,
    "page_index": 843,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_176",
    "name": "Sodium Bicarbonate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 839,
    "page_index": 845,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_177",
    "name": "Sodium Chloride (0.9%)",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 842,
    "page_index": 848,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_178",
    "name": "Sodium Glycerophosphate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 844,
    "page_index": 850,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_179",
    "name": "Sodium Nitroprusside",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 847,
    "page_index": 853,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.3,
        "dose_min": 0.3,
        "dose_max": 0.3,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Initial dosage: 0.3 mcg/kg/min as an IV infusion; titrate every few minutes until the"
      },
      {
        "id": "ind_2",
        "name": "Heart failure: 0.3 to 4 mcg/kg/minute IV",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.3,
        "dose_min": 0.3,
        "dose_max": 4.0,
        "dose_unit": "mcg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Heart failure: 0.3 to 4 mcg/kg/minute IV infusion MAX 6 mcg/kg/min [4]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_180",
    "name": "Sodium phenylacetate\\Sodium benzoate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 851,
    "page_index": 857,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.15,
        "dose_min": 0.15,
        "dose_max": 0.15,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Premedication for loading dose: Ondansetron 0.15 mg/kg IV [1]"
      },
      {
        "id": "ind_2",
        "name": "bolus in combination with arginine hydro",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 250.0,
        "dose_min": 250.0,
        "dose_max": 400.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "bolus in combination with arginine hydrochloride 250 to 400 mg/kg IV bolus over 90 to 120"
      },
      {
        "id": "ind_3",
        "name": "minutes, followed by maintenance infusio",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 250.0,
        "dose_min": 250.0,
        "dose_max": 500.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "minutes, followed by maintenance infusions of sodium phenylacetate 250 to 500 mg/kg/day"
      },
      {
        "id": "ind_4",
        "name": "and sodium benzoate 250 to 500 mg/kg/day",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 250.0,
        "dose_min": 250.0,
        "dose_max": 500.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "and sodium benzoate 250 to 500 mg/kg/day in combination with arginine hydrochloride 250"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_181",
    "name": "Sotalol",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 855,
    "page_index": 861,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_182",
    "name": "Spironolactone",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 860,
    "page_index": 866,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "1 to 3 mg/kg/dose orally every 24 hours.",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 3.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "q24h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "1 to 3 mg/kg/dose orally every 24 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_183",
    "name": "Succinylcholine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 864,
    "page_index": 870,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "1 to 2 mg/kg IV immediately prior to int",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 1.0,
        "dose_min": 1.0,
        "dose_max": 2.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "1 to 2 mg/kg IV immediately prior to intubation [1][2][3][4][5][6][7][8]. Repeat doses of 1"
      },
      {
        "id": "ind_2",
        "name": "2 to 4 mg/kg may be given via the IM rou",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 2.0,
        "dose_min": 2.0,
        "dose_max": 4.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "2 to 4 mg/kg may be given via the IM route only if IV route not accessible [1][3][9]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_184",
    "name": "Sucrose",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 869,
    "page_index": 875,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_185",
    "name": "THAM acetate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 871,
    "page_index": 877,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_186",
    "name": "Ticarcillin\\Clavulanate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 873,
    "page_index": 879,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "75 to 100 mg/kg/dose IV infusion by syri",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 75.0,
        "dose_min": 75.0,
        "dose_max": 100.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "75 to 100 mg/kg/dose IV infusion by syringe pump over 30 minutes."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_187",
    "name": "Tobramycin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 876,
    "page_index": 882,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_188",
    "name": "Topiramate",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 884,
    "page_index": 890,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_189",
    "name": "Tropicamide (Ophthalmic)",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 889,
    "page_index": 895,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_190",
    "name": "Ursodiol",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 890,
    "page_index": 896,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "10 to 15 mg/kg/dose orally every 12 hour",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 15.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "10 to 15 mg/kg/dose orally every 12 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_191",
    "name": "ValGANciclovir",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 893,
    "page_index": 899,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Standard / Empirical Dosing",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 16.0,
        "dose_min": 16.0,
        "dose_max": 16.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "Symptomatic Congenital CMV Infection: 16 mg/kg per dose orally every 12 hours."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_192",
    "name": "Vancomycin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 898,
    "page_index": 904,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Initial dose: 10 to 15 mg/kg/dose IV eve",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 15.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 4.0,
        "frequency": "q6h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Initial dose: 10 to 15 mg/kg/dose IV every 6 to 18 hours."
      },
      {
        "id": "ind_2",
        "name": "Serious MRSA infections: 10 to 20 mg/kg ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 10.0,
        "dose_min": 10.0,
        "dose_max": 20.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 3.0,
        "frequency": "q8h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "Serious MRSA infections: 10 to 20 mg/kg IV every 8 to 48 hours depending on"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_193",
    "name": "Varicella-zoster Immune Globulin",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 911,
    "page_index": 917,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_194",
    "name": "Vecuronium",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 914,
    "page_index": 920,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "0.1 mg/kg (0.03 to 0.15 mg/kg) IV push, ",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.03,
        "dose_min": 0.03,
        "dose_max": 0.15,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV",
        "notes": "0.1 mg/kg (0.03 to 0.15 mg/kg) IV push, as needed for paralysis. Usual dosing interval is 1"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_195",
    "name": "Multivitamin Drops",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 917,
    "page_index": 923,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_196",
    "name": "Vitamin A.",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 919,
    "page_index": 925,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_197",
    "name": "Vitamin D",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 922,
    "page_index": 928,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_198",
    "name": "Vitamin E",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 925,
    "page_index": 931,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_ref",
        "name": "Clinical Monograph Dosing",
        "target_age": "neonatal",
        "gestational_age": "See Monograph",
        "postnatal_age": "See Monograph",
        "dose_type": "per_dose",
        "dose_per_kg": 0.0,
        "dose_min": 0.0,
        "dose_max": 0.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "Variable",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IV / PO",
        "notes": "Refer to full Neofax monograph page for GA/PMA-specific stratification."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_199",
    "name": "Vitamin K1",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 927,
    "page_index": 933,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "Preterm infants weighing 1500 g or less:",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 0.3,
        "dose_min": 0.3,
        "dose_max": 0.5,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 1.0,
        "frequency": "See monograph",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "IM",
        "notes": "Preterm infants weighing 1500 g or less: 0.3 to 0.5 mg/kg IM within 6 hours of birth"
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  },
  {
    "id": "neofax_200",
    "name": "Zidovudine",
    "brand_names": "",
    "see": "",
    "has_neonatal": true,
    "book_page": 932,
    "page_index": 938,
    "min_age_months": 0.0,
    "age_warning": null,
    "indications": [
      {
        "id": "ind_1",
        "name": "HIV Perinatal Prophylaxis",
        "target_age": "neonatal",
        "gestational_age": "All GA",
        "postnatal_age": "All PNA",
        "dose_type": "per_dose",
        "dose_per_kg": 4.0,
        "dose_min": 4.0,
        "dose_max": 4.0,
        "dose_unit": "mg/kg/dose",
        "is_volume_direct": false,
        "doses_per_day": 2.0,
        "frequency": "q12h",
        "max_single_dose": null,
        "max_daily_dose": null,
        "max_daily_per_kg": null,
        "duration": "",
        "route": "PO",
        "notes": "35 weeks gestation or longer: Initial, 4 mg/kg/dose orally every 12 hours [1]."
      }
    ],
    "concentrations": [
      {
        "label": "Standard (1 mg/mL)",
        "mg": 1.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "Vial (10 mg/mL)",
        "mg": 10.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      },
      {
        "label": "High Potency (50 mg/mL)",
        "mg": 50.0,
        "ml": 1.0,
        "is_solid": false,
        "is_custom": false
      }
    ]
  }
];
