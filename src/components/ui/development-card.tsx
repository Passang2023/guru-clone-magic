type DevelopmentCardProps = {
  title: string;
  role: string;
  image: string;
  alt?: string;
};

export function DevelopmentCard({ title, role, image, alt }: DevelopmentCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-border/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex aspect-[4/3] items-center justify-center overflow-hidden p-2">
        <img
          src={image}
          alt={alt ?? title}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5 text-center">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-gray-600">{role}</p>
      </div>
    </div>
  );
}
