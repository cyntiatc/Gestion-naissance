import { getStatutLabel, STATUS } from "@/utils";

type Props = {
  id: string;
  classes: string;
  children?: React.ReactElement;
  action: (data: { id: string; status: string }) => void; //signifie que le type icic c'est une methode
};
function ActionButton({ id, classes, action }: Props) {
  return (
    <div className={`${classes}`}>
      <select
        onChange={(event: any) => {
          const status = event.target.value;
          action({ id: id, status });
        }}
      >
        <option>Selectionner</option>
        {STATUS.map((item: string) => (
          <option value={item} key={`${id}-${item}`}>
            {getStatutLabel(item)}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ActionButton;
