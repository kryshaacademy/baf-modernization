export const siteConfig = {
  name: "Bangalore Apartments' Federation",
  shortName: "BAF",
  description:
    "The Federation of Apartment Owners' Associations — empowering apartment communities across Bangalore since 1984.",
  url: "https://bfrwa.org",
  ogImage: "/og-image.jpg",
  email: "info@bfrwa.org",
  phone: "+91-80-XXXX-XXXX",
  address: "Bangalore, Karnataka, India",
  founded: 1984,
  memberCount: 1269,
  socialLinks: {
    facebook: "https://facebook.com/baborwa",
    twitter: "https://twitter.com/baborwa",
    youtube: "https://youtube.com/baborwa",
    linkedin: "https://linkedin.com/company/baborwa",
  },
  playStoreUrl: "#",
  appStoreUrl: "#",
} as const;

export type SiteConfig = typeof siteConfig;
