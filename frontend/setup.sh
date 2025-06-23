#!/usr/bin/env bash
# Setup script for Far County Character Manager
# Inspired by Codex setup scripts for Flutter, adapted for a Node/React project.
# This script installs Node.js when missing, installs npm packages,
# runs tests, and builds the project so the Docker container is ready to use.
set -euo pipefail

REPO_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$REPO_DIR"

# Install Node.js if not present
if ! command -v node >/dev/null 2>&1; then
  echo "Installing Node.js..."
  apt-get update
  apt-get install -y curl ca-certificates gnupg
  curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
  apt-get install -y nodejs
  apt-get clean
  rm -rf /var/lib/apt/lists/*
fi

# Install project dependencies
npm ci

# Run automated tests
npm run test

# Verify build
npm run build

echo "Setup complete"
