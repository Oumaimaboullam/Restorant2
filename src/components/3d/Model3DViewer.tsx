import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { FoodModel3D } from './FoodModel3D';
import { MenuItem } from '@/types';

interface Model3DViewerProps {
  item: MenuItem;
}

const getModelType = (category: string): 'plate' | 'bowl' | 'glass' | 'pizza' => {
  switch (category) {
    case 'appetizer':
      return 'plate';
    case 'main':
      return 'plate';
    case 'dessert':
      return 'bowl';
    case 'drink':
      return 'glass';
    default:
      return 'plate';
  }
};

const getModelColor = (itemName: string): string => {
  if (itemName.toLowerCase().includes('pizza')) return '#f4a460';
  if (itemName.toLowerCase().includes('salmon')) return '#fa8072';
  if (itemName.toLowerCase().includes('beef')) return '#8b4513';
  if (itemName.toLowerCase().includes('pasta')) return '#ffd700';
  if (itemName.toLowerCase().includes('wine')) return '#722f37';
  if (itemName.toLowerCase().includes('chocolate')) return '#3d2817';
  return '#ff6b6b';
};

export const Model3DViewer: React.FC<Model3DViewerProps> = ({ item }) => {
  const modelType = item.name.toLowerCase().includes('pizza') ? 'pizza' : getModelType(item.category);
  const modelColor = getModelColor(item.name);

  return (
    <div className="w-full h-[400px] rounded-lg overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 2, 5]} />
        <OrbitControls
          enablePan={false}
          minDistance={3}
          maxDistance={8}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
        />
        
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <spotLight position={[-5, 5, 2]} intensity={0.5} angle={0.3} penumbra={1} />
        
        <FoodModel3D type={modelType} color={modelColor} />
        
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
          <planeGeometry args={[10, 10]} />
          <shadowMaterial opacity={0.3} />
        </mesh>
        
        <Environment preset="sunset" />
      </Canvas>
    </div>
  );
};
