export const site = {
  name: "Abhay Garodi",
  url: "https://abhay-garodi-portfolio-jwtq.vercel.app",
  role: "Software Engineer",
  company: "Ravulapati TecHub",
  location: "Hyderabad, India",
  email: "abhayhgarodi365@gmail.com",
  phone: "+91 9552281892",
  phoneHref: "tel:+919552281892",
  resume: "/resume.pdf",
  resumeFileName: "Abhay Garodi - Resume.pdf",
  photo: "/images/abhay-garodi.jpg",
};

export type SocialKey = "github" | "linkedin" | "leetcode" | "hackerrank" | "geeksforgeeks";

export const socials: {
  key: SocialKey;
  label: string;
  href: string;
  handle: string;
  note?: string;
}[] = [
  {
    key: "github",
    label: "GitHub",
    href: "https://github.com/abhaygarodi",
    handle: "github.com/abhaygarodi",
    note: "22 repositories",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/abhaygarodi",
    handle: "linkedin.com/in/abhaygarodi",
    note: "1,400+ followers",
  },
  {
    key: "leetcode",
    label: "LeetCode",
    href: "https://leetcode.com/u/abhaygarodi18/",
    handle: "leetcode.com/u/abhaygarodi18",
    note: "Problem solving & DSA",
  },
  {
    key: "hackerrank",
    label: "HackerRank",
    href: "https://www.hackerrank.com/profile/abhayhgarodi365",
    handle: "hackerrank.com/abhayhgarodi365",
    note: "SQL (Advanced) certified",
  },
  {
    key: "geeksforgeeks",
    label: "GeeksforGeeks",
    href: "https://www.geeksforgeeks.org/profile/abhayhgat3fg",
    handle: "geeksforgeeks.org/abhayhgat3fg",
    note: "Data structures practice",
  },
];

export const navLinks = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/projects", label: "Projects", icon: "folder_open" },
  { href: "/about", label: "About", icon: "person" },
  { href: "/#contact", label: "Contact", icon: "mail" },
];

export function isNavActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}
