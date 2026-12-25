export interface LabDefinition {
  vulnSlug: string;
  labSlug: string;
  title: string;
  category: string;
  summary: string;
  howItWorks: string[];
  externalDemo?: {
    name: string;
    url: string;
    scope: string;
    impact: string;
  };
  mitigation: string[];
  references: { title: string; url: string }[];
}

export const GIT_DUMPER_URL = "https://github.com/arthaud/git-dumper";

export const LABS = [
  {
    vulnSlug: "clickjacking",
    labSlug: "clickjacking-poc",
    title: "Clickjacking: UI Redressing",
    category: "Browser Security / UI Redressing",
    summary:
      "Clickjacking places a framed interface beneath decoy content so a visible click can activate a different control. The hosted lab demonstrates browser framing defenses with a mock account action.",
    howItWorks: [
      "A page embeds another interface in a frame and places it over a decoy control.",
      "A visitor clicks what appears to be the decoy, while the frame receives the input.",
      "The hosted lab presents a mock account action protected by browser framing policy; it stores no account data.",
    ],
    mitigation: [
      "Send Content-Security-Policy with a restrictive frame-ancestors directive, such as 'none' or an explicit trusted-origin allowlist.",
      "Use X-Frame-Options: DENY or SAMEORIGIN as a compatibility fallback for older browsers.",
      "Set authentication cookies with an appropriate SameSite policy as defense in depth; do not rely on it as the framing control.",
    ],
    references: [
      {
        title: "PortSwigger Web Security Academy: Clickjacking",
        url: "https://portswigger.net/web-security/clickjacking",
      },
      {
        title: "OWASP: Clickjacking",
        url: "https://community.owasp.org/attacks/Clickjacking",
      },
    ],
  },
  {
    vulnSlug: "clickfix",
    labSlug: "captcha-verification",
    title: "ClickFix: Fake Human Verification (Clipboard-to-Shell)",
    category: "Social Engineering / Execution",
    summary:
      "ClickFix is a social-engineering technique that impersonates a routine verification or troubleshooting step to persuade someone to run a command themselves.",
    howItWorks: [
      "A page imitates a trusted verification prompt and claims the visitor must take an extra step.",
      "The prompt directs the visitor to paste clipboard contents into a system shell; this lab copies only a harmless command that opens a video.",
      "Attackers can abuse that trust by substituting harmful commands, so unexpected paste-and-run instructions should be treated as suspicious.",
    ],
    mitigation: [
      "Never paste commands from a webpage into Run, PowerShell, Terminal, or another shell.",
      "Use application control such as AppLocker or Windows Defender Application Control to restrict untrusted scripts.",
      "Apply appropriate PowerShell controls and endpoint attack-surface-reduction policies.",
      "Train users to report verification pages that ask them to run commands.",
    ],
    references: [
      {
        title: "Proofpoint: Clipboard Compromise — PowerShell Self-Pwn",
        url: "https://www.proofpoint.com/us/blog/threat-insight/clipboard-compromise-powershell-self-pwn",
      },
      {
        title:
          "Aviatrix: ClickFix Campaign — Fake Cloudflare (macOS & Windows)",
        url: "https://aviatrix.ai/threat-research-center/clickfix-campaign-fake-cloudflare-macos-windows-2026-33466/",
      },
    ],
  },
  {
    vulnSlug: "git-exposure",
    labSlug: "citrus-market",
    title: "Exposed .git Directory: Citrus Market",
    category: "Web Security / Information Disclosure",
    summary:
      "An exposed .git directory can reveal source code and earlier versions of a website. Find the flag hidden in the source code of the Citrus Market training repository.",
    howItWorks: [
      "A deployment copies the entire project into a public web directory, including the hidden .git folder.",
      "The web server serves Git files directly, even when directory listings are disabled.",
      "A readable HEAD file may reveal the active branch. Recovering past versions also requires the Git objects that store commits and file contents.",
    ],
    externalDemo: {
      name: "Citrus Market",
      url: "https://citrus-market-lab.avv-e98.workers.dev/",
      scope:
        "Only the linked Citrus Market lab is in scope. It serves a static training dataset with three commits and four storefront files. The live portfolio and other sites are outside the exercise.",
      impact:
        "With enough Git objects, a visitor could read server code and recover files deleted from the current release. A password or API key removed in a later commit may still work until its owner revokes it.",
    },
    mitigation: [
      "Publish only the files the site needs. Check the release package for Git metadata before deployment.",
      "Block access to .git paths at both the web server and CDN. Verify that requests return no repository content.",
      "If a leak occurred, remove the exposed files, purge cached copies, review access logs, and revoke or rotate any exposed credentials.",
    ],
    references: [
      {
        title: "Git repository layout",
        url: "https://git-scm.com/docs/gitrepository-layout",
      },
      {
        title: "git-dumper",
        url: GIT_DUMPER_URL,
      },
      {
        title: "GitHub: Removing sensitive data from a repository",
        url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository",
      },
    ],
  },
] as const satisfies readonly LabDefinition[];

export function getLab(vulnSlug: string, labSlug: string) {
  return LABS.find(
    (lab) => lab.vulnSlug === vulnSlug && lab.labSlug === labSlug,
  );
}
