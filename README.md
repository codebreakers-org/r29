# Robot Digital Twin

A high-fidelity 3D visualization and control interface for a mobile dual-arm humanoid robot with 29 degrees of freedom.

## Features

- **Interactive 3D Viewport**: Real-time rendering of the robot using React Three Fiber.
- **29 DOF Control**: Precise manipulation of every joint including torso, head, dual 7-DOF arms, and 6-DOF hands.
- **JSON-Driven Kinematics**: Robot structure and limits are defined declaratively for easy configuration.
- **Responsive Control Panel**: Grouped joint controls with real-time feedback.

## Joint Naming Conventions

The project follows a consistent naming convention for joints to simplify control logic:

- **Torso**: `torso_yaw`, `torso_pitch`
- **Head**: `head_yaw`, `head_pitch`, `head_roll`
- **Arms**: 
  - `side_shoulder_pitch`, `side_shoulder_yaw`
  - `side_elbow_roll_upper`, `side_elbow_flex`, `side_elbow_roll_lower`
  - `side_wrist_pitch`, `side_wrist_yaw`
- **Hands**:
  - `side_thumb_abduction`, `side_thumb_flexion`, `side_thumb_opposition`
  - `side_fingers_pip`, `side_fingers_dip`

*(where `side` is either `left` or `right`)*

## Degrees of Freedom Breakdown

- **Base**: 2 (Differential drive wheels)
- **Torso**: 2 (Yaw, Pitch)
- **Head**: 3 (Yaw, Pitch, Roll)
- **Arms**: 14 (7 per arm: Shoulder Pitch/Yaw, Elbow Roll Upper/Flex/Roll Lower, Wrist Pitch/Yaw)
- **Hands**: 8 (4 per hand: Thumb Abduction/Flexion/Opposition, Fingers Pip/Dip)
- **Total**: 29 DOF

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **3D Engine**: Three.js, @react-three/fiber, @react-three/drei
- **UI Components**: shadcn/ui, Radix UI, Tailwind CSS
- **Icons**: Lucide React

## Development

```sh
# Install dependencies
npm install

# Start development server (port 5000)
npm run dev
```

## Deployment

This project is optimized for deployment via Lovable. Use the "Share -> Publish" workflow to make the application live.
