import type { Meta, StoryObj } from "@storybook/react";
import SidebarMenu from "./SidebarMenu";
import type { MenuItem } from "./SidebarMenu";
import { useState } from "react";

const meta: Meta<typeof SidebarMenu> = {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
};
export default meta;
type Story = StoryObj<typeof SidebarMenu>;

function SidebarWrapper({ menu }: { menu: MenuItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        background: "#f9f9f9",
      }}
    >
      <button
        style={{
          padding: "12px 24px",
          cursor: "pointer",
          fontSize: "16px",
          backgroundColor: "#4CAF50", 
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          transition: "background 0.3s",
        }}
        onClick={() => setOpen(!open)}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "#45a049")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "#4CAF50")
        }
      >
        Toggle Menu
      </button>

      <SidebarMenu open={open} onClose={() => setOpen(false)} menu={menu} />
    </div>
  );
}

// Меню приклади
const basicMenu: MenuItem[] = [
  { label: "Home" },
  {
    label: "Products",
    children: [
      { label: "Phones" },
      { label: "Laptops" },
      {
        label: "Accessories",
        children: [{ label: "Chargers" }, { label: "Headphones" }],
      },
    ],
  },
  { label: "About" },
];

export const Basic: Story = {
  render: () => <SidebarWrapper menu={basicMenu} />,
};

const actionMenu: MenuItem[] = [
  { label: "Dashboard", onClick: () => alert("Dashboard clicked!") },
  {
    label: "Settings",
    children: [
      { label: "Profile", onClick: () => alert("Profile clicked!") },
      { label: "Security", onClick: () => alert("Security clicked!") },
    ],
  },
];
export const WithActions: Story = {
  render: () => <SidebarWrapper menu={actionMenu} />,
};

const deepNestedMenu: MenuItem[] = [
  {
    label: "Level 1",
    children: [
      {
        label: "Level 2",
        children: [
          {
            label: "Level 3",
            children: [{ label: "Level 4" }, { label: "Another item" }],
          },
        ],
      },
    ],
  },
];
export const DeepNested: Story = {
  render: () => <SidebarWrapper menu={deepNestedMenu} />,
};
