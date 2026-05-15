
import { useState, useEffect, FormEvent } from "react";
import { useBaby } from "../../contexts/BabyContext";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, User, Heart, Trash2, AlertTriangle } from "lucide-react";
import { Baby } from "../../types";
import { format } from "date-fns";

export function EditBabyModal({ isOpen, onClose, baby }: { isOpen: boolean, onClose: () => void, baby: Baby }) {
  const { updateBaby, deleteBaby } = useBaby();
  const [formData, setFormData] = useState({
    name: baby.name,
    dob: format(baby.dob.toDate ? baby.dob.toDate() : new Date(baby.dob), 'yyyy-MM-dd'),
    gender: baby.gender,
    birthWeight: baby.birthWeight.toString(),
    motherName: baby.motherName,
    fatherName: baby.fatherName,
    contactNumber: baby.contactNumber,
    bloodGroup: baby.bloodGroup || "",
    hospitalName: baby.hospitalName || ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (baby) {
      setFormData({
        name: baby.name,
        dob: format(baby.dob.toDate ? baby.dob.toDate() : new Date(baby.dob), 'yyyy-MM-dd'),
        gender: baby.gender,
        birthWeight: baby.birthWeight.toString(),
        motherName: baby.motherName,
        fatherName: baby.fatherName,
        contactNumber: baby.contactNumber,
        bloodGroup: baby.bloodGroup || "",
        hospitalName: baby.hospitalName || ""
      });
    }
  }, [baby]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await updateBaby(baby.id, {
        name: formData.name,
        dob: new Date(formData.dob),
        gender: formData.gender,
        motherName: formData.motherName,
        fatherName: formData.fatherName,
        contactNumber: formData.contactNumber,
        birthWeight: parseFloat(formData.birthWeight),
        bloodGroup: formData.bloodGroup,
        hospitalName: formData.hospitalName
      });
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setIsSubmitting(true);
    try {
      await deleteBaby(baby.id);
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

          {showDeleteConfirm ? (
            <div className="p-10 text-center animate-fade-in">
              <div className="w-20 h-20 bg-rose-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-10 h-10 text-rose-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Delete Profile?</h2>
              <p className="text-gray-500 mb-8">This will permanently remove all health data for {baby.name}. This action cannot be undone.</p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 soft-button bg-gray-100 text-gray-600"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleDelete}
                  disabled={isSubmitting}
                  className="flex-1 soft-button bg-rose-500 text-white shadow-lg shadow-rose-100 font-bold"
                >
                  {isSubmitting ? "Deleting..." : "Delete now"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col h-full max-h-[90vh]">
              <div className="p-10 pb-4">
                <h2 className="text-2xl font-bold tracking-tight mb-1">Edit Baby Details</h2>
                <p className="text-gray-500 text-sm font-medium">Update the information for {baby.name}</p>
              </div>

              <div className="flex-1 overflow-y-auto px-10 py-4 space-y-6 scrollbar-hide">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      className="soft-input pl-12"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Date of Birth</label>
                    <input
                      required
                      type="date"
                      value={formData.dob}
                      onChange={(e) => updateField("dob", e.target.value)}
                      className="soft-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Birth Weight (kg)</label>
                    <input
                      required
                      type="number"
                      step="0.01"
                      value={formData.birthWeight}
                      onChange={(e) => updateField("birthWeight", e.target.value)}
                      className="soft-input"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Gender</label>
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Mother's Name</label>
                    <input
                      required
                      type="text"
                      value={formData.motherName}
                      onChange={(e) => updateField("motherName", e.target.value)}
                      className="soft-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Father's Name</label>
                    <input
                      required
                      type="text"
                      value={formData.fatherName}
                      onChange={(e) => updateField("fatherName", e.target.value)}
                      className="soft-input"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Contact Number</label>
                  <input
                    required
                    type="tel"
                    value={formData.contactNumber}
                    onChange={(e) => updateField("contactNumber", e.target.value)}
                    className="soft-input"
                  />
                </div>
              </div>

              <div className="p-10 pt-4 flex flex-col gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gray-900 text-white w-full py-4 rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 disabled:opacity-50"
                >
                  {isSubmitting ? "Updating..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-rose-500 font-bold text-xs flex items-center justify-center gap-2 hover:bg-rose-50 py-3 rounded-xl transition-all"
                >
                  <Trash2 className="w-3 h-3" /> Delete Baby Profile
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
