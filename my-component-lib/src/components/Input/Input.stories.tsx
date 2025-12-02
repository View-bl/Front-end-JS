import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Form/Input",
  component: Input,
};
export default meta;

type Story = StoryObj<typeof Input>;

// Центруюча обгортка для всіх Story
const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      gap: "20px",
    }}
  >
    {children}
  </div>
);

// Text Input
const TextWrapper = () => {
  const [value, setValue] = useState("");
  return <Input value={value} onChange={setValue} placeholder="Text input" />;
};

// Password Input
const PasswordWrapper = () => {
  const [value, setValue] = useState("");
  return (
    <Input
      type="password"
      value={value}
      onChange={setValue}
      placeholder="Password"
    />
  );
};

// Clearable Input
const ClearableWrapper = () => {
  const [value, setValue] = useState("Hello");
  return (
    <Input
      clearable
      value={value}
      onChange={setValue}
      placeholder="Clearable input"
    />
  );
};

// Number Input
const NumberWrapper = () => {
  const [value, setValue] = useState("42");
  return (
    <Input
      type="number"
      value={value}
      onChange={setValue}
      placeholder="Number input"
    />
  );
};

export const Text: Story = {
  render: () => (
    <Wrapper>
      <TextWrapper />
    </Wrapper>
  ),
};
export const Password: Story = {
  render: () => (
    <Wrapper>
      <PasswordWrapper />
    </Wrapper>
  ),
};
export const Clearable: Story = {
  render: () => (
    <Wrapper>
      <ClearableWrapper />
    </Wrapper>
  ),
};
export const Number: Story = {
  render: () => (
    <Wrapper>
      <NumberWrapper />
    </Wrapper>
  ),
};
