import type { Profile } from "./Profile";
import type { Company } from "./Company";

export type Request = {
  id: string | number;
  picture: string;
  comment: string;
  status: string;
  registered: string;
  company: Company;
  firstParent: Profile;
  secondParent: Profile;
  child: Profile;
};
