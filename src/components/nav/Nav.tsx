import { Link } from "react-router";
import { NAV_LINKS } from "../../utils/data";
function Nav() {
  return (
    <nav className="bg-white z-10 shadow-md justify-between w-56 fixed flex flex-col top-0 left-0 bottom-0">
      <Link
        to={"/private/declartions"}
        className="bg-blue-600 text-white py-2 text-xl text-center uppercase font-extrabold"
      >
        Les nouvelles vies
      </Link>
      <ul>
        {NAV_LINKS.map(({ to, label }, index) => (
          <li
            key={`NAV_LINKS-${index}`}
            className={` border-b border-gray-300 ${
              index === 0 ? "border-t" : null
            }`}
          >
            <Link to={to} className="py-2 pl-2 hover:bg-gray-100 block">
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => null}
        className="bg-red-700 text-white text-xl py-2 font-normal hover:border hover:border-red-700 hover:text-red-700 hover:bg-white"
      >
        Déconnexion
      </button>
    </nav>
  );
}

export default Nav;
