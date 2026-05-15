import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { db, OperationType, handleFirestoreError } from "../firebase";
import { collection, query, where, onSnapshot, addDoc, serverTimestamp, doc, updateDoc, deleteDoc, setDoc } from "firebase/firestore";
import { Baby, WeightLog, Milestone, Vaccination } from "../types";
import { DEFAULT_MILESTONES, DEFAULT_VACCINATIONS } from "../constants";

interface BabyContextType {
  babies: Baby[];
  selectedBaby: Baby | null;
  setSelectedBaby: (baby: Baby | null) => void;
  weightLogs: WeightLog[];
  milestones: Milestone[];
  vaccinations: Vaccination[];
  loading: boolean;
  addBaby: (name: string, dob: Date, gender: 'boy' | 'girl' | 'other', motherName: string, fatherName: string, contactNumber: string, birthWeight: number, bloodGroup?: string, hospitalName?: string) => Promise<void>;
  updateBaby: (babyId: string, data: Partial<Baby>) => Promise<void>;
  deleteBaby: (babyId: string) => Promise<void>;
  addWeightLog: (weight: number, date: Date) => Promise<void>;
  updateWeightLog: (logId: string, weight: number, date: Date) => Promise<void>;
  deleteWeightLog: (logId: string) => Promise<void>;
  toggleMilestone: (milestoneId: string, completed: boolean) => Promise<void>;
  toggleVaccination: (vaccinationId: string, completed: boolean) => Promise<void>;
}

const BabyContext = createContext<BabyContextType | undefined>(undefined);

export function BabyProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [babies, setBabies] = useState<Baby[]>([]);
  const [selectedBaby, setSelectedBaby] = useState<Baby | null>(null);
  const [weightLogs, setWeightLogs] = useState<WeightLog[]>([]);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [vaccinations, setVaccinations] = useState<Vaccination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setBabies([]);
      setSelectedBaby(null);
      setLoading(false);
      return;
    }

    const q = query(collection(db, "babies"), where("parentId", "==", user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const babyList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Baby));
      setBabies(babyList);
      if (babyList.length > 0 && !selectedBaby) {
        setSelectedBaby(babyList[0]);
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "babies");
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (!selectedBaby) {
      setWeightLogs([]);
      setMilestones([]);
      setVaccinations([]);
      return;
    }

    const weightSub = onSnapshot(collection(db, `babies/${selectedBaby.id}/weightLogs`), (snapshot) => {
      setWeightLogs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WeightLog)));
    });

    const milestoneSub = onSnapshot(collection(db, `babies/${selectedBaby.id}/milestones`), (snapshot) => {
      setMilestones(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Milestone)));
    });

    const vaccinationSub = onSnapshot(collection(db, `babies/${selectedBaby.id}/vaccinations`), (snapshot) => {
      setVaccinations(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Vaccination)));
    });

    return () => {
      weightSub();
      milestoneSub();
      vaccinationSub();
    };
  }, [selectedBaby]);

  const addBaby = async (
    name: string, 
    dob: Date, 
    gender: 'boy' | 'girl' | 'other',
    motherName: string,
    fatherName: string,
    contactNumber: string,
    birthWeight: number,
    bloodGroup?: string,
    hospitalName?: string
  ) => {
    if (!user) return;
    try {
      const babyRef = await addDoc(collection(db, "babies"), {
        parentId: user.uid,
        name,
        dob,
        gender,
        motherName,
        fatherName,
        contactNumber,
        birthWeight,
        bloodGroup: bloodGroup || "",
        hospitalName: hospitalName || "",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      // ... rest of init logic
      const babyId = babyRef.id;
      // Initialize subcollections using deterministic IDs from templates
      for (const m of DEFAULT_MILESTONES) {
        await setDoc(doc(db, `babies/${babyId}/milestones`, m.id), {
          id: m.id,
          name: m.name,
          category: m.category,
          completed: false,
          ageRange: m.months + " months"
        });
      }
      for (const v of DEFAULT_VACCINATIONS) {
        // Due date calculation based on treatment: start from DOB
        const dueDate = new Date(dob.getTime());
        dueDate.setMonth(dueDate.getMonth() + v.months);

        await setDoc(doc(db, `babies/${babyId}/vaccinations`, v.id), {
          id: v.id,
          name: v.name,
          disease: v.disease,
          completed: false,
          dueDate: dueDate,
        });
      }
      // Also add initial weight log from birth weight
      await addDoc(collection(db, `babies/${babyId}/weightLogs`), {
        weight: birthWeight,
        date: dob,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "babies");
    }
  };

  const updateBaby = async (babyId: string, data: Partial<Baby>) => {
    try {
      await updateDoc(doc(db, "babies", babyId), { ...data, updatedAt: serverTimestamp() });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `babies/${babyId}`);
    }
  };

  const deleteBaby = async (babyId: string) => {
    try {
      await deleteDoc(doc(db, "babies", babyId));
      if (selectedBaby?.id === babyId) {
        setSelectedBaby(babies.find(b => b.id !== babyId) || null);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `babies/${babyId}`);
    }
  };

  const addWeightLog = async (weight: number, date: Date) => {
    if (!selectedBaby) return;
    try {
      await addDoc(collection(db, `babies/${selectedBaby.id}/weightLogs`), {
        weight,
        date: date,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `babies/${selectedBaby.id}/weightLogs`);
    }
  };

  const updateWeightLog = async (logId: string, weight: number, date: Date) => {
    if (!selectedBaby) return;
    const path = `babies/${selectedBaby.id}/weightLogs/${logId}`;
    try {
      await updateDoc(doc(db, path), {
        weight,
        date,
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteWeightLog = async (logId: string) => {
    if (!selectedBaby) return;
    const path = `babies/${selectedBaby.id}/weightLogs/${logId}`;
    try {
      await deleteDoc(doc(db, path));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const toggleMilestone = async (milestoneId: string, completed: boolean) => {
    if (!selectedBaby) return;
    const path = `babies/${selectedBaby.id}/milestones/${milestoneId}`;
    try {
      await updateDoc(doc(db, path), {
        completed,
        completedDate: completed ? serverTimestamp() : null
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const toggleVaccination = async (vaccinationId: string, completed: boolean) => {
    if (!selectedBaby) return;
    const path = `babies/${selectedBaby.id}/vaccinations/${vaccinationId}`;
    try {
      await updateDoc(doc(db, path), {
        completed,
        completedDate: completed ? serverTimestamp() : null
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  return (
    <BabyContext.Provider value={{
      babies, selectedBaby, setSelectedBaby, weightLogs, milestones, vaccinations, loading,
      addBaby, updateBaby, deleteBaby, addWeightLog, updateWeightLog, deleteWeightLog, toggleMilestone, toggleVaccination
    }}>
      {children}
    </BabyContext.Provider>
  );
}

export function useBaby() {
  const context = useContext(BabyContext);
  if (context === undefined) {
    throw new Error("useBaby must be used within a BabyProvider");
  }
  return context;
}
