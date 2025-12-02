import { useState } from "react";
import styles from "./SidebarMenu.module.css";

export type MenuItem = {
  label: string;
  onClick?: () => void;
  children?: MenuItem[];
};

interface SidebarMenuProps {
  open: boolean;
  onClose: () => void;
  menu: MenuItem[];
}

export default function SidebarMenu({ open, onClose, menu }: SidebarMenuProps) {
  return (
    <>
      <div
        className={`${styles.backdrop} ${open ? styles.show : ""}`}
        onClick={onClose}
      />

      <aside className={`${styles.sidebar} ${open ? styles.open : ""}`}>
        <button className={styles.close} onClick={onClose}>
          ✕
        </button>

        <nav className={styles.menu}>
          {menu.map((item, i) => (
            <MenuItemComponent key={i} item={item} />
          ))}
        </nav>
      </aside>
    </>
  );
}

function MenuItemComponent({ item }: { item: MenuItem }) {
  const hasChildren = item.children && item.children.length > 0;
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.item}>
      <div
        className={`${styles.header} ${open ? styles.active : ""}`}
        onClick={() => {
          if (hasChildren) setOpen(!open);
          item.onClick?.();
        }}
      >
        <span>{item.label}</span>
        {hasChildren && (
          <span className={styles.toggleIcon}>{open ? "▼" : "▶"}</span>
        )}
      </div>

      {hasChildren && (
        <div className={`${styles.submenu} ${open ? styles.expanded : ""}`}>
          {item.children!.map((child, idx) => (
            <MenuItemComponent key={idx} item={child} />
          ))}
        </div>
      )}
    </div>
  );
}
