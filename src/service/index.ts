//on met notre search dans une methode pour ne pas l'écrire pour toutes les entités
//on ajoute des headers pour dire au serveur de noius envoyé rien que du json et rien d'autre
const host = "http://localhost:8080"; //si on ne précise pas l'url ici il ira chercher nos données en local
const search = async (url: string) => {
  const response = await fetch(`${host}/${url}`, {
    headers: { accept: "application/json" },
  });
  const data = await response.json();
  return data;
};
const create = async (url: string, body: any) => {
  const response = await fetch(`${host}/${url}`, {
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify(body),
    method: "POST",
  });
  return response;
};
export { search, create };
