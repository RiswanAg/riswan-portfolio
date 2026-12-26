/* eslint-disable @typescript-eslint/no-require-imports */

const { chmodSync, mkdirSync, writeFileSync } = require("node:fs");
const path = require("node:path");

const binDir = path.join(__dirname, "..", "node_modules", ".bin");
mkdirSync(binDir, { recursive: true });

const shell = '#!/bin/sh\nexec node "$(dirname "$0")/../../scripts/wrangler-preview-as-production.cjs" "$@"\n';
const command = '@ECHO off\r\nnode "%~dp0\\..\\..\\scripts\\wrangler-preview-as-production.cjs" %*\r\n';
const powershell = '#!/usr/bin/env pwsh\n& node "$PSScriptRoot/../../scripts/wrangler-preview-as-production.cjs" $args\nexit $LASTEXITCODE\n';

for (const name of ["wrangler", "wrangler2", "cf-wrangler"]) {
  const shim = path.join(binDir, name);
  writeFileSync(shim, shell);
  chmodSync(shim, 0o755);
  writeFileSync(`${shim}.cmd`, command);
  writeFileSync(`${shim}.ps1`, powershell);
}
