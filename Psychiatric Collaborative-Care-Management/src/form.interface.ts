export interface FormData {
  // Medical History and Visits
  hospitalized: string;
  hospitalizationReason: string;
  hospitalizationDays: string;
  emergencyVisit: string;
  emergencyReason: string;
  seenOtherProvider: string;
  providerName: string;
  providerReason: string;

  // Medication Adherence and Side Effects
  followingMedication: string;
  forgetMedication: string;
  troubleTakingMeds: string;
  difficultyTakingMeds: string;
  medicationSideEffects: string;
  sideEffectsDescription: string;
  troubleAdhering: string;
  adherenceExplanation: string;

  // Vaccinations and Preventive Care
  fluVaccine: string;

  // Physical Health and Substance Use
  weightChanged: string;
  weightChangeType: string;
  weightChangeAmount: string;
  highBloodPressure: string;
  frequentInfections: string;
  unexplainedSymptoms: string;
  substanceUse: string;
  substancesUsed: string;
  substanceFrequency: string;
  supportForSubstances: string;

  // Sleep and Daily Functioning
  ableToSleep: string;
  exercisePlan: string;
  moreStress: string;

  // Psychiatric and Emotional Health
  psychiatricTriggers: string;
  triggerDescription: string;
  supportPerson: string;
  depressionMeds: string;
  hasTherapist: string;
  interests: string;

  // Nutritional Status
  nutritionalPlan: string;
  appetiteChanged: string;
  nutritionReferral: string;

  // Functional and Social Support
  hasSpecialists: string;
  appointmentBarriers: string;
  barriersDescription: string;
  supportSystem: string;
  depressionSupportGroup: string;
  livingSituation: string;

  // Education and Health Literacy
  mentalHealthEducation: string;

  // CCM Interventions (Checkboxes)
  copingStrategies: boolean;
  emergencyContacts: boolean;
  medicationReminders: boolean;
  sideEffectsReviewed: boolean;
  sleepHygiene: boolean;
  stressReduction: boolean;
  substanceEducation: boolean;
  addictionReferral: boolean;
  mhmrReferral: boolean;
  emergenceReferral: boolean;
  projectVidaReferral: boolean;
  outpatientReferral: boolean;
  nutritionReferral2: boolean;
  transportationInfo: boolean;
  appointmentReminders: boolean;
  telehealthOffer: boolean;

  // Care Plan Goals
  reduceSymptoms: boolean;
  decreaseMoodSwings: boolean;
  improveCoping: boolean;
  therapyParticipation: boolean;
  improveAdherence: boolean;
  manageSideEffects: boolean;
  understandMeds: boolean;
  coordinateChanges: boolean;
  improveSleep: boolean;
  reduceStress: boolean;
  physicalActivity: boolean;
  mindfulness: boolean;
  improveDiet: boolean;
  addressWeight: boolean;
  dietaryReferral: boolean;
  improveFocus: boolean;
  supportWorkSchool: boolean;
  dailyRoutines: boolean;
  strengthenSupport: boolean;
  reduceIsolation: boolean;
  communityResources: boolean;
  transportationSolutions: boolean;
  telehealthAppropriate: boolean;
  careCoordination: boolean;
  financialInfo: boolean;
  crisisPlan: boolean;
  updateContacts: boolean;
  crisisEducation: boolean;
  diagnosisEducation: boolean;
  selfAwareness: boolean;
  provideResources: boolean;
  smartGoals: boolean;
  culturalBeliefs: boolean;
  spiritualPractices: boolean;
  patientValues: boolean;
}
