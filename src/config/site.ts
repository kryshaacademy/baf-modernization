export const siteConfig = {
  name: "Bangalore Apartments' Federation",
  shortName: "BAF",
  description:
    "The Federation of Apartment Owners' Associations — empowering apartment communities across Bangalore since 2014.",
  url: "https://baf.org.in",
  ogImage: "/og-image.jpg",
  email: "members@baf.org.in",
  phone: "+91 99003 95000",
  address: "Bangalore, Karnataka, India",
  founded: 2014,
  memberCount: 1269,
  socialLinks: {
    facebook: "https://www.facebook.com/BangaloreApartmentsFederation",
    twitter: "https://twitter.com/bafblr",
    youtube: "https://www.youtube.com/channel/UCHnBVybOW4MdVwW9kZI9Lmg",
    linkedin: "https://www.linkedin.com/company/bangalore-apartments-federation",
    instagram: "https://www.instagram.com/bafbangalore",
  },
  playStoreUrl: "#",
  appStoreUrl: "#",
} as const;

export type SiteConfig = typeof siteConfig;
