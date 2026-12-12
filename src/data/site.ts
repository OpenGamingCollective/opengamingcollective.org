import type { DownloadLink, InlineSegment, Project } from "./types";

// Fixed history, not current membership: stays even if an org leaves.
export const founders: InlineSegment[][] = [
  [
    { type: "link", label: "Universal Blue", href: "https://universal-blue.org/" },
    { type: "text", text: " & " },
    { type: "link", label: "Bazzite", href: "https://bazzite.gg/" },
  ],
  [{ type: "link", label: "ASUS Linux", href: "https://asus-linux.org/" }],
  [{ type: "link", label: "ShadowBlip", href: "https://github.com/ShadowBlip/" }],
  [{ type: "link", label: "PikaOS", href: "https://pika-os.com/" }],
  [{ type: "link", label: "Fyra Labs", href: "https://fyralabs.com/" }],
  [{ type: "link", label: "Nobara", href: "https://nobaraproject.org/" }],
];

export const downloads: DownloadLink[] = [
  {
    title: "Bazzite",
    statement:
      "A custom image built upon Fedora for gaming on PCs and handhelds.",
    url: "https://bazzite.gg/#image-builder",
    buttonText: "Download Bazzite",
  },
  {
    title: "Nobara Project",
    statement:
      "A modified version of Fedora Linux with user-friendly fixes added to it.",
    url: "https://nobaraproject.org/download.html",
    buttonText: "Download Nobara",
  },
  {
    title: "PikaOS",
    statement:
      "A Debian-based gaming OS focused on ease of use and performance.",
    url: "https://pika-os.com/#editions",
    buttonText: "Download PikaOS",
  },
  {
    title: "ChimeraOS",
    statement:
      "An operating system that provides an out-of-the-box couch gaming experience.",
    url: "https://chimeraos.org/download/",
    buttonText: "Download ChimeraOS",
  },
  {
    title: "winesapOS",
    statement:
      "A portable Linux OS for gaming that can be installed on a flash drive.",
    url: "https://github.com/winesapOS/winesapOS/releases",
    buttonText: "Download winesapOS",
  },
];

// Highlighted on the homepage; everything else is behind "All repositories".
// Only projects the team has confirmed: kernel, asusctl, cardwire, plus the
// gamescope fork (forks go under "upstream-first").
// Descriptions are official wording, quoted as-is — don't paraphrase:
//   OGC Kernel  – this site's original copy
//   gamescope   – the repo's GitHub description (inherited from Valve)
//   asusctl     – the repo's GitHub description
//   cardwire    – the first line of its README
export const projects: Project[] = [
  {
    name: "OGC Kernel",
    description: "A shared gaming-focused kernel.",
    url: "https://github.com/OpenGamingCollective/linux",
    group: "upstream-first",
  },
  {
    name: "gamescope",
    description: "SteamOS session compositing window manager.",
    url: "https://github.com/OpenGamingCollective/gamescope",
    group: "upstream-first",
  },
  {
    name: "asusctl",
    description: "Daemon and tools to control your ASUS ROG laptop.",
    url: "https://github.com/OpenGamingCollective/asusctl",
    by: "ASUS Linux",
    group: "hosted",
  },
  {
    name: "cardwire",
    description:
      "A GPU manager for Linux for laptops and multi-GPU desktops, using eBPF LSM hooks.",
    url: "https://github.com/OpenGamingCollective/cardwire",
    by: "@luytan",
    group: "hosted",
  },
];
