type Props = {
  badge: string;
  title: string;
  description?: string;
  center?: boolean;
};

export default function SectionHeading({
  badge,
  title,
  description,
  center,
}: Props) {
  return (
    <div className={center ? "text-center max-w-3xl mx-auto" : ""}>
      <div className="inline-block bg-[#e8f5ee] text-[#1a6b4a] px-5 py-2 rounded-full text-sm font-semibold">
        {badge}
      </div>

      <h2 className="mt-6 font-heading text-5xl font-bold text-[#124733]">
        {title}
      </h2>

      {description && (
        <p className="mt-7 text-lg text-gray-600 leading-8">
          {description}
        </p>
      )}
    </div>
  );
}