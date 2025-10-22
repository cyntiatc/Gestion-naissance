import { Outlet } from "react-router";
import Nav from "../components/nav/Nav";
//pl-64 c'est pour que le contenu de gauche qui est fixe ne cahe pas le conetenu de droite
function PrivateLayout() {
  return (
    <section className="border-4 border-red-700 min-h-screen">
      <Nav />
      <main className="wrapper pl-64 pr-10">
        <header className="flex justify-between my-3 text-2xl font-extrabold">
          <h3>Déclarations</h3>
          <span>Cyntia</span>
        </header>
        <Outlet />
      </main>
    </section>
  );
}

export default PrivateLayout;
