import type { Profile } from "./Profile";
import type { Company } from "./Company";

export type Declaration = {
  id: string | number;
  picture: string;
  comment: string;
  statut: string;
  registered: string;
  company: Company;
  firstParent: Profile;
  secondParent: Profile;
  child: Profile;
};
