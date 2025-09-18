"use client";

// import { useTheme } from "next-themes";
// import { useEffect, useState } from "react";
import Select from "react-select";

export default function ReactSelect(props) {
  // const { resolvedTheme } = useTheme();
  // const [isDark, setIsDark] = useState(false);

  // useEffect(() => {
  //   setIsDark(resolvedTheme === "dark");
  // }, [resolvedTheme]);

  const customStyles = {
    container: (provided) => ({
      ...provided,
      borderRadius: "15px",
      backgroundColor: "color-mix(in oklab, var(--input) 30%, transparent)",
    }),
    control: (provided, state) => ({
      ...provided,
      backgroundColor: "transparent",
      borderColor: state.isFocused ? "var(--ring)" : "var(--border)",
      color: "var(--foreground)",
      borderRadius: "15px",
      minHeight: "unset",
      height: "auto",
      boxShadow: state.isFocused ? "0 0 0 1px var(--ring)" : "none",
    }),
    valueContainer: (provided) => ({
      ...provided,
      padding: "0px 10px",
    }),
    input: (provided) => ({
      ...provided,
      margin: "0px",
      padding: "0px 10px",
      color: "var(--foreground)", // uses root foreground
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: "var(--popover)",
      borderRadius: "15px",
      overflow: "hidden",
    }),
    menuPortal: (base) => ({
      ...base,
      zIndex: 9999,
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? "var(--muted)" : "var(--popover)",
      color: state.isSelected ? "var(--primary)" : "var(--popover-foreground)",
      cursor: "pointer",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: "var(--foreground)",
    }),
    placeholder: (provided) => ({
      ...provided,
      color: "var(--muted-foreground)",
    }),
    multiValue: (provided) => ({
      ...provided,
      borderRadius: "8px", // or any value like "6px", "0.5rem", etc.
    }),

    multiValueRemove: (provided) => ({
      ...provided,
      color: "var(--muted-foreground)", // readable in light theme
    }),
  };

  return (
    <Select
      menuPosition="absolute"
      menuPortalTarget={typeof window !== "undefined" ? document.body : null}
      styles={customStyles}
      {...props}
    />
  );
}
