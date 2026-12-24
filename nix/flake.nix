{
  description = "opengamingcollective.org";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { nixpkgs, ... }:
    let
      forAllSystems = nixpkgs.lib.genAttrs nixpkgs.lib.systems.flakeExposed;
    in
    {
      devShells = forAllSystems (
        system:
        let
          pkgs = nixpkgs.legacyPackages.${system};
          lib = nixpkgs.lib;
          # Node major version .nvmrc
          nodeMajor = lib.versions.major (lib.removePrefix "v" (lib.trim (builtins.readFile ../.nvmrc)));
        in
        {
          default = pkgs.mkShell {
            packages = [
              pkgs."nodejs_${nodeMajor}"
              pkgs."corepack_${nodeMajor}"
              pkgs.zizmor
            ];

            COREPACK_ENABLE_DOWNLOAD_PROMPT = "0";

            PLAYWRIGHT_BROWSERS_PATH = pkgs.playwright-driver.browsers;
            PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS = "true";
          };
        }
      );

      formatter = forAllSystems (system: nixpkgs.legacyPackages.${system}.nixfmt-rfc-style);
    };
}
