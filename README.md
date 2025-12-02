# Front-end JS

# React Component Library - Test Assessment

This repository contains a small React component library implemented for a test assessment. All components are showcased in Storybook.

---

## 📦 Components

### 1. Input

**Description:**  
A versatile Input component supporting `text`, `password`, and `number` types. It includes a clear button and a toggle for password visibility.

**Props:**

- `type` — `"text" | "password" | "number"`
- `clearable` — `boolean`
- `value` — `string`
- `placeholder` — `string`
- `onChange` — `(value: string) => void`

**States:**

| State     | Screenshot                                                             |
| --------- | ---------------------------------------------------------------------- |
| Text      | ![Text Input](./my-component-lib./screenshots/input-text.png)          |
| Password  | ![Password Input](./my-component-lib./screenshots/input-password.png)  |
| Clearable | ![Clearable Input](./my-component-lib./screenshots/input-clearable.png)|
| Number    | ![Number Input](./my-component-lib./screenshots/input-number.png)      |

---

### 2. Toast

**Description:**  
A notification component that appears in the bottom-right corner. Supports different types (`success`, `error`, `info`), auto-dismiss, and an optional manual close button.

**Props:**

- `type` — `"success" | "error" | "info"`
- `message` — `string`
- `duration` — `number` (ms)
- `onClose` — `() => void` (optional)

**States:**

| State   | Screenshot                                                              |
| ------- | ----------------------------------------------------------------------- |
| Success | ![Toast Success](./my-component-lib./screenshots/toast-success.png)    |
| Error   | ![Toast Error](./my-component-lib./screenshots/toast-error.png)        |
| Info    | ![Toast Info](./my-component-lib./screenshots/toast-info.png)          |

---

### 3. SidebarMenu

**Description:**  
A side menu component with nested submenus. Slides in from the right and closes when clicking on the backdrop. Can also be toggled with a button.

**Props:**

- `open` — `boolean`
- `onClose` — `() => void`
- `menu` — `MenuItem[]` (array of objects with `label`, `children?`, `onClick?`)

**States:**

| State        | Screenshot                                                              |
| ------------ | ----------------------------------------------------------------------- |
| Closed       | ![Sidebar Closed](./my-component-lib./screenshots/sidebar-closed.png)  |
| Open         | ![Sidebar Open](./my-component-lib./screenshots/sidebar-open.png)      |
| Nested menu  | ![Sidebar Nested](./my-component-lib./screenshots/sidebar-nested.png)  |

---

## 🚀 Storybook

To run Storybook locally:

```bash
npm install
npm run storybook
