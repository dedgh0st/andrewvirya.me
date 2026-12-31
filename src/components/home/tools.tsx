import DirectoryLink from "@/components/directory-link";
import { TOOLS } from "@/data/navigations";

export default function Tools() {
  return (
    <>
      {TOOLS.map(({ href, name, description, icon }) => (
        <DirectoryLink
          key={href}
          icon={icon}
          href={href}
          title={name}
          description={description}
        />
      ))}
      <div className="directory-link upcoming-tool">
        <div>
          <h3>
            Kira
            <span>under development</span>
          </h3>
          <p>
            Create pentest and bug bounty reports with annotated screenshots.
          </p>
        </div>
      </div>
    </>
  );
}
