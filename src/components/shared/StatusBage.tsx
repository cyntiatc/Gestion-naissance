import { getStatutColor, getStatutLabel } from "@/utils";
type Props = {
  statut: string;
};

function StatusBage({ statut }: Props) {
  return (
    <span className={` p-2 text-center ${getStatutColor(statut)}`}>
      {getStatutLabel(statut)}
    </span>
  );
}

export default StatusBage;
