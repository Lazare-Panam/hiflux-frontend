import type { SvgIconComponent } from "@mui/icons-material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";

export const LOGOS = "https://pblol2.blob.core.windows.net/hiflux/logos";
export const HEA_WELCOME_IMG = `${LOGOS}/hea-welcome-hiflux.webp`;
export const HEA_POST = "https://www.linkedin.com/posts/hydrogen-hydrogenenergy-hydrogeninfrastructure-share-7533832682963755008-iH1t/";

export type MembershipLink = { label: string; domain: string; href: string; Icon: SvgIconComponent };
export type Membership = {
  slug: string;
  name: string;
  short: string;
  logo: string;
  logoHeight: number;
  period: string;
  summary: string;
  about: string;
  /** Hero photo (already on the blob and credited on /image-credits). */
  photo: string;
  photoAlt: string;
  links: MembershipLink[];
};

// Facts match the HEA member listing, the HEA certificate and the Hydrogen
// Scotland member page; nothing else is claimed.
export const MEMBERSHIPS: Membership[] = [
  {
    slug: "hea",
    name: "Hydrogen Energy Association",
    short: "HEA",
    logo: `${LOGOS}/hea-logo.png`,
    logoHeight: 96,
    period: "Member 2026–27",
    summary: "The UK Hydrogen Energy Association brings together companies working across hydrogen production, storage, distribution and refuelling.",
    about:
      "The Hydrogen Energy Association (HEA) brings together companies working across hydrogen production, storage, distribution and refuelling in the UK. Hiflux Hydrogen Ltd is listed in the HEA member directory for 2026–27, and the HEA welcomed us as a new member on LinkedIn.",
    photo: `${LOGOS}/hea-hero-westminster.jpg`,
    photoAlt: "Palace of Westminster and Elizabeth Tower, London",
    links: [
      { label: "HEA member listing", domain: "ukhea.co.uk", href: "https://ukhea.co.uk/members/hiflux-hydrogen-ltd/", Icon: OpenInNewIcon },
      { label: "Membership certificate", domain: "PDF", href: "https://pblol2.blob.core.windows.net/hiflux/catalogs/Hiflux_HEA.pdf", Icon: DescriptionOutlinedIcon },
      { label: "Welcome announcement", domain: "linkedin.com", href: HEA_POST, Icon: CampaignOutlinedIcon },
    ],
  },
  {
    slug: "hydrogen-scotland",
    name: "Hydrogen Scotland",
    short: "Hydrogen Scotland",
    logo: `${LOGOS}/hydrogen-scotland-logo.png`,
    logoHeight: 80,
    period: "Member 2026–27",
    summary: "Hydrogen Scotland is the membership body for Scotland's hydrogen sector.",
    about:
      "Hydrogen Scotland is the membership body for Scotland's hydrogen sector. Hiflux UK is a member for 2026–27 and has its own member page on the Hydrogen Scotland website.",
    photo: "https://pblol2.blob.core.windows.net/hiflux/Homepage/hydrogen-band-aberdeen.jpg",
    photoAlt: "Hydrogen fuelling station at Kittybrewster, Aberdeen",
    links: [
      { label: "Hydrogen Scotland member page", domain: "hydrogenscotland.com", href: "https://www.hydrogenscotland.com/hiflux/", Icon: OpenInNewIcon },
      { label: "About Hydrogen Scotland", domain: "hydrogenscotland.com", href: "https://www.hydrogenscotland.com/", Icon: PublicOutlinedIcon },
    ],
  },
];

export const bySlug = (slug: string) => MEMBERSHIPS.find((m) => m.slug === slug)!;
