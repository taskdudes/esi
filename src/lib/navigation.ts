const primaryRoutes: Record<string, string> = {
  "#home": "/",
  "#services": "/services",
  "#packages": "/packages",
  "#why-us": "/why-us",
  "#coverage": "/contact",
};

const serviceSectionIds: Record<string, string> = {
  "AC Services": "ac-services",
  Refrigerator: "refrigerator",
  "Washing Machine": "washing-machine",
  Geyser: "geyser",
  "AC Installation, Repair & Maintenance": "ac-services",
  "Advanced Copper Piping Solutions": "copper-piping",
  "Refrigerator Repair & Maintenance": "refrigerator",
  "Washing Machine Repair & Servicing": "washing-machine",
  "Geyser Installation & Repair": "geyser",
  "LPG Gas Pipeline Installation": "lpg-gas-pipeline",
};

export function navigationRoute(href: string) {
  return primaryRoutes[href] ?? href;
}

export function serviceSectionId(title: string) {
  return serviceSectionIds[title] ?? "services";
}

export function serviceSectionHref(title: string) {
  return `/services#${serviceSectionId(title)}`;
}
