export const PART_CATEGORIES = [
  { id: 'joints', label: 'Joints' },
  { id: 'motors', label: 'Motors' },
  { id: 'sensors', label: 'Sensors' },
  { id: 'battery', label: 'Battery' },
  { id: 'body', label: 'Body' },
];

export const PARTS_CATALOG = [
  // --- JOINTS (FR-03, AC-03, AC-05) ---
  {
    id: 'gripper-standard',
    name: 'Standard Gripper',
    category: 'joints',
    targetSlot: 'rightWrist',
    weight: 1.5,          // kg
    strength: 12,         // kg max lift capacity
    cost: 100,            // credits
    batteryCapacity: 0,   // Wh
    modelPath: '/models/parts/joints/gripper-standard.glb',
    bioNote: 'Mimics human finger tendons for basic grasping.', // FR-05
  },
  {
    id: 'gripper-heavy',
    name: 'Heavy-Duty Gripper',
    category: 'joints',
    targetSlot: 'rightWrist',
    weight: 3.2,
    strength: 35,
    cost: 250,
    batteryCapacity: 0,
    modelPath: '/models/parts/joints/gripper-heavy.glb',
    bioNote: 'Inspired by lobster claws with high mechanical advantage.',
  },

  // --- MOTORS (FR-03) ---
  {
    id: 'motor-servo-basic',
    name: 'Basic Servo Actuator',
    category: 'motors',
    targetSlot: 'torsoCore',
    weight: 2.0,
    strength: 10,
    cost: 120,
    batteryCapacity: 0,
    modelPath: '/models/parts/motors/motor-servo-basic.glb',
    bioNote: 'Acts like skeletal muscle fibers contracting on nerve signals.',
  },
  {
    id: 'motor-hydraulic-pro',
    name: 'High-Torque Actuator',
    category: 'motors',
    targetSlot: 'torsoCore',
    weight: 4.5,
    strength: 28,
    cost: 300,
    batteryCapacity: 0,
    modelPath: '/models/parts/motors/motor-hydraulic-pro.glb',
    bioNote: 'Models dense fast-twitch muscle bundles for heavy lifting.',
  },

  // --- SENSORS (FR-03) ---
  {
    id: 'sensor-optical',
    name: 'Stereo Vision Sensor',
    category: 'sensors',
    targetSlot: 'headSensor',
    weight: 0.6,
    strength: 0,
    cost: 140,
    batteryCapacity: 0,
    modelPath: '/models/parts/sensors/sensor-optical.glb',
    bioNote: 'Imitates binocular human eyes to judge object distance.',
  },

  // --- BATTERY (FR-03, AC-08, AC-10) ---
  {
    id: 'battery-lithium-small',
    name: 'Compact Li-Ion Pack',
    category: 'battery',
    targetSlot: 'batteryBay',
    weight: 1.8,
    strength: 0,
    cost: 110,
    batteryCapacity: 100,
    modelPath: '/models/parts/battery/battery-lithium-small.glb',
    bioNote: 'Stores chemical energy like ATP molecules in living cells.',
  },
  {
    id: 'battery-high-cap',
    name: 'High-Density Power Cell',
    category: 'battery',
    targetSlot: 'batteryBay',
    weight: 3.4,
    strength: 0,
    cost: 240,
    batteryCapacity: 250,
    modelPath: '/models/parts/battery/battery-high-cap.glb',
    bioNote: 'High-reserve energy pack modeled after metabolic glycogen stores.',
  },

  // --- BODY (FR-03, AC-04 incompatible test case) ---
  {
    id: 'body-light-chassis',
    name: 'Carbon Frame Plate',
    category: 'body',
    targetSlot: 'torsoCore',
    weight: 2.5,
    strength: 8,
    cost: 150,
    batteryCapacity: 0,
    modelPath: '/models/parts/body/body-light-chassis.glb',
    bioNote: 'Protects internal components like a human ribcage.',
  },
  {
    id: 'body-crawler-base',
    name: 'Quad-Track Base',
    category: 'body',
    targetSlot: 'underCarriage', // Intentionally absent from ATTACHMENT_SLOTS to test AC-04
    weight: 8.0,
    strength: 20,
    cost: 400,
    batteryCapacity: 0,
    modelPath: '/models/parts/body/body-crawler-base.glb',
    bioNote: 'Requires a non-humanoid lower mount not present on this chassis.',
  },
];

// Helper lookup map for O(1) access by ID
export const PARTS_BY_ID = Object.fromEntries(
  PARTS_CATALOG.map((part) => [part.id, part])
);