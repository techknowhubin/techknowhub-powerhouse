export function Logo({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex items-center">
        <img src="/hero-logo.png" alt="TechKnowHub Logo" className="h-9 w-9 object-contain" />
      </div>
    );
  }

  return (
    <div className="flex items-center">
      <img src="/site-logo.png" alt="TechKnowHub" className="h-9 w-auto object-contain dark:hidden" />
      <img src="/site-logo-dark.png" alt="TechKnowHub" className="h-9 w-auto object-contain hidden dark:block" />
    </div>
  );
}
