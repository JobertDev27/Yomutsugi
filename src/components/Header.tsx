import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import type { JwtPayload } from "@supabase/supabase-js";
import { supabase } from "../utils/supabase";
import { useAuth } from "../hooks/useAuth";

export default function Header() {
  const claims: JwtPayload | null = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error);
      return;
    }

    closeMenu();
    navigate({ to: "/" });
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const query = formData.get("title") as string;

    closeMenu();
    navigate({ to: "/animes", search: { title: query } });
  };

  const searchForm = (className: string) => (
    <form className={className} onSubmit={handleSearch}>
      <input
        type="search"
        name="title"
        className="min-w-0 w-full max-w-[550px] flex-1 border border-border py-2 px-4 rounded-l-md"
        placeholder="Search..."
      />
      <button
        type="submit"
        className="border border-border py-2 px-4 bg-border rounded-r-lg"
        aria-label="Search"
      >
        🔍︎
      </button>
    </form>
  );

  return (
    <header className="relative z-100 flex w-full flex-wrap items-center gap-3 p-3 md:flex-nowrap md:gap-5 md:p-5 justify-between">
      <div className="order-1">
        <h1>Yomutsugi</h1>
      </div>

      <button
        type="button"
        className="order-2 ml-auto border border-border rounded-md px-3 py-2 md:hidden"
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {searchForm(
        "hidden md:order-2 md:flex md:flex-1 md:items-center md:justify-center"
      )}

      <nav
        id="main-nav"
        className={`${
          menuOpen ? "flex" : "hidden"
        } order-4 w-full flex-col items-start gap-3 md:order-3 md:flex md:w-auto md:flex-row md:items-center md:justify-center md:gap-5`}
      >
        {searchForm("flex w-full items-center md:hidden")}

        <Link to="/" onClick={closeMenu}>
          Library
        </Link>
        <Link to="/animes" onClick={closeMenu}>
          Browse
        </Link>
        {claims ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/auth" onClick={closeMenu}>
            Login
          </Link>
        )}
      </nav>
    </header>
  );
}

