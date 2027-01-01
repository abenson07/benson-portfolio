import Link from "next/link";

import { roles, type RoleId } from "@/content/skills";

/** The bold Designer / Strategist / Builder cards. */
export function RoleCards({ exclude }: { exclude?: RoleId }) {
  return (
    <ul className="role-cards">
      {roles
        .filter((role) => role.id !== exclude)
        .map((role) => (
          <li key={role.id} className={`role-card role-card--${role.id}`}>
            <Link href={`/skills/${role.id}`} className="role-card__link">
              <h2 className="role-card__title">{role.name}</h2>
              <p className="role-card__promise">{role.promise}</p>
              <span className="role-card__cta" aria-hidden="true">
                See my experience &rarr;
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
