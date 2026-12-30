const fs = require("fs");
const os = require("os");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const logDir = path.join(os.homedir(), ".pm2", "logs");

function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) return;

  for (const line of fs.readFileSync(filePath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf("=");
    if (separator === -1) continue;

    const key = trimmed.slice(0, separator).trim();
    const value = trimmed
      .slice(separator + 1)
      .trim()
      .replace(/^['"]|['"]$/g, "");
    if (!(key in process.env)) process.env[key] = value;
  }
}

loadEnv(path.join(projectRoot, ".env"));

const appName = process.env.PM2_APP_NAME || "sbenterprises";
const port = process.env.PORT || "3017";
const nodeEnv = process.env.NODE_ENV || "production";

module.exports = {
  apps: [
    {
      name: appName,
      cwd: projectRoot,
      script: path.join(
        projectRoot,
        "node_modules",
        "serve",
        "build",
        "main.js",
      ),
      args: `out --listen ${port}`,
      interpreter: "node",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "300M",
      env: {
        NODE_ENV: nodeEnv,
        PORT: port,
      },
      error_file: path.join(logDir, `${appName}-error.log`),
      out_file: path.join(logDir, `${appName}-out.log`),
      merge_logs: true,
      time: true,
    },
  ],
};
