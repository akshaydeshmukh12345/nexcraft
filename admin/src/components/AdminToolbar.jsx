import { Search } from "lucide-react";

export function AdminToolbar({ children }) {
  return <div className="toolbar">{children}</div>;
}

export function AdminSearchInput({
  value,
  onChange,
  placeholder = "Search…",
  label = "Search",
}) {
  return (
    <label className="search-field">
      <span className="visually-hidden">{label}</span>
      <Search size={15} aria-hidden="true" />
      <input
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export function AdminFilterSelect({
  value,
  onChange,
  options = [],
  label = "Filter",
}) {
  return (
    <label className="select-field">
      <span className="visually-hidden">{label}</span>
      <select
        value={value}
        aria-label={label}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function AdminToolbarMeta({ children }) {
  return <p className="toolbar-meta">{children}</p>;
}
