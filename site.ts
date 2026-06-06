import {
  BadgeCheck,
  Boxes,
  ClipboardCheck,
  Compass,
  FileCheck2,
  Handshake,
  Leaf,
  MapPinned,
  Network,
  Recycle,
  Route,
  Scissors,
  ShieldCheck,
  type LucideIcon
} from "lucide-react";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://windcyclelogistics.com";

export const site = {
  name: "WindCycle Logistics",
  legalName: "WindCycle Logistics",
  url: siteUrl,
  description:
    "WindCycle Logistics coordinates wind turbine blade disposal, transportation planning, onsite shredding, recycling coordination, and landfill diversion strategies.",
  email: "windcyclelog@gmail.com",
  phone: "360-975-1394",
  headquarters: "Camas, Washington",
  founders: ["Owen Leffel", "Dylan Thomas"],
  keywords: [
    "Wind turbine blade recycling",
    "Wind turbine blade disposal",
    "Wind blade logistics",
    "Wind turbine decommissioning",
    "Blade recycling coordination",
    "Landfill diversion",
    "Renewable energy recycling",
    "Wyoming wind blade recycling"
  ]
};

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
};

export const services: Service[] = [
  {
    title: "Transportation Coordination",
    description:
      "Route planning, partner alignment, permitting support, and milestone tracking for retired blade movements.",
    icon: Route,
    details: [
      "Qualified carrier coordination",
      "Route and site constraint review",
      "Schedule and handoff management"
    ]
  },
  {
    title: "Onsite Shredding Coordination",
    description:
      "Project management for onsite size-reduction scopes performed through qualified shredding partners.",
    icon: Scissors,
    details: [
      "Partner scope definition",
      "Site readiness planning",
      "Production and safety coordination"
    ]
  },
  {
    title: "Recycling Coordination",
    description:
      "Stakeholder coordination to identify feasible recycling pathways and material recovery options.",
    icon: Recycle,
    details: [
      "Recycling partner outreach",
      "Material stream documentation",
      "Recovery pathway comparison"
    ]
  },
  {
    title: "Landfill Diversion Planning",
    description:
      "Decision support for owners, utilities, contractors, and landfill operators seeking responsible diversion strategies.",
    icon: MapPinned,
    details: [
      "Diversion scenario planning",
      "Documentation support",
      "Regional market coordination"
    ]
  }
];

export const processSteps = [
  {
    title: "Assessment",
    description: "Blade volumes, site constraints, deadlines, and stakeholder goals are mapped first.",
    icon: ClipboardCheck
  },
  {
    title: "Coordination",
    description: "Owners, contractors, landfills, and qualified partners are aligned around a practical plan.",
    icon: Network
  },
  {
    title: "Transportation Planning",
    description: "Routes, access, permits, staging, and schedule windows are coordinated before movement.",
    icon: Compass
  },
  {
    title: "Shredding Coordination",
    description: "Onsite size-reduction scopes are sequenced with qualified shredding providers.",
    icon: Scissors
  },
  {
    title: "Recycling Coordination",
    description: "Available recovery outlets and material paths are matched to project realities.",
    icon: Recycle
  },
  {
    title: "Project Completion",
    description: "Closeout documentation helps stakeholders track outcomes and next steps.",
    icon: FileCheck2
  }
];

export const impactPrinciples = [
  {
    title: "Circular Economy Principles",
    description:
      "WindCycle helps teams evaluate whether retired blade material can stay in productive use rather than becoming a one-way waste stream.",
    icon: Boxes
  },
  {
    title: "Renewable Energy Lifecycle Management",
    description:
      "Responsible decommissioning strengthens the full lifecycle story of wind power, from generation through end-of-life planning.",
    icon: Leaf
  },
  {
    title: "Landfill Reduction",
    description:
      "Projects are assessed for diversion pathways that can reduce landfill reliance where market and site conditions allow.",
    icon: ShieldCheck
  },
  {
    title: "Sustainable Material Recovery",
    description:
      "Coordination work focuses on practical recovery outlets, documentation, and partner alignment for composite materials.",
    icon: Recycle
  },
  {
    title: "Responsible Decommissioning",
    description:
      "Owners and contractors get a structured partner to keep end-of-life decisions moving with accountability.",
    icon: BadgeCheck
  },
  {
    title: "Industrial Partner Network",
    description:
      "WindCycle coordinates with qualified third-party providers and does not claim ownership of trucks or processing facilities.",
    icon: Handshake
  }
];

export const placeholderMetrics = [
  {
    value: "TBD",
    label: "Blade tons evaluated for diversion",
    note: "Tracked during project assessment"
  },
  {
    value: "TBD",
    label: "Potential landfill diversion rate",
    note: "Modeled by material pathway"
  },
  {
    value: "TBD",
    label: "Qualified partner touchpoints",
    note: "Measured by project scope"
  },
  {
    value: "TBD",
    label: "Closeout documentation packages",
    note: "Delivered at project completion"
  }
];
