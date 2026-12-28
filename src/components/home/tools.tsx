import DirectoryLink from "@/components/directory-link";
import { TOOLS } from "@/data/navigations";
export default function Tools() {
  return TOOLS.map(({ href, name, description, icon }) => (
    <DirectoryLink
      key={href}
      icon={icon}
      href={href}
      title={name}
      description={description}
    />
  ));
}
