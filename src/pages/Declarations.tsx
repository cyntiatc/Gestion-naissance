import { useDeclarations } from "@/hook";
import DeclarationsItems from "@/components/declarations/DeclarationsItems";

function Declarations() {
  const { declarations, sortByStatus, sortByDate } = useDeclarations();
  return (
    <div className=" bg-white shadow-md rounded-md ">
      <DeclarationsItems
        declarations={declarations}
        sortByStatus={sortByStatus}
        sortByDate={sortByDate}
      />
    </div>
  );
}

export default Declarations;
