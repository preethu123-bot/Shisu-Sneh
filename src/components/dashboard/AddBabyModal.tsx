import { useState } from "react";
import { useBaby } from "../../contexts/BabyContext";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, User, Heart } from "lucide-react";
import React from "react";

export function AddBabyModal({ isOpen, onClose, isFirstBaby = false }: { isOpen: boolean, onClose: () => void, isFirstBaby?: boolean }) {
  const { addBaby } = useBaby();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    gender: "boy" as "boy" | "girl",
    birthWeight: "",
    motherName: "",
    fatherName: "",
    contactNumber: "",
    bloodGroup: "",
    hospitalName: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      setStep(2);
      return;
    }
    setIsSubmitting(true);
    try {
      await addBaby(
        formData.name,
        new Date(formData.dob),
        formData.gender,
        formData.motherName,
        formData.fatherName,
        formData.contactNumber,
        parseFloat(formData.birthWeight),
        formData.bloodGroup,
        formData.hospitalName
      );
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden relative shadow-2xl"
        >
          <button 
            onClick={onClose}
            className="absolute right-6 top-6 p-2 rounded-xl text-gray-400 hover:bg-gray-100 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <form onSubmit={handleSubmit} className="flex flex-col h-full max-h-[90vh]">
            <div className="p-10 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${step === 1 ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                  Step {step} of 2
                </span>
                <h2 className="text-2xl font-bold tracking-tight">
                  {step === 1 ? "Baby's Information" : "Parent's Information"}
                </h2>
              </div>
              <p className="text-gray-500 text-sm">
                {step === 1 ? "Fill in the basic details for your little one." : "Tell us a bit about the family."}
              </p>
            </div>

            <div className="flex-1 overflow-y-auto px-10 py-4 space-y-6 scrollbar-hide">
              {step === 1 ? (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="Baby's name"
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl pl-12 pr-5 py-4 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Date of Birth</label>
                      <input
                        required
                        type="date"
                        value={formData.dob}
                        onChange={(e) => updateField("dob", e.target.value)}
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Birth Weight (kg)</label>
                      <input
                        required
                        type="number"
                        step="0.01"
                        value={formData.birthWeight}
                        onChange={(e) => updateField("birthWeight", e.target.value)}
                        placeholder="3.2"
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Gender</label>
                    <div className="grid grid-cols-2 gap-4">
                      {["boy", "girl"].map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => updateField("gender", g)}
                          className={`py-4 rounded-2xl font-bold border-2 transition-all capitalize ${
                            formData.gender === g 
                              ? g === "boy" ? "bg-blue-50 border-blue-200 text-blue-600" : "bg-rose-50 border-rose-200 text-rose-600"
                              : "bg-white border-gray-100 text-gray-400 hover:border-gray-200"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Blood Group</label>
                      <input
                        type="text"
                        value={formData.bloodGroup}
                        onChange={(e) => updateField("bloodGroup", e.target.value)}
                        placeholder="O+"
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Hospital</label>
                      <input
                        type="text"
                        value={formData.hospitalName}
                        onChange={(e) => updateField("hospitalName", e.target.value)}
                        placeholder="City Hospital"
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Mother's Name</label>
                    <input
                      required
                      type="text"
                      value={formData.motherName}
                      onChange={(e) => updateField("motherName", e.target.value)}
                      className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Father's Name</label>
                    <input
                      required
                      type="text"
                      value={formData.fatherName}
                      onChange={(e) => updateField("fatherName", e.target.value)}
                      className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Contact Number</label>
                    <input
                      required
                      type="tel"
                      value={formData.contactNumber}
                      onChange={(e) => updateField("contactNumber", e.target.value)}
                      placeholder="+91"
                      className="w-full bg-gray-50/50 border border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-rose-100 transition-all"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="p-10 pt-4 flex gap-4">
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 soft-button bg-gray-100 text-gray-600"
                >
                  Back
                </button>
              )}
              <button
                disabled={isSubmitting}
                className="flex-[2] soft-button bg-gray-900 text-white shadow-xl shadow-gray-200"
              >
                {isSubmitting ? "Initialising..." : step === 1 ? "Next Step" : "Complete Profile"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
