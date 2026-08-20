interface ProjectTechProps {
  stack: string[];
}

export default function ProjectTech({
  stack,
}: ProjectTechProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map((technology) => (
        <span
          key={technology}
          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-white/50 transition-colors duration-300 hover:border-cyan/20 hover:text-white/75"
        >
          {technology}
        </span>
      ))}
    </div>
  );
}