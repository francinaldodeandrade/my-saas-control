import {
  ChevronRight,
  Home,
} from "lucide-react";

import "../../styles/crud.css";

export default function PageToolbar({
  title,
  subtitle,
  actions,
  breadcrumbs = [],
}) {
  return (
    <div className="crud-toolbar">
      {breadcrumbs.length > 0 && (
        <div className="crud-breadcrumb">
          <Home size={14} />

          {breadcrumbs.map(
            (item) => (
              <div
                key={item}
                className="crud-breadcrumb-item"
              >
                <ChevronRight
                  size={14}
                />

                <span>{item}</span>
              </div>
            )
          )}
        </div>
      )}

      <div className="crud-toolbar-header">
        <div>
          <h1 className="crud-page-title">
            {title}
          </h1>

          {subtitle && (
            <p className="crud-page-subtitle">
              {subtitle}
            </p>
          )}
        </div>

        {actions && (
          <div className="crud-toolbar-actions">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}