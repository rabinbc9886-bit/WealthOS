export default function Logo({ size = "default" }) {
  const sizes = {
    default: { width: 160, height: 120 },
    small: { width: 120, height: 90 },
    large: { width: 200, height: 150},
  };

  const { width, height } = sizes[size] || sizes.default;

  return (
    <img
      src="/wealthOSlogo.png"
      alt="WealthOS"
      width={width}
      height={height}
      style={{ 
        display: "block",
        maxWidth: "100%",
        height: "auto"
      }}
    />
  );
}
