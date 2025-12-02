import { useState } from "react";
import styles from "./Input.module.css";

type InputProps = {
  type?: "text" | "password" | "number";
  clearable?: boolean;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
};

export const Input = ({
  type = "text",
  clearable = false,
  value,
  placeholder,
  onChange,
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const realType = type === "password" && showPassword ? "text" : type;

  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        type={realType}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />

      {clearable && value && (
        <button
          className={styles.clearBtn}
          onClick={() => onChange("")}
          aria-label="Clear input"
        >
          ✕
        </button>
      )}

      {type === "password" && (
        <button
          className={styles.eyeBtn}
          onClick={() => setShowPassword((s) => !s)}
          aria-label="Toggle password visibility"
        >
          {/* {showPassword ? "🙈" : "👁️"} */}
        </button>
      )}
    </div>
  );
};
