/**
 * Capacités de l'environnement d'exécution.
 * Le site Next.js dispose de l'impression et du téléchargement de fichiers ;
 * une version embarquée (page autonome dans un cadre isolé) peut remplacer ce module
 * pour masquer ces actions quand le navigateur les refuse.
 */
export const ENV = {
  canPrint: true,
  canDownload: true,
};
