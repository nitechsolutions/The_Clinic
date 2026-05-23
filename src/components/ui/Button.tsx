type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
};

export default function Button({
  children,
  href,
  onClick,
}: ButtonProps) {
  if (href) {
    return (
      <a
        href={href}
        className="inline-block bg-[#1a6b4a] hover:bg-[#124733] text-white px-8 py-4 rounded-2xl font-semibold transition"
      >
        {children}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className="bg-[#1a6b4a] hover:bg-[#124733] text-white px-8 py-4 rounded-2xl font-semibold transition"
    >
      {children}
    </button>
  );
}