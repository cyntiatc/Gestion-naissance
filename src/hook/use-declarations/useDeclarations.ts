import { search } from "@/service";
import type { Declaration } from "@/type/Declaration";
import { useEffect, useState } from "react";
//l' objectif de créer notre propre hook est de séparer la partie traiteme
// nt de la partie affichage de notre composant de maniere à ce que la partie affichage reste dans le composant et la partie traitement dans notre propre hook que nou avons créer
function useDeclarations() {
  const [declarations, setDeclarations] = useState<Declaration[]>([]);
  const [statusOrder, setStatusOrder] = useState(1);
  const [dateOrder, setDateOrder] = useState(1);
  const sortByDate = () => {
    const sortedDeclarations = declarations.sort(
      (itemOne: Declaration, itemTwo: Declaration) => {
        const { registered: itemOneDate } = itemOne;
        const { registered: itemTwoDate } = itemTwo;
        const jsDateOne = itemOneDate.split(" ")[0];
        const jsDateTwo = itemTwoDate.split(" ")[0];
        const result =
          new Date(jsDateOne).getTime() - new Date(jsDateTwo).getTime();

        setDateOrder(dateOrder * -1);
        return result * dateOrder;
      }
    );
    setDeclarations([...sortedDeclarations]);
  };
  const sortByStatus = () => {
    const sortedDeclarations = declarations.sort(
      (itemOne: Declaration, itemTwo: Declaration) => {
        const { statut: itemOneStatus } = itemOne;
        const { statut: itemTwoStatus } = itemTwo;
        let result = 0;
        if (itemOneStatus > itemTwoStatus) {
          result = 1;
        } else if (itemOneStatus < itemTwoStatus) {
          result = -1;
        }
        setStatusOrder(statusOrder * -1);
        return result * statusOrder;
      }
    );
    setDeclarations([...sortedDeclarations]);
  };
  const getDeclaration = async () => {
    const data = await search("declarations"); //declaration ici est une url //les données viennent de la methode service
    setDeclarations(data);
  };
  useEffect(() => {
    getDeclaration();
  }, []);

  return { declarations, sortByStatus, sortByDate };
}

export { useDeclarations };
