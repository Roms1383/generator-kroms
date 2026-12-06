import { execaSync } from "execa";
export default function (dependency) {
  return JSON.parse(
    execaSync("npm", ["view", `${dependency}`, "versions", "--json"]).stdout,
  );
}
