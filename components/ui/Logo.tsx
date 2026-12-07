import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center">
      <img
        src="/logo.png"
        alt="AM Archi Vision"
        width={220}
        height={80}
        className="h-14 w-auto"
        fetchPriority="high"
      />
    </Link>
  );
}
