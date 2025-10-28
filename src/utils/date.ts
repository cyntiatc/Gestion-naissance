//metthode permettant de formater la date
const daysOfWeek = ["Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam.", "Dim."];
const monthsOfYear = [
  "Jan.",
  "Fev.",
  "Mar.",
  "Avr.",
  "Mai.",
  "Juin.",
  "juil.",
  "Août.",
  "Sep.",
  "Oct.",
  "Nov.",
  "Dec.",
];
const formatDay = (day: number) => {
  return `0${day}`.slice(-2);
};

const formatDate = (value: string) => {
  const date = new Date(value.split(" ")[0]); //le split permet de supprimer l'espace et la valeur négative 2023-09-24T06:57:49 (-02:00)
  return `${formatDay(date.getDate())} ${
    monthsOfYear[date.getMonth()]
  } ${date.getFullYear()}`;
};
export { formatDate };
