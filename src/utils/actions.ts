const getStatutColor = (statut: string) => {
  switch (statut) {
    case "NEW":
      return "bg-blue-100 text-blue-600 text-center";
    case "ONGOING":
      return "bg-amber-100 text-amber-600 text-center";
    case "VALIDED":
      return "bg-green-100 text-green-600 text-center";
    case "REJECTED":
      return "bg-red-100 text-red-600 text-center";
    default:
      return "";
  }
};

const getStatutLabel = (statut: string) => {
  switch (statut) {
    case "NEW":
      return "Nouveau";
    case "ONGOING":
      return "En cours";
    case "VALIDED":
      return "Validée";
    case "REJECTED":
      return "Rejetée";
    default:
      return "";
  }
};
export { getStatutColor, getStatutLabel };
