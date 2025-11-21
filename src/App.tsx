import { Outlet } from "react-router";
import ApplicationContextProvider from "./context/ApplicationContextProvider";
function App() {
  return (
    <ApplicationContextProvider>
      <main className="min-h-screen">
        <Outlet />
      </main>
    </ApplicationContextProvider>
  );
}

export default App;
