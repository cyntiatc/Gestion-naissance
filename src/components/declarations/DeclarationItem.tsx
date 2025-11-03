import { formatDate } from "@/utils";
import ActionButton from "../shared/ActionButton";
import StatusBage from "../shared/StatusBage";
import type { Declaration } from "@/type/Declaration";
type Props = {
  declaration: Declaration;
  index: number;
};

function DeclarationItem({ declaration: item, index }: Props) {
  //ici dans le composant ActionButton  on passe un children qui est un mot clé en React qui permet de passer une balise ou plusieurs balises dans un composant
  return (
    <article
      key={item.id}
      className={`grid grid-cols-12 border-t border-gray-300 items-center ${
        index % 2 === 0 ? "bg-gray-100" : null
      }`}
    >
      <span className={` p-2`}>{formatDate(item.registered)}</span>
      <span className={` p-2 col-span-2 flex flex-col`}>
        <span>{item.child.firstName}</span>
        <span className="uppercase">{item.child.lastName}</span>
      </span>
      <span className={` p-2`}>
        {item?.child?.birthDate ? formatDate(item.child.birthDate) : null}
      </span>
      <span className={` p-2`}>
        <span>{item.company.name}</span>
      </span>
      <span className={` p-2 col-span-2 flex flex-col`}>
        <span>{item.firstParent.firstName}</span>
        <span className="uppercase">{item.firstParent.lastName}</span>
      </span>
      <span className={` p-2 col-span-2 flex flex-col`}>
        <span>{item.secondParent.firstName}</span>
        <span className="uppercase">{item.secondParent.lastName}</span>
      </span>
      <StatusBage statut={item.statut} />

      <ActionButton
        classes="p-2  col-span-2 flex flex-col "
        action={() => null}
      >
        <span>action</span>
      </ActionButton>
    </article>
  );
}

export default DeclarationItem;
