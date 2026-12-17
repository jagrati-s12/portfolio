import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function MacScreen({ children, title = "portfolio.jsx — zsh", url = "portfolio.local" }) {
  const { theme } = useTheme();
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);

  return (
    <motion.div
      className={`mac-screen-window ${isMaximized ? "maximized" : ""}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        width: "100%",
        maxWidth: "960px",
        margin: "0 auto",
        borderRadius: "12px",
        overflow: "hidden",
        border: "1px solid var(--border)",
        background: "var(--card)",
        boxShadow: "0 20px 40px var(--shadow)",
      }}
    >
      {/* Window Title Bar */}
      <div
        className="mac-screen-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          background: "var(--background-secondary)",
          borderBottom: "1px solid var(--border)",
          userSelect: "none",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#FF5F56",
              border: "1px solid #E0443E",
              cursor: "pointer",
              padding: 0,
            }}
            title="Minimize"
          />
          <button
            onClick={() => setIsMaximized(!isMaximized)}
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#FFBD2E",
              border: "1px solid #DEA123",
              cursor: "pointer",
              padding: 0,
            }}
            title="Maximize"
          />
          <button
            onClick={() => setIsMaximized(false)}
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#27C93F",
              border: "1px solid #1AAB29",
              cursor: "pointer",
              padding: 0,
            }}
            title="Restore"
          />
        </div>

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--foreground-secondary)",
            background: "var(--background)",
            padding: "4px 16px",
            borderRadius: "6px",
            border: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span style={{ color: "var(--accent)" }}>🔒</span>
          {url}
        </div>

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--muted)",
          }}
        >
          {title}
        </div>
      </div>

      {/* Window Body */}
      {!isMinimized && (
        <div
          className="mac-screen-body"
          style={{
            padding: "24px",
            background: "var(--background)",
            color: "var(--foreground)",
            maxHeight: isMaximized ? "80vh" : "600px",
            overflowY: "auto",
            fontFamily: "var(--font-sans)",
          }}
        >
          {children}
        </div>
      )}
    </motion.div>
  );
}
