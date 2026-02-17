# @vben/vsh

A collection of shell script utilities designed for the development and management of the Vue Vben Admin project.

## Features

- 🚀 Modern Node.js-based shell tools
- 📦 Supports modular development and on-demand loading
- 🔍 Dependency checking and analysis functionality
- 🔄 Circular dependency scanning
- 📝 Package publication verification

## Installation

```bash
# Install using pnpm
pnpm add -D @vben/vsh

# Alternatively, using npm
npm install -D @vben/vsh

# Alternatively, using yarn
yarn add -D @vben/vsh
```

## Usage

### Global Installation

```bash
# Install globally
pnpm add -g @vben/vsh

# Execute vsh command
vsh [command]
```

### Local Usage

```bash
# Add script to package.json
{
  "scripts": {
    "vsh": "vsh"
  }
}

# Run command
pnpm vsh [command]
```

## Available Commands

- `vsh check-deps`: Verify project dependencies.
- `vsh scan-circular`: Scan for circular dependencies.
- `vsh publish-check`: Verify package publication configuration.
