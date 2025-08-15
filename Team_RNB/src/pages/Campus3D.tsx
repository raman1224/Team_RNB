import * as React from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, useGLTF, Text, Float, Stars, Sky } from '@react-three/drei';
import { useRef, useState, Suspense } from 'react';
import { Group, Mesh } from 'three';

// 3D Campus Model Component
const CampusModel: React.FC<{ 
  setIsHovered: (value: boolean) => void,
  setBuildingInfo: (info: string) => void
}> = ({ setIsHovered, setBuildingInfo }) => {
  const groupRef = useRef<Group>(null);
  
  // Create placeholder buildings (in a real app, you'd use actual GLTF models)
  const buildings = [
    { 
      id: 1,
      name: 'Main Academic Building',
      position: [0, 0.5, 0],
      size: [3, 2, 3],
      color: '#4f6ee8',
      material: 'concrete'
    },
    { 
      id: 2,
      name: 'University Library',
      position: [-3, 0.3, 2],
      size: [2, 1.5, 2],
      color: '#8ac4ff',
      material: 'glass'
    },
    { 
      id: 3,
      name: 'Student Center',
      position: [2.5, 0.4, -1.5],
      size: [2.5, 1.8, 2],
      color: '#e86a4f',
      material: 'brick'
    },
    { 
      id: 4,
      name: 'Science Complex',
      position: [-1.8, 0.6, -2],
      size: [3.5, 2.2, 2.5],
      color: '#3aa674',
      material: 'steel'
    }
  ];

  // Rotate entire campus slowly
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {buildings.map((bldg) => (
        <mesh
          key={bldg.id}
          position={bldg.position as [number, number, number]}
          onPointerOver={() => {
            setIsHovered(true);
            setBuildingInfo(bldg.name);
          }}
          onPointerOut={() => setIsHovered(false)}
        >
          <boxGeometry args={bldg.size as [number, number, number]} />
          {bldg.material === 'glass' ? (
            <meshPhysicalMaterial 
              color={bldg.color}
              transmission={0.9}
              thickness={0.2}
              roughness={0.1}
            />
          ) : (
            <meshStandardMaterial 
              color={bldg.color} 
              metalness={bldg.material === 'steel' ? 0.9 : 0.5}
              roughness={0.2}
            />
          )}
        </mesh>
      ))}
      
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#3d8a78" />
      </mesh>
      
      {/* Floating text */}
      <Float speed={2} rotationIntensity={0.2}>
        <Text
          position={[0, 5, 0]}
          color="#ffffff"
          fontSize={0.5}
          maxWidth={5}
          textAlign="center"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          Virtual Campus
        </Text>
      </Float>
      
      {/* Decorative trees */}
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const radius = 6 + Math.random() * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <mesh key={i} position={[x, 0, z]}>
            <coneGeometry args={[0.3, 1.5, 5]} />
            <meshStandardMaterial color="#2e8b57" />
          </mesh>
        );
      })}
    </group>
  );
};

// Main Campus3D Component
const Campus3D: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isExploring, setIsExploring] = useState(false);
  const [buildingInfo, setBuildingInfo] = useState('');
  const [cameraPosition, setCameraPosition] = useState<'overview' | 'close'>('overview');
  const [activeTour, setActiveTour] = useState(false);
  
  const handleExploreClick = () => {
    setIsExploring(true);
    setCameraPosition('close');
    setActiveTour(true);
    
    // Reset after 5 seconds
    setTimeout(() => {
      setIsExploring(false);
    }, 5000);
  };

  const handleViewChange = () => {
    setCameraPosition(prev => prev === 'overview' ? 'close' : 'overview');
    setActiveTour(false);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-pink-600 animate-gradient">
          Immersive 3D Campus Experience
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Explore our campus in stunning 3D. Hover over buildings to learn more, rotate, and zoom in to discover facilities in real-time.
        </p>
      </div>

      <div className="relative bg-gradient-to-br from-blue-50/80 to-indigo-100/80 dark:from-gray-800/90 dark:to-gray-900/90 rounded-2xl shadow-xl overflow-hidden border-2 border-white/20 dark:border-gray-700/50 transition-all duration-500 hover:shadow-2xl backdrop-blur-sm">
        <div className="h-[500px] w-full relative">
          <Canvas shadows camera={{ position: cameraPosition === 'overview' ? [15, 8, 15] : [5, 3, 5], fov: 50 }}>
            <color attach="background" args={['#e0f2fe']} />
            <ambientLight intensity={0.8} />
            <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
            <spotLight position={[0, 15, 0]} angle={0.3} penumbra={1} intensity={2} castShadow />
            
            <Suspense fallback={null}>
              <CampusModel 
                setIsHovered={setIsHovered} 
                setBuildingInfo={setBuildingInfo} 
              />
              <Environment preset="park" />
              <ContactShadows opacity={0.4} scale={20} blur={2} far={20} />
              <Sky sunPosition={[100, 10, 100]} />
            </Suspense>
            
            <OrbitControls 
              enableZoom={true}
              enablePan={true}
              autoRotate={cameraPosition === 'overview' && !activeTour}
              autoRotateSpeed={0.8}
            />
          </Canvas>
          
          {/* Info overlay */}
          {buildingInfo && (
            <div className={`absolute top-4 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-4 py-2 rounded-full transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
              <span className="font-bold">{buildingInfo}</span>
            </div>
          )}
          
          {/* Controls overlay */}
          <div className="absolute bottom-4 left-4 bg-black/40 text-white px-3 py-1.5 rounded-full text-sm backdrop-blur-sm flex items-center gap-2">
            <span className="hidden sm:inline">← Drag to rotate | Scroll to zoom →</span>
            <span className="inline sm:hidden">← Drag | Scroll →</span>
          </div>
          
          {/* Camera position indicator */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button 
              onClick={handleViewChange}
              className="bg-white/80 dark:bg-gray-800/80 text-blue-600 dark:text-blue-400 p-2 rounded-full shadow-lg hover:bg-white dark:hover:bg-gray-700 transition-all hover:scale-110"
              title={cameraPosition === 'overview' ? 'Close View' : 'Overview'}
            >
              {cameraPosition === 'overview' ? '🔍' : '🌐'}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
        <button 
          onClick={handleExploreClick}
          className={`px-8 py-4 rounded-full font-bold text-white transition-all duration-500 transform hover:scale-105 hover:shadow-2xl relative overflow-hidden group ${
            isExploring 
              ? 'bg-gradient-to-r from-green-400 to-emerald-500 shadow-xl'
              : 'bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg'
          }`}
        >
          <span className={`relative z-10 ${isExploring ? 'animate-pulse' : ''}`}>
            {isExploring ? 'Exploring Campus...' : 'Start Virtual Tour'}
          </span>
          <span className="absolute inset-0 bg-white/20 group-hover:opacity-0 opacity-10 transition-opacity"></span>
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
        </button>
        
        <button className="px-8 py-4 rounded-full font-bold bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border-2 border-blue-300 dark:border-gray-700 shadow-md hover:shadow-lg transition-all duration-300 hover:bg-blue-50 dark:hover:bg-gray-750 group relative overflow-hidden">
          <span className="relative z-10">View Campus Map</span>
          <span className="absolute inset-0 bg-blue-500/10 group-hover:opacity-100 opacity-0 transition-opacity"></span>
        </button>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { 
            title: 'Academic Buildings', 
            icon: '🏛️', 
            description: 'Explore our state-of-the-art academic facilities with virtual tours of classrooms and labs.' 
          },
          { 
            title: 'Student Facilities', 
            icon: '🏢', 
            description: 'Discover student centers, libraries, and recreational spaces in immersive 360° views.' 
          },
          { 
            title: 'Sports Complex', 
            icon: '⚽', 
            description: 'Tour our athletic facilities including stadiums, gyms, and Olympic-size swimming pools.' 
          }
        ].map((feature, index) => (
          <div 
            key={index}
            className="p-6 bg-gradient-to-br from-white/80 to-blue-50/80 dark:from-gray-800/80 dark:to-gray-900/80 rounded-2xl shadow-lg border border-white/50 dark:border-gray-700/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl backdrop-blur-sm group"
          >
            <div className="w-14 h-14 mb-4 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-200 dark:from-blue-900/50 dark:to-indigo-900/50 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <span className="text-2xl">{feature.icon}</span>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">{feature.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <div className="inline-flex flex-wrap justify-center gap-2">
          {['🏠 Campus Tour', '📚 Library', '🏟️ Stadium', '🍔 Cafeteria', '🎭 Theater', '🔬 Labs', '🏢 Dormitories'].map((tag, i) => (
            <span 
              key={i}
              className="px-4 py-2 bg-blue-100/70 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full font-medium hover:bg-blue-200/70 dark:hover:bg-blue-800/50 transition-colors cursor-pointer"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-gray-600 dark:text-gray-400">
          Experience our campus in a whole new dimension. All buildings are interactive - hover to discover!
        </p>
      </div>
    </div>
  );
};

export default Campus3D;