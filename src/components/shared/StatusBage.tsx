import { getStatutColor, getStatutLabel } from "@/utils";
type Props = {
  status: string;
};

function StatusBage({ status }: Props) {
  console.log("statut recu:", status);
  return (
    <span className={` p-2 text-center ${getStatutColor(status)}`}>
      {getStatutLabel(status)}
    </span>
  );
}

export default StatusBage;
