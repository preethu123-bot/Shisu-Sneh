import { ReactNode } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { Login } from "./Login";
import { motion } from "motion/react";
import { Baby } from "lucide-react";

interface AuthGateProps {
  children: ReactNode;
}

export function AuthGate({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFF9F9] flex flex-col items-center justify-center p-6">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="p-6 bg-white rounded-[2.5rem] shadow-xl shadow-rose-100"
        >
          <div className="p-4 bg-rose-500 rounded-3xl">
            <Baby className="w-12 h-12 text-white" />
          </div>
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return <>{children}</>;
}
