import { Outlet, useLocation } from "react-router";
import Nav from "../components/nav/Nav";
//pl-64 c'est pour que le contenu de gauche qui est fixe ne cahe pas le conetenu de droite
function PrivateLayout() {
  //c’est un hook qui donne des informations sur l’URL actuelle.
  const location = useLocation();

  // On détecte le chemin actuel
  const getPageTitle = () => {
    if (location.pathname.includes("declarations")) return "Déclarations";
    if (location.pathname.includes("requests")) return "Demandes";
    return "Espace privé";
  };
  return (
    <section className=" min-h-screen">
      <Nav />
      <main className="wrapper pl-64 pr-10">
        <header className="flex justify-between my-3 text-2xl font-extrabold">
          <h3>{getPageTitle()}</h3>
          <span>Cyntia</span>
        </header>
        <Outlet />
      </main>
    </section>
  );
}

export default PrivateLayout;
