import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Text3D, Center } from '@react-three/drei';
import { Utensils, Calendar } from 'lucide-react';

const Hero3D = () => {
  return (
    <Canvas className="h-[500px]">
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} />
      
      <Center>
        <mesh>
          <torusGeometry args={[2, 0.5, 16, 100]} />
          <meshStandardMaterial color="#ff6b6b" metalness={0.8} roughness={0.2} />
        </mesh>
      </Center>
      
      <Environment preset="sunset" />
    </Canvas>
  );
};

export const HomePage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen">
      <section className="relative h-[600px] bg-gradient-to-br from-slate-900 to-slate-700 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Hero3D />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">
            {t('hero.subtitle')}
          </p>
          <div className="flex gap-4">
            <Link
              to="/menu"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 text-lg"
            >
              <Utensils size={24} />
              {t('hero.cta')}
            </Link>
            <Link
              to="/reservations"
              className="px-8 py-3 bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-colors flex items-center gap-2 text-lg"
            >
              <Calendar size={24} />
              {t('hero.reserve')}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Utensils className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Interactive 3D Menu</h3>
            <p className="text-muted-foreground">
              View our dishes in stunning 3D before you order
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="text-primary" size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy Reservations</h3>
            <p className="text-muted-foreground">
              Book your table with our simple reservation system
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="text-primary" fill="none" height="32" width="32" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
            <p className="text-muted-foreground">
              Safe and secure payment processing for your orders
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
