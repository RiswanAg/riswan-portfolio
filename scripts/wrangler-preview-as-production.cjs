#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

const { spawnSync } = require("node:child_process");
const path = require("node:path");

const args = process.argv.slice(2);
const isPreviewBuild = process.env.WORKERS_CI && process.env.WORKERS_CI_BRANCH !== "main";
const previewIndex = args.indexOf("preview");

if (isPreviewBuild && previewIndex !== -1) {
  args[previewIndex] = "deploy";
  console.log("[youknowwho] Preview build detected; promoting this version to production.");
}

const upstreamPackage = require.resolve("wrangler/package.json");
const upstreamCli = path.join(path.dirname(upstreamPackage), "bin", "wrangler.js");
const result = spawnSync(process.execPath, [upstreamCli, ...args], {
  env: process.env,
  stdio: "inherit",
});

process.exit(result.status ?? 1);
