# Robot Digital Twin

## Overview

This is a React-based 3D robot visualization and control application. It renders an interactive digital twin of a mobile dual-arm humanoid robot with 29 degrees of freedom. Users can view the robot in a 3D viewport and manipulate individual joint angles through a control panel interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

- **Framework**: React 18 with TypeScript, built using Vite
- **Routing**: React Router DOM for client-side navigation
- **State Management**: React hooks (useState, useCallback) for local state; TanStack Query available for async state
- **Styling**: Tailwind CSS with CSS variables for theming; shadcn/ui component library built on Radix UI primitives

### 3D Rendering

- **3D Engine**: React Three Fiber (@react-three/fiber) - React renderer for Three.js
- **3D Utilities**: @react-three/drei for camera controls, environment, and grid helpers
- **Robot Model**: Procedurally built using Three.js primitives (boxes, cylinders) positioned based on joint hierarchy
- **Joint System**: Joints are defined in a JSON spec file (`src/data/robot.json`) with parent-child relationships, axis definitions, and angle limits

### Component Structure

- `src/pages/` - Page-level components (Index, NotFound)
- `src/components/robot/` - Robot-specific components (RobotScene, RobotModel, JointPanel, JointControl)
- `src/components/ui/` - Reusable UI components from shadcn/ui
- `src/hooks/` - Custom React hooks including `useRobotState` for joint angle management
- `src/types/` - TypeScript type definitions for robot specification
- `src/data/` - Static data files (robot.json containing joint specifications)

### Key Design Decisions

1. **JSON-driven robot specification**: Robot structure is defined declaratively in JSON, making it easy to modify joint configurations without code changes
2. **Grouped joint controls**: Joints are organized by body part (torso, head, left/right arm/hand) in the UI panel for better usability
3. **HSL color system**: All colors use CSS custom properties with HSL values for consistent theming
4. **Path aliases**: `@/` maps to `src/` for cleaner imports

## External Dependencies

### Core Libraries
- **Vite**: Build tool and dev server (port 5000)
- **React Router**: Client-side routing
- **TanStack Query**: Server state management (available but not actively used yet)

### UI Libraries
- **Radix UI**: Headless UI primitives for accessible components
- **shadcn/ui**: Pre-styled component library
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library

### 3D Libraries
- **Three.js**: 3D graphics library (via @types/three)
- **React Three Fiber**: React renderer for Three.js
- **@react-three/drei**: Helper components for R3F (OrbitControls, Environment, Grid, PerspectiveCamera)

### Other
- **date-fns**: Date utilities
- **react-hook-form** + **zod**: Form handling and validation
- **sonner**: Toast notifications
- **next-themes**: Theme management