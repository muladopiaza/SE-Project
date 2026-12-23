# Bionic Runway

A web-based game in which students build a robot from body-inspired parts and test it in an engineering challenge. Made for LearnOBots as a Software Engineering project.

**Team:** Rahimullah, Khansa Ghafoor, Areeba Amjad
**Supervisor:** Dr Zartasha Mustansar

## Current status (Release 1)

Release 1 has two prototypes:

| Prototype | What it shows |
| --- | --- |
| [Figma prototype](https://www.figma.com/proto/vkYh2EwyFpAJaXluolsktn/Bionic-Runway---Prototype?node-id=2-2&starting-point-node-id=2%3A2&scaling=contain&content-scaling=fixed&hide-ui=1) | The full five-step design: Choose, Build, Preview, Mission, Results, with two missions |
| 3D prototype (this code) | Robot building in 3D and one challenge: Supply Crate Lift & Carry |

## Features of the 3D prototype

- Parts in five categories: joints, motors, sensors, battery and body
- Attach, replace, remove and reset parts
- Rotate and zoom the 3D robot
- Live totals for weight, cost, battery and lift strength
- Clear messages for missing or incompatible parts
- Pass or fail with reasons, a score and stars
- No chat and no personal data

## Run the game

You need [Node.js](https://nodejs.org) 22 or newer.

```
git clone https://github.com/muladopiaza/SE-Project.git
cd SE-Project
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Documentation

| Folder | Contents |
| --- | --- |
| [proposal](proposal/) | Project proposal and revision history |
| [Requirements](Requirements/) | Software Requirements Specification |
| [figma](figma/) | Screens and prototype link |
| [architecture](architecture/) | Architecture and technical design |
| [docs](docs/) | User guide, technical guide and team contribution |
| [src](src/) | Source code |

## Technology

React, Vite, Zustand, Three.js, React Three Fiber and Drei.

## Release plan

| Release | Due |
| --- | --- |
| Release 1: prototypes | 21 December 2026 |
| Release 2: complete game | 21 February 2027 |

