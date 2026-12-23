# Bionic Runway: Architecture and Technical Design

Describes the Release 1 3D prototype as implemented. Release 2 items are marked **Planned**.

## 1. Overview

Bionic Runway is a client-side single-page web application. All logic runs in the browser. It has no backend server or database.

We use a **relaxed layered, component-based architecture**. Each layer normally calls the one below it. The presentation layer may also read the data layer directly.

![Architecture diagram](architecture-diagram.png)

The `.glb` models shown in the diagram are **Planned**. The prototype currently draws simple shapes.

## 2. Modules

| Layer | Module | Responsibility |
|---|---|---|
| Presentation | `App.jsx` | Selects the screen from the store |
| Presentation | `components/screens/` | Start, Build, Challenge and Result screens |
| Presentation | `components/build/`, `components/common/` | Parts library, part cards, build summary, feedback messages |
| Presentation | `scene/` | 3D robot, part shapes, camera and challenge animation |
| State | `state/useGameStore.js` | Current screen, equipped parts, totals, feedback and result |
| Domain | `engine/buildValidator.js` | Checks part fit and required parts |
| Domain | `engine/statsCalculator.js` | Adds up weight, strength, cost and battery |
| Domain | `engine/challengeEvaluator.js` | Decides pass or fail, reasons, score and stars |
| Data | `data/` | Parts catalog, attachment slots and challenges |
| Integration | `engine/learnobotsBridge.js` | **Planned:** empty file reserved for FR-24 and FR-25 |

## 3. Data design

Release 1 has no database. Static data is kept in JavaScript files and the build is held in memory, so it is lost when the page is reloaded.

```mermaid
erDiagram
    PART {
        string id
        string name
        string category
        string targetSlot
        number weight
        number strength
        number cost
        number batteryCapacity
        string modelPath
        string bioNote
    }
    SLOT {
        string id
        string label
        list allowedCategories
        list position
    }
    CHALLENGE {
        string id
        string title
        string objective
        number durationSeconds
        number targetPayloadWeight
        list requiredSlots
        object requirements
        object baselines
    }
    SLOT ||--o{ PART : accepts
    CHALLENGE }o--o{ SLOT : requires
```

One part in the catalog targets a slot that does not exist (`underCarriage`). It demonstrates rejection of an incompatible part (FR-08).

## 4. Interfaces

There are no network APIs. The main internal interfaces are:

| Function | Input | Output |
|---|---|---|
| `validatePartAttachment` | equipped parts, part | `valid`, `targetSlotId`, `isReplacement`, `reason` |
| `validateChallengeReadiness` | equipped parts, challenge | `ready`, `missing` |
| `calculateBuildStats` | equipped parts | totals and equipped count |
| `evaluateChallenge` | stats, equipped parts, challenge | `passed`, `animationKey`, `reasons`, `remainingBattery`, `score`, `stars` |

**Planned:** a result record passed to the LearnOBots host page (FR-24, FR-25). The format is still to be confirmed (OI-09).

## 5. Main flow: running a challenge

```mermaid
sequenceDiagram
    actor Student
    participant UI as ChallengeScreen
    participant Store as useGameStore
    participant Engine as Domain logic
    participant Scene as ChallengeStage
    Student->>UI: Press Start Attempt
    UI->>Store: startChallengeAttempt()
    Store->>Engine: validateChallengeReadiness()
    alt A required part is missing
        Store-->>UI: Error message
    else Ready
        Store->>Engine: evaluateChallenge()
        Store-->>UI: Running state and result
        UI->>Scene: Play animation
        Scene->>Store: completeChallengeAttempt()
        Store-->>Student: Result screen
    end
```

## 6. Technology choices

| Technology | Reason |
|---|---|
| React | Reusable components for screens |
| Vite | Fast development server and build |
| Zustand | Small shared store for the build and results |
| Three.js, React Three Fiber, Drei | 3D robot and camera controls in the browser |

## 7. Security and privacy

- No login, free-text chat or personal data (NFR-15). Accounts belong to LearnOBots.
- The game makes no calls to its own server and stores nothing in the browser.
- Scores are calculated on the client, so a technical user could alter them. If LearnOBots uses scores for grading, they should be verified on the server side.

## 8. Maintainability and reliability

- Part and challenge values sit in data files (NFR-13).
- Game rules are separate from the interface (NFR-14).
- A rejected part leaves the current build unchanged (NFR-10).
- If a 3D model fails to load, a simple shape is shown.

