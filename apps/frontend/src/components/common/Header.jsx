import {
  Bell,
  Search,
  Settings,
  Moon,
  LogOut,
} from "lucide-react";

import useAuthStore from "../../stores/authStore";

import "../../styles/header.css";

export default function Header() {
  const user =
    useAuthStore(
      (state) => state.user
    );

  const logout =
    useAuthStore(
      (state) => state.logout
    );

  return (
    <header className="header">

      <div className="header-left">
        <h1 className="header-title">
          Dashboard
        </h1>

        <p className="header-subtitle">
          Bem-vindo ao ERP
        </p>
      </div>

      <div className="header-right">

        <div className="search-container">
          <Search
            size={18}
            className="search-icon"
          />

          <input
            type="text"
            placeholder="Pesquisar..."
            className="search-input"
          />
        </div>

        <button className="icon-button">
          <Moon size={20} />
        </button>

        <button className="icon-button">
          <Bell size={20} />
        </button>

        <button className="icon-button">
          <Settings size={20} />
        </button>

        <button
          className="icon-button"
          onClick={logout}
          title="Sair"
        >
          <LogOut size={20} />
        </button>

        <div className="user-box">

          <div className="user-avatar">
            {user?.name?.charAt(0) ||
              "A"}
          </div>

          <div className="user-info">

            <span className="user-name">
              {user?.name ||
                "Administrador"}
            </span>

            <span className="user-role">
              {user?.role?.name ||
                "Administrador"}
            </span>

          </div>

        </div>

      </div>

    </header>
  );
}