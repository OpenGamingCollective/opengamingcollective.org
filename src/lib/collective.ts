import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import type { InlineSegment, MemberGroup, PersonLink } from "../data/types";

export const infraDir = resolve(process.env.INFRA_DIR ?? "../infra");

interface InfraPerson {
  name: string;
  github: string;
}

interface InfraOrg {
  id: string;
  name: string;
  links: { name: string; url: string }[];
  statement: string;
  members: InfraPerson[];
}

interface InfraCollective {
  orgs: InfraOrg[];
  contributors: InfraPerson[];
}

const toPerson = (p: InfraPerson): PersonLink => ({
  name: p.name,
  url: p.github ? `https://github.com/${p.github}` : undefined,
});

const toTitle = (org: InfraOrg): InlineSegment[] =>
  org.links.length
    ? org.links.flatMap((link, i) => [
        ...(i ? [{ type: "text" as const, text: " & " }] : []),
        { type: "link" as const, label: link.name, href: link.url },
      ])
    : [{ type: "text", text: org.name }];

const load = (): InfraCollective =>
  JSON.parse(
    execFileSync("nix-instantiate", ["--eval", "--strict", "--json", resolve(infraDir, "assets/website/collective.nix")], {
      encoding: "utf8",
    }),
  );

const data = load();

export const memberOrgs: MemberGroup[] = data.orgs.map((org) => ({
  title: toTitle(org),
  statement: org.statement ? [{ type: "text", text: org.statement }] : [],
  members: org.members.map(toPerson),
}));

export const contributors: PersonLink[] = data.contributors.map(toPerson);
