// src/data/attachmentSlots.js
export const ATTACHMENT_SLOTS = {
  rightWrist: {
    id: 'rightWrist',
    label: 'Right Wrist',
    allowedCategories: ['joints'],
    position: [0.65, 1.0, 0.1], // 3D anchor coordinates on base-humanoid.glb
  },
  torsoCore: {
    id: 'torsoCore',
    label: 'Torso Frame',
    allowedCategories: ['body', 'motors'],
    position: [0, 1.3, 0],
  },
  headSensor: {
    id: 'headSensor',
    label: 'Head Sensor Mount',
    allowedCategories: ['sensors'],
    position: [0, 1.85, 0.15],
  },
  batteryBay: {
    id: 'batteryBay',
    label: 'Power Bay',
    allowedCategories: ['battery'],
    position: [0, 1.25, -0.2],
  },
};