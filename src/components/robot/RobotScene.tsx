import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Grid, PerspectiveCamera, ContactShadows } from "@react-three/drei";
import { RobotModel } from "./RobotModel";
import { JointAngles } from "@/types/robot";

interface RobotSceneProps {
  jointAngles: JointAngles;
}

export function RobotScene({ jointAngles }: RobotSceneProps) {
  return (
    <Canvas shadows className="w-full h-full" gl={{ antialias: true }}>
      <PerspectiveCamera makeDefault position={[1.2, 0.8, 1.2]} fov={45} />
      
      {/* Enhanced Lighting */}
      <ambientLight intensity={0.5} />
      <spotLight 
        position={[2, 4, 2]} 
        angle={0.4} 
        penumbra={1} 
        intensity={2} 
        castShadow 
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-2, 1, -2]} intensity={1.5} color="#0088ff" />
      <directionalLight position={[0, 5, 0]} intensity={0.5} />
      
      {/* Environment for better reflections */}
      <Environment preset="city" />
      
      {/* Grid floor refined */}
      <Grid
        args={[10, 10]}
        cellSize={0.1}
        cellThickness={0.5}
        cellColor="#252525"
        sectionSize={0.5}
        sectionThickness={1}
        sectionColor="#353535"
        fadeDistance={10}
        fadeStrength={1}
        followCamera={false}
        infiniteGrid
      />
      
      {/* Robot with contact shadows */}
      <group>
        <RobotModel jointAngles={jointAngles} />
        <ContactShadows 
          opacity={0.6} 
          scale={5} 
          blur={2.5} 
          far={1} 
          resolution={256} 
          color="#000000" 
        />
      </group>
      
      {/* Camera controls with smooth damping */}
      <OrbitControls
        enableDamping
        dampingFactor={0.06}
        minDistance={0.4}
        maxDistance={4}
        maxPolarAngle={Math.PI / 1.8}
        target={[0, 0.3, 0]}
      />
    </Canvas>
  );
}
