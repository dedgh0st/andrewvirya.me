import {
  BookOpenTextIcon,
  FileTextIcon,
  FlaskConicalIcon,
  HouseIcon,
  ImagePlusIcon,
  KeyRoundIcon,
  SquareTerminalIcon,
  WrenchIcon,
} from "lucide-react";

export const NAVIGATION = [
  { name: "~/home", href: "/", icon: HouseIcon },
  { name: "/whoami", href: "/who-am-i", icon: SquareTerminalIcon },
  { name: "/labs", href: "/labs", icon: FlaskConicalIcon },
  { name: "/writeups", href: "/writeups", icon: FileTextIcon },
  { name: "/tools", href: "/#tools", icon: WrenchIcon },
  { name: "/writing", href: "/#writing", icon: BookOpenTextIcon },
] as const;

export const TOOLS = [
  {
    name: "Social Card Generator",
    icon: ImagePlusIcon,
    href: "/social-cards",
    description: "Turn an article link into an Instagram story or post.",
  },
  {
    name: "Password Tools",
    icon: KeyRoundIcon,
    href: "/password-tools",
    description: "Generate passwords and check for known breaches.",
  },
] as const;
export const QUICK_CALL = "https://cal.com/avv210/quick-call";
