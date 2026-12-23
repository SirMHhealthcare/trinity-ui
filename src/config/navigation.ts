export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export const mainNavigation: NavItem[] = [
  { label: "Treatments", href: "#treatments" },
  { label: "How it works", href: "#how" },
  { label: "Dr. Khan", href: "#doctor" },
  { label: "Reviews", href: "#reviews" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Treatments", href: "#treatments" },
  { label: "How it works", href: "#how" },
  { label: "Dr. Khan", href: "#doctor" },
  { label: "Reviews", href: "#reviews" },
  { label: "Book a consultation", href: "#booking" },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];
