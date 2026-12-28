export const NAVIGATION = [
  { name: "~/home", href: "/" },
  { name: "/whoami", href: "/who-am-i" },
  { name: "/labs", href: "/labs" },
  { name: "/tools", href: "/#tools" },
  { name: "/writing", href: "/#writing" },
] as const;

export const TOOLS = [
  {
    name: "Social Card Generator",
    href: "/social-cards",
    description: "Turn an article link into an Instagram story or post.",
  },
  {
    name: "Password Tools",
    href: "/password-tools",
    description: "Generate passwords and check for known breaches.",
  },
] as const;
export const QUICK_CALL = "https://cal.com/avv210/quick-call";
