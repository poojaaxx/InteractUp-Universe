import type { AudienceId } from "./content";

// Route context is navigation, not an instruction to overwrite saved preferences.
export const audienceRoutes: Record<AudienceId, string> = {
  students: "/for/students", professionals: "/for/professionals",
  institutions: "/for/institutions", companies: "/for/companies",
  participants: "/for/communities", founders: "/for/founders",
};
