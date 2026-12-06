import { execaSync } from "execa";

export default (dependency) => {
  try {
    return execaSync("npm", ["view", dependency, "version"]).stdout.trim();
  } catch {
    return undefined;
  }
};
