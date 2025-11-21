import { useDeclarations } from "@/hook";
import DeclarationsItems from "@/components/declarations/DeclarationsItems";
import { Link } from "react-router";

function Declarations() {
  const {
    declarations,
    filteredDeclarations,
    sortByStatus,
    filterRef,
    sortByDate,
    filterDeclarations,
    updateStatus,
  } = useDeclarations();
  return (
    <>
      <div className=" bg-white shadow-md rounded-md  mb-3 flex justify-between items-center px-3 py-3">
        <input
          type="text"
          name=""
          id="rechercher"
          className="bg-gray-200 rounded-md  px-3 py-2 w-96"
          placeholder="Rechercher par nom"
          ref={filterRef}
          onKeyUp={filterDeclarations}
        />
        <Link
          to={"/private/declarations/new"}
          className="bg-green-400 rounded-md text-white px-3 py-2"
        >
          Nouvelle déclaration
        </Link>
      </div>
      <div className=" bg-white shadow-md rounded-md ">
        <DeclarationsItems
          declarations={
            filteredDeclarations && filteredDeclarations.length
              ? filteredDeclarations
              : declarations
          }
          updateStatus={updateStatus}
          sortByStatus={sortByStatus}
          sortByDate={sortByDate}
        />
      </div>
    </>
  );
}

export default Declarations;
