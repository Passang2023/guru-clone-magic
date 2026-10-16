type SectionHeaderProps = {
  tagline?: string;
  title: string;
  description?: string;
  maxWidthClassName?: string;
};

const SectionHeader = ({
  tagline,
  title,
  description,
  maxWidthClassName = "max-w-3xl",
}: SectionHeaderProps) => {
  return (
    <div className={`mx-auto mb-12 text-center md:mb-16 ${maxWidthClassName}`}>
      {tagline && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          {tagline}
        </p>
      )}
      <h2 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
    
  );
};

export default SectionHeader;