import { build } from "vite";
import config from "./vite.config.js";

// Import the config directly so esbuild needn't scan parent directories.
await build({ ...config, configFile: false });
