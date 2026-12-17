import { useTheme } from "../context/ThemeContext";
import "./RetroMacScreen.css";

export default function RetroMacScreen({
  gifUrl = "/component-frames/nyan-cat.gif",
  alt = "Classic Macintosh with Nyan Cat",
  className = "",
  style = {},
  children,
}) {
  const { theme } = useTheme();

  return (
    <div className={`retro-mac-container ${theme} ${className}`} style={style}>
      {/* Macintosh Frame Image */}
      <img
        alt="Classic Macintosh Computer"
        className="retro-mac-image"
        src="/component-frames/apple-computer-img.png"
      />

      {/* CRT Screen Display */}
      <div className="retro-mac-crt-screen">
        {children || (
          <img alt={alt} className="retro-mac-gif" src={gifUrl} />
        )}

        {/* CRT Scanline & Glass Curvature Overlays */}
        <div className="crt-scanlines" />
        <div className="crt-glow-overlay" />
      </div>
    </div>
  );
}
