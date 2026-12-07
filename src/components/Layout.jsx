import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  return (
    <>
      <nav style={{ display: "flex", gap: 12, padding: 12 }}>
        <Link to="/">Katalog</Link>
        {user && <Link to="/panel">Moje rezerwacje</Link>}
        {user ? (
          <button onClick={logout}>Wyloguj</button>
        ) : (
          <>
            <Link to="/login">Logowanie</Link>
            <Link to="/register">Rejestracja</Link>
          </>
        )}
      </nav>
      <main style={{ padding: 12 }}>
        <Outlet />
      </main>
    </>
  );
}
