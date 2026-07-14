interface SendProps {
  size?: number;
  color?: string;
  className?: string;
}

export default function Send({
  size = 24,
  color = "#e3e3e3",
  className,
}: SendProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height={size}
      width={size}
      viewBox="0 -960 960 960"
      fill={color}
      className={className}
    >
      <path d="M120-160v-640l760 320-760 320Zm80-120 474-200-474-200v140l240 60-240 60v140Zm0 0v-400 400Z" />
    </svg>
  );
}