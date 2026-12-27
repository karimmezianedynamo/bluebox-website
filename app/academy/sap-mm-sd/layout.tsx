import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProgressProvider } from "@/lib/mmsd/progress";
import Shell from "@/components/mmsd/Shell";

export const metadata: Metadata = {
  title: "Parcours SAP MM & SD — BlueBox Academy",
  description: "Programme structuré de formation SAP MM et SD sur 8 semaines : navigation SAP GUI et Fiori, structure organisationnelle, Procure-to-Pay, Order-to-Cash, paramétrage SPRO, intégration FI et préparation à la certification.",
};

export default function MmSdLayout({ children }: { children: ReactNode }) {
  return (
    <div lang="fr">
      <ProgressProvider>
        <Shell>{children}</Shell>
      </ProgressProvider>
    </div>
  );
}
