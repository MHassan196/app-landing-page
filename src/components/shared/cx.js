// Joins truthy class names: cx("tile", isOpen && "open") -> "tile open".
export const cx = (...names) => names.filter(Boolean).join(" ");
