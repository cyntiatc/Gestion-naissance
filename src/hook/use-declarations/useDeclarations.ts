import { search } from "@/service";
import type { Declaration } from "@/type/Declaration";
import { useEffect, useState } from "react";
//l' objectif de créer notre propre hook est de séparer la partie traiteme
// nt de la partie affichage de notre composant de maniere à ce que la partie affichage reste dans le composant et la partie traitement dans notre propre hook que nou avons créer
function useDeclarations() {
  const [declarations, setDeclarations] = useState<Declaration[]>([]);
  const getDeclaration = async () => {
    const data = await search("declarations"); //declaration ici est une url //les données viennent de la methode service
    setDeclarations(data);
  };
  useEffect(() => {
    getDeclaration();
  }, []);

  return { declarations };
}

export { useDeclarations };
