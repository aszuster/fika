export default function Triangle({
  width = "10",
  height = "8",
  color = "#2A2A2A",
  className = "",
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className={className}
    >
<path d="M5.20238 8.67133L0 0H10.4056L5.20238 8.67133Z" fill={color}/>
</svg>
  );
}
