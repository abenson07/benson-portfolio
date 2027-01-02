import { SiteNav } from "@/components/site-nav";

type ExperiencesHeaderProps = {
  hero: {
    lead: string;
    emphasis: string;
  };
};

export function ExperiencesHeader({ hero }: ExperiencesHeaderProps) {
  return (
    <header className="experiences-header">
      <SiteNav placement="inflow" tone="ink" />
      <div className="experiences-header__hero">
        <p className="experiences-header__lead">{hero.lead}</p>
        <h1 className="experiences-header__emphasis">{hero.emphasis}</h1>
      </div>
    </header>
  );
}
