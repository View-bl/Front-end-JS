import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "./Toast";
import type { ToastProps } from "./Toast";
const meta: Meta<typeof Toast> = {
  title: "Feedback/Toast",
  component: Toast,
};
export default meta;
type Story = StoryObj<typeof Toast>;

const ToastWrapper = (props: ToastProps) => {
  const [show, setShow] = useState(true);
  return show ? <Toast {...props} onClose={() => setShow(false)} /> : null;
};

export const Success: Story = {
  render: () => (
    <ToastWrapper
      message="Operation successful!"
      type="success"
      duration={3000}
    />
  ),
};

export const Error: Story = {
  render: () => (
    <ToastWrapper
      message="Something went wrong!"
      type="error"
      duration={4000}
      showClose
    />
  ),
};

export const Info: Story = {
  render: () => (
    <ToastWrapper
      message="This is an info message."
      type="info"
      duration={5000}
    />
  ),
};
