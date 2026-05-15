/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AuthProvider } from "./contexts/AuthContext";
import { BabyProvider } from "./contexts/BabyContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthGate } from "./components/auth/AuthGate";
import { Dashboard } from "./components/dashboard/Dashboard";

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <BabyProvider>
          <AuthGate>
            <Dashboard />
          </AuthGate>
        </BabyProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}
