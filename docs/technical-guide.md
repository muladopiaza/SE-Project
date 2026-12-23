# Technical Guide

## Setup
Requires Node.js 22 or newer.

| Command | Use |
| --- | --- |
| `npm install` | Install packages |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |

## Code layout

| Folder | Contents |
| --- | --- |
| `src/components` | Screens and interface |
| `src/scene` | 3D robot and animation |
| `src/state` | Zustand store |
| `src/engine` | Game rules |
| `src/data` | Parts, slots and challenges |

See [architecture](../architecture/README.md) for the design.

## Add a part
Add an object to `PARTS_CATALOG` in `src/data/partsCatalog.js` with `id`, `name`, `category`, `targetSlot`, `weight`, `strength`, `cost`, `batteryCapacity`, `modelPath` and `bioNote`. The slot and its allowed categories are in `src/data/attachmentSlots.js`.

## Change challenge limits
Edit `requirements` and `baselines` in `src/data/challenges.js`.

