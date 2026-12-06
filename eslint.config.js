import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([globalIgnores(["coverage/*", "node_modules/*", "my-tests/*"])]);
