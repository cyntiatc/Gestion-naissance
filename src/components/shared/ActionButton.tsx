type Props = {
  classes: string;
  children: React.ReactElement;
  action: () => null; //signifie que le type icic c'est une methode
};
function ActionButton({ classes, children, action }: Props) {
  return (
    <button
      type="button"
      className={` p-2 text-center ${classes}`}
      onClick={action}
    >
      {children}
    </button>
  );
}

export default ActionButton;
