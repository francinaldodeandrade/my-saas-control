import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";

import {
  ChevronDown,
  Menu,
} from "lucide-react";

import { menuItems } from "../../config/menu.config";

import useAuth from "../../modules/auth/hooks/useAuth";
import usePermission from "../../modules/auth/hooks/usePermission";

import "../../styles/sidebar.css";

export default function Sidebar() {
  const { user, tenant } =
    useAuth();

  const { can } =
    usePermission();

  const [collapsed, setCollapsed] =
    useState(false);

  const [openMenus, setOpenMenus] =
    useState({
      CRM: true,
      Estoque: true,
      Compras: true,
      Configurações: true,
    });

  function toggleMenu(label) {
    setOpenMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  }

  const filteredMenu =
    useMemo(() => {
      return menuItems
        .map((item) => {
          if (!item.children) {
            if (
              item.permission &&
              !can(item.permission)
            ) {
              return null;
            }

            return item;
          }

          const children =
            item.children.filter(
              (child) => {
                if (
                  !child.permission
                ) {
                  return true;
                }

                return can(
                  child.permission
                );
              }
            );

          if (
            children.length === 0
          ) {
            return null;
          }

          return {
            ...item,
            children,
          };
        })
        .filter(Boolean);
    }, [can]);

  return (
    <aside
      className={`sidebar ${
        collapsed
          ? "collapsed"
          : ""
      }`}
    >
      <div className="sidebar-header">
        {!collapsed && (
          <div>
            <h1 className="sidebar-logo">
              {tenant?.brandName ||
                "ERP SaaS"}
            </h1>

            <small>
              {tenant?.slug ||
                "Sistema"}
            </small>
          </div>
        )}

        <button
          className="sidebar-toggle"
          onClick={() =>
            setCollapsed(
              !collapsed
            )
          }
        >
          <Menu size={20} />
        </button>
      </div>

      <nav className="sidebar-nav">
        {filteredMenu.map(
          (item) => {
            const Icon =
              item.icon;

            if (
              !item.children
            ) {
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({
                    isActive,
                  }) =>
                    `sidebar-link ${
                      isActive
                        ? "active"
                        : ""
                    }`
                  }
                >
                  <Icon size={20} />

                  {!collapsed && (
                    <span>
                      {item.label}
                    </span>
                  )}
                </NavLink>
              );
            }

            return (
              <div
                key={
                  item.label}
                         className="sidebar-group" >
                <button
                  className="sidebar-group-button"
                  onClick={() =>
                    toggleMenu(
                      item.label
                    )
                  }
                >
                  <div className="sidebar-group-left">
                    <Icon size={20} />

                    {!collapsed && (
                      <span>
                        {
                          item.label
                        }
                      </span>
                    )}
                  </div>

                  {!collapsed && (
                    <ChevronDown
                      size={16}
                      className={
                        openMenus[
                          item.label
                        ]
                          ? "rotate"
                          : ""
                      }
                    />
                  )}
                </button>

                {!collapsed &&
                  openMenus[
                    item.label
                  ] && (
                    <div className="sidebar-submenu">
                      {item.children.map(
                        (
                          child
                        ) => (
                          <NavLink
                            key={
                              child.path
                            }
                            to={
                              child.path
                            }
                            className={({
                              isActive,
                            }) =>
                              `sidebar-sublink ${
                                isActive
                                  ? "active"
                                  : ""
                              }`
                            }
                          >
                            {
                              child.label
                            }
                          </NavLink>
                        )
                      )}
                    </div>
                  )}
              </div>
            );
          }
        )}
      </nav>

      {!collapsed && (
        <div className="sidebar-footer">
          <span>
            {user?.name}
          </span>

          <small>
            {
              user?.role?.name
            }
          </small>
        </div>
      )}
    </aside>
                            );
                            }

# Original

import {
  useMemo,
  useState,
} from "react";

import {
  NavLink,
} from "react-router-dom";

import {
  ChevronDown,
  Menu,
} from "lucide-react";

import {
  menuItems,
} from "../../config/menu.config";

import usePermission from
  "../../modules/auth/hooks/usePermission";

import useAuth from "../../modules/auth/hooks/useAuth";

export default function Sidebar() {
  const {
    user,
    tenant,
  } = useAuth();

  const [collapsed, setCollapsed] =
    useState(false);

  const [openMenus, setOpenMenus] =
    useState({
      CRM: true,
      Estoque: true,
      Compras: true,
    });

  const role =
    user?.role?.name;

  const filteredMenu =
    useMemo(() => {
      return menuItems.filter(
        (menu) => {
          if (!menu.roles) {
            return true;
          }

          return menu.roles.includes(
            role
          );
        }
      );
    }, [role]);

  function toggleMenu(label) {
    setOpenMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  }

  const filteredChildren =
  item.children.filter(
    (child) => {
      if (
        !child.permission
      ) {
        return true;
      }

      return can(
        child.permission
      );
    }
  );

  return (
    <aside
      className={`sidebar ${
        collapsed
          ? "collapsed"
          : ""
      }`}
    >
      <div className="sidebar-header">

        {!collapsed && (
          <div>
            <h1
              className="
                sidebar-logo
              "
            >
              {tenant?.brandName ||
                "ERP SaaS"}
            </h1>

            <small>
              {tenant?.slug}
            </small>
          </div>
        )}

        <button
          className="sidebar-toggle"
          onClick={() =>
            setCollapsed(
              !collapsed
            )
          }
        >
          <Menu size={20} />
        </button>
      </div>

      <nav className="sidebar-nav">

        {filteredMenu.map(
          (item) => {
            const Icon =
              item.icon;

            if (
              !item.children
            ) {
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({
                    isActive,
                  }) =>
                    `sidebar-link ${
                      isActive
                        ? "active"
                        : ""
                    }`
                  }
                >
                  <Icon size={20} />

                  {!collapsed && (
                    <span>
                      {
                        item.label
                      }
                    </span>
                  )}
                </NavLink>
              );
            }

            return (
              <div
                key={
                  item.label
       }
                className="
                  sidebar-group
                "
              >
                <button
                  className="
                    sidebar-group-button
                  "
                  onClick={() =>
                    toggleMenu(
                      item.label
                    )
                  }
                >
                  <div
                    className="
                      sidebar-group-left
                    "
                  >
                    <Icon
                      size={20}
                    />

                    {!collapsed && (
                      <span>
                        {
                          item.label
                        }
                      </span>
                    )}
                  </div>

                  {!collapsed && (
                    <ChevronDown
                      size={16}
                      className={
                        openMenus[
                          item.label
                        ]
                          ? "rotate"
                          : ""
                      }
                    />
                  )}
                </button>

                {!collapsed &&
                  openMenus[
                    item.label
                  ] && (
                    <div
                      className="
                      sidebar-submenu
                    "
                    >
                      {item.children.map(
                        (
                          child
                        ) => (
                          <NavLink
                            key={
                              child.path
                            }
                            to={
                              child.path
                            }
                            className={({
                              isActive,
                            }) =>
                              `sidebar-sublink ${
                                isActive
                                  ? "active"
                                  : ""
                              }`
                            }
                          >
                            {
                              child.label
                            }
                          </NavLink>
                        )
                      )}
                    </div>
                  )}
              </div>
            );
          }
        )}

      </nav>

      {!collapsed && (
        <div className="sidebar-footer">

          <span>
            {user?.name}
          </span>

          <small>
            {
              user?.role?.name
            }
          </small>

        </div>
      )}
    </aside>
  );
}

