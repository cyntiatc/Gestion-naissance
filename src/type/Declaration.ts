import type { Profile } from "./Profile";
import type { Company } from "./Company";
import type { Child } from "./Child";

export type Declaration = {
  id?: string | number;
  picture?: string;
  comment: string;
  status: string;
  registered: string;
  company: Company;
  firstParent: Profile;
  secondParent: Profile;
  child: Child;
};
