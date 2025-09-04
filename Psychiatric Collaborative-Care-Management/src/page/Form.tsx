import React, { useState, type ChangeEvent, type FormEvent } from "react";
import type { FormData } from "../form.interface";

const PsychiatricCCMForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    // Medical History and Visits
    hospitalized: "",
    hospitalizationReason: "",
    hospitalizationDays: "",
    emergencyVisit: "",
    emergencyReason: "",
    seenOtherProvider: "",
    providerName: "",
    providerReason: "",

    // Medication Adherence and Side Effects
    followingMedication: "",
    forgetMedication: "",
    troubleTakingMeds: "",
    difficultyTakingMeds: "",
    medicationSideEffects: "",
    sideEffectsDescription: "",
    troubleAdhering: "",
    adherenceExplanation: "",

    // Vaccinations and Preventive Care
    fluVaccine: "",

    // Physical Health and Substance Use
    weightChanged: "",
    weightChangeType: "",
    weightChangeAmount: "",
    highBloodPressure: "",
    frequentInfections: "",
    unexplainedSymptoms: "",
    substanceUse: "",
    substancesUsed: "",
    substanceFrequency: "",
    supportForSubstances: "",

    // Sleep and Daily Functioning
    ableToSleep: "",
    exercisePlan: "",
    moreStress: "",

    // Psychiatric and Emotional Health
    psychiatricTriggers: "",
    triggerDescription: "",
    supportPerson: "",
    depressionMeds: "",
    hasTherapist: "",
    interests: "",

    // Nutritional Status
    nutritionalPlan: "",
    appetiteChanged: "",
    nutritionReferral: "",

    // Functional and Social Support
    hasSpecialists: "",
    appointmentBarriers: "",
    barriersDescription: "",
    supportSystem: "",
    depressionSupportGroup: "",
    livingSituation: "",

    // Education and Health Literacy
    mentalHealthEducation: "",

    // CCM Interventions (Checkboxes)
    copingStrategies: false,
    emergencyContacts: false,
    medicationReminders: false,
    sideEffectsReviewed: false,
    sleepHygiene: false,
    stressReduction: false,
    substanceEducation: false,
    addictionReferral: false,
    mhmrReferral: false,
    emergenceReferral: false,
    projectVidaReferral: false,
    outpatientReferral: false,
    nutritionReferral2: false,
    transportationInfo: false,
    appointmentReminders: false,
    telehealthOffer: false,

    // Care Plan Goals
    reduceSymptoms: false,
    decreaseMoodSwings: false,
    improveCoping: false,
    therapyParticipation: false,
    improveAdherence: false,
    manageSideEffects: false,
    understandMeds: false,
    coordinateChanges: false,
    improveSleep: false,
    reduceStress: false,
    physicalActivity: false,
    mindfulness: false,
    improveDiet: false,
    addressWeight: false,
    dietaryReferral: false,
    improveFocus: false,
    supportWorkSchool: false,
    dailyRoutines: false,
    strengthenSupport: false,
    reduceIsolation: false,
    communityResources: false,
    transportationSolutions: false,
    telehealthAppropriate: false,
    careCoordination: false,
    financialInfo: false,
    crisisPlan: false,
    updateContacts: false,
    crisisEducation: false,
    diagnosisEducation: false,
    selfAwareness: false,
    provideResources: false,
    smartGoals: false,
    culturalBeliefs: false,
    spiritualPractices: false,
    patientValues: false,
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Submit logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
          <div className="flex items-center">
            <div className="text-3xl mr-4 max-md:hidden">🧾</div>
            <div>
              <h1 className="text-2xl font-bold outfit">
                Psychiatric Collaborative Care Management (CCM) Questionnaire &
                Care Plan
              </h1>
              <p className="mt-4 md:mt-2 opacity-90">
                For use by Medical Assistant – Adult & Adolescent Mental Health
                Patients
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-8">
          {/* 🏥 Medical History and Visits */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">🏥</span> Medical History and Visits
            </h2>

            {/* Question 1 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  1.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Have you been hospitalized since your last visit?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="hospitalized"
                        value="yes"
                        checked={formData.hospitalized === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="hospitalized"
                        value="no"
                        checked={formData.hospitalized === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <p className="text-sm text-gray-600 mb-2 italic">If Yes:</p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          a. What was the reason?
                        </label>
                        <input
                          type="text"
                          name="hospitalizationReason"
                          value={formData.hospitalizationReason}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Enter reason for hospitalization"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          b. How many days were you hospitalized?
                        </label>
                        <input
                          type="number"
                          name="hospitalizationDays"
                          value={formData.hospitalizationDays}
                          onChange={handleChange}
                          min="1"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Enter number of days"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Question 2 */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  2.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Have you been to the emergency room or urgent care clinic
                    since your last visit?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="emergencyVisit"
                        value="yes"
                        checked={formData.emergencyVisit === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="emergencyVisit"
                        value="no"
                        checked={formData.emergencyVisit === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <p className="text-sm text-gray-600 mb-2 italic">If Yes:</p>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        a. What was the reason?
                      </label>
                      <input
                        type="text"
                        name="emergencyReason"
                        value={formData.emergencyReason}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter reason for emergency visit"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Question 3 */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  3.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Have you seen a different provider since your last visit?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="seenOtherProvider"
                        value="yes"
                        checked={formData.seenOtherProvider === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="seenOtherProvider"
                        value="no"
                        checked={formData.seenOtherProvider === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <p className="text-sm text-gray-600 mb-2 italic">If Yes:</p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          a. Who was the provider?
                        </label>
                        <input
                          type="text"
                          name="providerName"
                          value={formData.providerName}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Enter provider name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          b. What was the reason?
                        </label>
                        <input
                          type="text"
                          name="providerReason"
                          value={formData.providerReason}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Enter reason for visit"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 💊 Medication Adherence and Side Effects */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">💊</span> Medication Adherence and Side
              Effects
            </h2>

            {/* Questions 4 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  4.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Have you been following your medication regimen?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="followingMedication"
                        value="yes"
                        checked={formData.followingMedication === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="followingMedication"
                        value="no"
                        checked={formData.followingMedication === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 5 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  5.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you ever forget to take your medication as prescribed?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="forgetMedication"
                        value="yes"
                        checked={formData.forgetMedication === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="forgetMedication"
                        value="no"
                        checked={formData.forgetMedication === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 6 */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  6.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Are you having trouble taking medications to treat your
                    condition?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="troubleTakingMeds"
                        value="yes"
                        checked={formData.troubleTakingMeds === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="troubleTakingMeds"
                        value="no"
                        checked={formData.troubleTakingMeds === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <p className="text-sm text-gray-600 mb-2 italic">If Yes:</p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          a. What difficulty are you experiencing?
                        </label>
                        <input
                          type="text"
                          name="difficultyTakingMeds"
                          value={formData.difficultyTakingMeds}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Enter difficulty experienced"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 7 */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  7.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Is your medication causing any side effects?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="medicationSideEffects"
                        value="yes"
                        checked={formData.medicationSideEffects === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="medicationSideEffects"
                        value="no"
                        checked={formData.medicationSideEffects === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <p className="text-sm text-gray-600 mb-2 italic">If Yes:</p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          a. Please Describe?
                        </label>
                        <input
                          type="text"
                          name="sideEffectsDescription"
                          value={formData.sideEffectsDescription}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Describe side effect"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 8 */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  8.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Are you having trouble adhering to your prescribed
                    medication, diet, or exercise regimen?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="troubleAdhering"
                        value="yes"
                        checked={formData.troubleAdhering === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="troubleAdhering"
                        value="no"
                        checked={formData.troubleAdhering === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <p className="text-sm text-gray-600 mb-2 italic">If Yes:</p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          a. Please Explain?
                        </label>
                        <input
                          type="text"
                          name="adherenceExplanation"
                          value={formData.adherenceExplanation}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Explain trouble adhering"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 💉 Vaccinations and Preventive Care */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">💉</span> Vaccinations and Preventive Care
            </h2>

            {/* Questions 9 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  9.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Did you get your annual influenza vaccine?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="fluVaccine"
                        value="yes"
                        checked={formData.fluVaccine === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="fluVaccine"
                        value="no"
                        checked={formData.fluVaccine === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ⚖️ Physical Health and Substance Use */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">⚖️</span> Physical Health and Substance Use
            </h2>

            {/* Questions 10 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  10.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Has your weight changed since the last visit?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="weightChanged"
                        value="yes"
                        checked={formData.weightChanged === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="weightChanged"
                        value="no"
                        checked={formData.weightChanged === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <p className="text-sm text-gray-600 mb-2 italic">If Yes:</p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          a. How Much?
                        </label>
                        <label className="inline-flex items-center">
                          <input
                            type="radio"
                            name="weightChangeType"
                            value="gained"
                            checked={formData.weightChangeType === "gained"}
                            onChange={handleChange}
                            className="form-radio h-5 w-5 text-blue-600"
                          />
                          <span className="ml-2 text-gray-700">Gained</span>
                        </label>
                        <div className="flex items-center">
                          <label className="inline-flex items-center">
                            <input
                              type="radio"
                              name="weightChangeType"
                              value="lost"
                              checked={formData.weightChangeType === "lost"}
                              onChange={handleChange}
                              className="form-radio h-5 w-5 text-blue-600"
                            />
                            <span className="ml-2 text-gray-700">Lost</span>
                          </label>
                          <input
                            type="text"
                            name="weightChangeAmount"
                            value={formData.weightChangeAmount}
                            onChange={handleChange}
                            className="w-[130px] ml-4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Amount lost"
                          />
                          <p className="ml-1 text-gray-700">lbs</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 11 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  11.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you have high blood pressure?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="highBloodPressure"
                        value="yes"
                        checked={formData.highBloodPressure === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="highBloodPressure"
                        value="no"
                        checked={formData.highBloodPressure === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 12 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  12.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you have frequent infections or inflammatory conditions?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="frequentInfections"
                        value="yes"
                        checked={formData.frequentInfections === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="frequentInfections"
                        value="no"
                        checked={formData.frequentInfections === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 13 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  13.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you have unexplained weight loss or fatigue?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="unexplainedSymptoms"
                        value="yes"
                        checked={formData.unexplainedSymptoms === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="unexplainedSymptoms"
                        value="no"
                        checked={formData.unexplainedSymptoms === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 14 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  14.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you use any substances such as tobacco, alcohol, or
                    recreational drugs?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="substanceUse"
                        value="yes"
                        checked={formData.substanceUse === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="substanceUse"
                        value="no"
                        checked={formData.substanceUse === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <p className="text-sm text-gray-600 mb-2 italic">If Yes:</p>
                    <div className="space-y-4">
                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
                          a. Which substances:
                          <div className="flex items-center">
                            <input
                              type="text"
                              name="substancesUsed"
                              value={formData.substancesUsed}
                              onChange={handleChange}
                              className="w-full ml-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Substance used"
                            />
                          </div>
                        </label>
                      </div>
                      <div>
                        <label className="flex items-center text-sm font-medium text-gray-700 mb-1">
                          b. Frequency of use:
                          <div className="flex items-center">
                            <input
                              type="text"
                              name="substanceFrequency"
                              value={formData.substanceFrequency}
                              onChange={handleChange}
                              className="w-full ml-2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Frequency of substance used"
                            />
                          </div>
                        </label>
                      </div>
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          c. Are you interested in support to reduce or quit?
                        </label>

                        <div className="flex space-x-6">
                          <label className="inline-flex items-center">
                            <input
                              type="radio"
                              name="supportForSubstances"
                              value="yes"
                              checked={formData.supportForSubstances === "yes"}
                              onChange={handleChange}
                              className="form-radio h-5 w-5 text-blue-600"
                            />
                            <span className="ml-2 text-gray-700">Yes</span>
                          </label>
                          <label className="inline-flex items-center">
                            <input
                              type="radio"
                              name="supportForSubstances"
                              value="no"
                              checked={formData.supportForSubstances === "no"}
                              onChange={handleChange}
                              className="form-radio h-5 w-5 text-blue-600"
                            />
                            <span className="ml-2 text-gray-700">No</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 🛌 Sleep and Daily Functioning */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">🛌</span> Sleep and Daily Functioning
            </h2>

            {/* Questions 15 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  15.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Are you able to sleep at night?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="ableToSleep"
                        value="yes"
                        checked={formData.ableToSleep === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="ableToSleep"
                        value="no"
                        checked={formData.ableToSleep === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 16 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  16.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you have an exercise plan?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="exercisePlan"
                        value="yes"
                        checked={formData.exercisePlan === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="exercisePlan"
                        value="no"
                        checked={formData.exercisePlan === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 17 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  17.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Are you experiencing more stress or anxiety in your life?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="moreStress"
                        value="yes"
                        checked={formData.moreStress === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="moreStress"
                        value="no"
                        checked={formData.moreStress === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 🧠 Psychiatric and Emotional Health */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">🧠</span> Psychiatric and Emotional Health
            </h2>

            {/* Questions 18 */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  18.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    If present, do psychiatric symptoms (e.g., agitation,
                    aggression, hallucinations, depression) appear to be
                    triggered by certain people, places, or events?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="psychiatricTriggers"
                        value="yes"
                        checked={formData.psychiatricTriggers === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="psychiatricTriggers"
                        value="no"
                        checked={formData.psychiatricTriggers === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <p className="text-sm text-gray-600 mb-2 italic">If Yes:</p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          a. Describe Triggers?
                        </label>
                        <input
                          type="text"
                          name="triggerDescription"
                          value={formData.triggerDescription}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Describe triggers"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 19 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  19.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you have a specific person to reach out to when you're
                    feeling depressed or unsafe?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="supportPerson"
                        value="yes"
                        checked={formData.supportPerson === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="supportPerson"
                        value="no"
                        checked={formData.supportPerson === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 20 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  20.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Are you on depression medication?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="depressionMeds"
                        value="yes"
                        checked={formData.depressionMeds === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="depressionMeds"
                        value="no"
                        checked={formData.depressionMeds === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 21 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  21.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you have a psychiatrist or therapist?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="hasTherapist"
                        value="yes"
                        checked={formData.hasTherapist === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="hasTherapist"
                        value="no"
                        checked={formData.hasTherapist === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 22 */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  22.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    What are your interests and hobbies?
                  </label>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <div className="space-y-4">
                      <div>
                        <input
                          type="text"
                          name="interests"
                          value={formData.interests}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Interests"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 🥗 Nutritional Status */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">🥗</span> Nutritional Status
            </h2>

            {/* Questions 23 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  23.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you have a nutritional plan?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="nutritionalPlan"
                        value="yes"
                        checked={formData.nutritionalPlan === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="nutritionalPlan"
                        value="no"
                        checked={formData.nutritionalPlan === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 24 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  24.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Has your appetite changed since the last visit?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="appetiteChanged"
                        value="yes"
                        checked={formData.appetiteChanged === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="appetiteChanged"
                        value="no"
                        checked={formData.appetiteChanged === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 25 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  25.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Have you been referred for nutritional or exercise
                    counseling?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="nutritionReferral"
                        value="yes"
                        checked={formData.nutritionReferral === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="nutritionReferral"
                        value="no"
                        checked={formData.nutritionReferral === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 🧍‍♂️ Functional and Social Support */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">🧍‍♂️</span> Functional and Social Support
            </h2>

            {/* Questions 26 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  26.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you have specialists involved in your care?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="hasSpecialists"
                        value="yes"
                        checked={formData.hasSpecialists === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="hasSpecialists"
                        value="no"
                        checked={formData.hasSpecialists === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 27 */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  27.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you have any barriers to attending your appointments
                    regularly?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="appointmentBarriers"
                        value="yes"
                        checked={formData.appointmentBarriers === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="appointmentBarriers"
                        value="no"
                        checked={formData.appointmentBarriers === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <p className="text-sm text-gray-600 mb-2 italic">If Yes:</p>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          a. Describe?
                        </label>
                        <input
                          type="text"
                          name="barriersDescription"
                          value={formData.barriersDescription}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Describe barriers"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 28 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  28.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Do you have a support system at home?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="supportSystem"
                        value="yes"
                        checked={formData.supportSystem === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="supportSystem"
                        value="no"
                        checked={formData.supportSystem === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 29 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  29.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Are you enrolled in a depression support group?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="depressionSupportGroup"
                        value="yes"
                        checked={formData.depressionSupportGroup === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="depressionSupportGroup"
                        value="no"
                        checked={formData.depressionSupportGroup === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions 30 */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  30.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Who do you live with at home?
                  </label>

                  <div className="mt-4 pl-2 border-l-4 border-blue-200">
                    <div className="space-y-4">
                      <div>
                        <input
                          type="text"
                          name="livingSituation"
                          value={formData.livingSituation}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Living situation"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 📘 Education and Health Literacy */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">📘</span>Education and Health Literacy
            </h2>

            {/* Questions 31 */}
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-lg font-medium text-gray-700 mr-3">
                  31.
                </span>
                <div className="flex-1">
                  <label className="block text-lg font-medium text-gray-700 mb-2">
                    Have you received education on your depression or mental
                    health management?
                  </label>

                  <div className="flex space-x-6">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="mentalHealthEducation"
                        value="yes"
                        checked={formData.mentalHealthEducation === "yes"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Yes</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="mentalHealthEducation"
                        value="no"
                        checked={formData.mentalHealthEducation === "no"}
                        onChange={handleChange}
                        className="form-radio h-5 w-5 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">No</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional sections would be implemented similarly */}

          {/* ✅ CCM Interventions and Recommendations */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">✅</span> CCM Interventions and
              Recommendations (Medical Assistant Notes)
            </h2>
            <p className="text-gray-600 italic">
              (Check those completed at this visit)
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h3 className="font-medium text-blue-700 outfit">
                  Coping & Emotional Support
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="copingStrategies"
                    checked={formData.copingStrategies}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Patient was advised of coping strategies such as journaling,
                    breathing exercises, progressive muscle relaxation, and
                    grounding techniques
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="emergencyContacts"
                    checked={formData.emergencyContacts}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Patient was encouraged to identify emergency contacts and MA
                    offered to help record them in EMR and patient's phone
                  </span>
                </label>

                <h3 className="font-medium text-blue-700 mt-4 outfit">
                  Medication Adherence
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="medicationReminders"
                    checked={formData.medicationReminders}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Patient was shown ways to remember medication: using a
                    pillbox, setting phone reminders, linking doses to routines
                    (e.g., brushing teeth)
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="sideEffectsReviewed"
                    checked={formData.sideEffectsReviewed}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Side effects were reviewed and escalated to provider if
                    concerning
                  </span>
                </label>

                <h3 className="font-medium text-blue-700 mt-4 outfit">
                  Substance Use
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="substanceEducation"
                    checked={formData.substanceEducation}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Patient was educated about risks of substance use and
                    offered resources for reduction or cessation
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="addictionReferral"
                    checked={formData.addictionReferral}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Referred to addiction counseling (if requested) or 988
                    resources
                  </span>
                </label>
              </div>

              <div className="space-y-3">
                <h3 className="font-medium text-blue-700 outfit">
                  Sleep & Stress Management
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="sleepHygiene"
                    checked={formData.sleepHygiene}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    MA reviewed sleep hygiene strategies: consistent bedtime,
                    avoiding screens before sleep, keeping bedroom
                    cool/dark/quiet, limiting caffeine
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="stressReduction"
                    checked={formData.stressReduction}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    MA discussed stress reduction techniques: breathing,
                    walking, music, stretching, limiting news exposure
                  </span>
                </label>

                <h3 className="font-medium text-blue-700 mt-4 outfit">
                  Referrals in El Paso (if patient interested)
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="mhmrReferral"
                    checked={formData.mhmrReferral}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Referred to El Paso MHMR Crisis Services
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="emergenceReferral"
                    checked={formData.emergenceReferral}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Referred to Emergence Health Network
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="projectVidaReferral"
                    checked={formData.projectVidaReferral}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Referred to Project Vida, Aliviane, or University Behavioral
                    Health for outpatient services
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="nutritionReferral2"
                    checked={formData.nutritionReferral2}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Referred to nutrition or physical health support
                  </span>
                </label>

                <h3 className="font-medium text-blue-700 mt-4 outfit">
                  Transportation & Access to Care
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="transportationInfo"
                    checked={formData.transportationInfo}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Patient was given info on local Medicaid transportation or
                    Sun Metro Lift
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="appointmentReminders"
                    checked={formData.appointmentReminders}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Appointment reminders were offered (text, email, call)
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="telehealthOffer"
                    checked={formData.telehealthOffer}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Patient offered option for telehealth follow-up
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* 🗂️ Care Plan Goals and Focus Areas */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-blue-800 flex items-center outfit">
              <span className="mr-2">🗂️</span> Care Plan Goals and Focus Areas
            </h2>
            <p className="text-gray-600 italic">
              (Check all that apply based on patient's current needs)
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-medium outfit text-blue-700 flex items-center">
                  <span className="mr-2">🧠</span> Mental Health & Symptom
                  Management
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="reduceSymptoms"
                    checked={formData.reduceSymptoms}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Reduce symptoms of depression and/or anxiety
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="decreaseMoodSwings"
                    checked={formData.decreaseMoodSwings}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Decrease frequency/severity of mood swings
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="improveCoping"
                    checked={formData.improveCoping}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Improve coping with stress or trauma
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="therapyParticipation"
                    checked={formData.therapyParticipation}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Increase participation in therapy
                  </span>
                </label>

                <h3 className="mt-4 font-medium outfit text-blue-700 flex items-center">
                  <span className="mr-2">🛌</span> Sleep & Stress
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="improveSleep"
                    checked={formData.improveSleep}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Improve sleep quality
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="reduceStress"
                    checked={formData.reduceStress}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Reduce stress with behavioral strategies
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="physicalActivity"
                    checked={formData.physicalActivity}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Promote regular physical activity
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="mindfulness"
                    checked={formData.mindfulness}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Teach mindfulness or relaxation
                  </span>
                </label>

                <h3 className="mt-4 font-medium outfit text-blue-700 flex items-center">
                  <span className="mr-2">🧍</span> Function & Daily Living
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="improveFocus"
                    checked={formData.improveFocus}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Improve focus or daily function
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="supportWorkSchool"
                    checked={formData.supportWorkSchool}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Support returning to school/work
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="dailyRoutines"
                    checked={formData.dailyRoutines}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Assist with daily routines and goals
                  </span>
                </label>

                <h3 className="mt-4 font-medium outfit text-blue-700 flex items-center">
                  <span className="mr-2">📲</span> Access to Care & Logistics
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="transportationSolutions"
                    checked={formData.transportationSolutions}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Offer transportation solutions
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="telehealthAppropriate"
                    checked={formData.telehealthAppropriate}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Offer telehealth when appropriate
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="careCoordination"
                    checked={formData.careCoordination}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Help with care coordination
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="financialInfo"
                    checked={formData.financialInfo}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Provide insurance or financial aid info
                  </span>
                </label>

                <h3 className="mt-4 font-medium outfit text-blue-700 flex items-center">
                  <span className="mr-2">📘</span> Education & Health Literacy
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="diagnosisEducation"
                    checked={formData.diagnosisEducation}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Teach about diagnosis/treatment
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="selfAwareness"
                    checked={formData.selfAwareness}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Promote self-awareness and insight
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="provideResources"
                    checked={formData.provideResources}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Provide written or visual resources
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="smartGoals"
                    checked={formData.smartGoals}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Help set SMART goals
                  </span>
                </label>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium text-blue-700 flex items-center">
                  <span className="mr-2">💊</span> Medication Adherence & Side
                  Effects
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="improveAdherence"
                    checked={formData.improveAdherence}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Improve medication adherence
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="manageSideEffects"
                    checked={formData.manageSideEffects}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Reduce/manage side effects
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="understandMeds"
                    checked={formData.understandMeds}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Increase patient’s understanding of meds
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="coordinateChanges"
                    checked={formData.coordinateChanges}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Coordinate with provider on changes
                  </span>
                </label>

                <h3 className="mt-4 font-medium text-blue-700 flex items-center">
                  <span className="mr-2">🥗</span> Nutrition & Physical Health
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="improveDiet"
                    checked={formData.improveDiet}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Improve diet for mental health
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="addressWeight"
                    checked={formData.addressWeight}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Address weight or appetite changes
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="dietaryReferral"
                    checked={formData.dietaryReferral}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Refer to dietary or physical wellness services
                  </span>
                </label>

                <h3 className="mt-4 font-medium text-blue-700 flex items-center">
                  <span className="mr-2">🧑‍🤝‍🧑</span> Social & Community Support
                </h3>
                <label className="inline-flex items-center w-full">
                  <input
                    type="checkbox"
                    name="strengthenSupport"
                    checked={formData.strengthenSupport}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Strengthen support network
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="reduceIsolation"
                    checked={formData.reduceIsolation}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">Reduce isolation</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="communityResources"
                    checked={formData.communityResources}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Connect to community mental health resources
                  </span>
                </label>

                <h3 className="mt-4 font-medium text-blue-700 flex items-center">
                  <span className="mr-2">🛟</span> Safety, Crisis & Emergency
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="crisisPlan"
                    checked={formData.crisisPlan}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Create or review crisis plan
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="updateContacts"
                    checked={formData.updateContacts}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Update emergency contacts
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="crisisEducation"
                    checked={formData.crisisEducation}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Educate on use of 988 or crisis lines
                  </span>
                </label>

                <h3 className="mt-4 font-medium text-blue-700 flex items-center">
                  <span className="mr-2">🕊️</span> Cultural, Spiritual &
                  Personal Values
                </h3>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="culturalBeliefs"
                    checked={formData.culturalBeliefs}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Respect cultural beliefs in care
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="spiritualPractices"
                    checked={formData.spiritualPractices}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Include spiritual practices if meaningful
                  </span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="checkbox"
                    name="patientValues"
                    checked={formData.patientValues}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <span className="ml-2 text-gray-700">
                    Align care plan with patient values
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-8 outfit">
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-medium rounded-lg shadow-md hover:from-blue-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all transform hover:scale-105"
            >
              Submit Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PsychiatricCCMForm;
