import { getStatutColor } from "@/utils";
import { getStatutLabel } from "@/utils";
import { formatDate } from "@/utils";
import { useEffect, useState } from "react";

function Demandes() {
  const [requests, setRequests] = useState([]);
  const getDemandes = async () => {
    const response = await fetch("http://localhost:8080/requests");
    const data = await response.json();
    setRequests(data);
  };
  useEffect(() => {
    getDemandes();
  }, []);
  return (
    <div className="bg-white shadow-md rounded-md">
      <article className="grid grid-cols-11 items-center ">
        <span className={`p-2`}>Date demande</span>

        <span className={`p-2 col-span-2`}>Nom enfant</span>

        <span className={`p-2 col-span-2`}>Parent 1</span>

        <span className={`p-2 col-span-2`}>Parent 2</span>

        <span className={`p-2 col-span-2`}>Information demande</span>

        <span className={`p-2`}>Mairie</span>

        <span className={`p-2`}>Statut</span>
      </article>
      {requests.map((item, index) => (
        <article
          key={item.id}
          className={`grid grid-cols-11 items-center border-t border-gray-300 ${
            index % 2 === 0 ? "bg-gray-100" : null
          }`}
        >
          <span className={`p-2`}>{formatDate(item.requestDate)}</span>
          <span className={`p-2 col-span-2 flex flex-col`}>
            <span>{item.child.firstName}</span>
            <span className="uppercase">{item.child.lastName}</span>
          </span>
          <span className={`p-2 col-span-2 flex flex-col`}>
            <span>{item.firstParent.firstName}</span>
            <span className="uppercase">{item.firstParent.lastName}</span>
          </span>
          <span className={`p-2 col-span-2 flex flex-col `}>
            <span>{item.secondParent.firstName}</span>
            <span className="uppercase">{item.secondParent.lastName}</span>
          </span>
          <span className={`p-2 col-span-2`}>
            <span>{item.requestInfo.typeRequest}</span>
          </span>
          <span className={`p-2`}>
            <span> {item.company.name}</span>
          </span>
          <span className={`p-2 ${getStatutColor(item.status)}`}>
            {getStatutLabel(item.status)}
          </span>
        </article>
      ))}
    </div>
  );
}

export default Demandes;
