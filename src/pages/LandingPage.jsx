import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { Shield, ChevronRight } from 'lucide-react';

const AnimatedSphere = () => {
    const meshRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        meshRef.current.rotation.x = time * 0.2;
        meshRef.current.rotation.y = time * 0.3;
    });

    return (
        <Sphere args={[1, 100, 200]} scale={2.4} ref={meshRef}>
            <MeshDistortMaterial
                color="#06b6d4"
                attach="material"
                distort={0.5}
                speed={1.5}
                roughness={0.2}
                metalness={0.8}
            />
        </Sphere>
    );
};

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="h-screen w-full relative overflow-hidden bg-slate-900 text-white flex flex-col">
            <div className="absolute inset-0 z-0">
                <Canvas>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <AnimatedSphere />
                    <OrbitControls enableZoom={false} autoRotate />
                </Canvas>
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full pointer-events-none">
                <div className="text-center space-y-8 backdrop-blur-sm p-10 rounded-3xl bg-black/20 border border-white/10 pointer-events-auto max-w-2xl mx-auto">
                    <div className="inline-flex items-center justify-center p-4 bg-cyan-500/20 rounded-full mb-4 ring-1 ring-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                        <Shield className="w-12 h-12 text-cyan-400" />
                    </div>

                    <h1 className="text-6xl font-black uppercase tracking-tighter italic">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Community</span>
                        <br />
                        <span className="text-cyan-400">Shield</span>
                    </h1>

                    <p className="text-xl text-slate-300 font-medium leading-relaxed max-w-lg mx-auto">
                        Advanced real-time safety monitoring and incident reporting system for a secure tomorrow.
                    </p>

                    <div className="flex gap-4 justify-center pt-8">
                        <button
                            onClick={() => navigate('/feed')}
                            className="group relative px-8 py-4 bg-cyan-500 text-black font-black uppercase tracking-widest hover:bg-cyan-400 transition-all clip-path-slant"
                        >
                            <span className="flex items-center gap-2">
                                Enter Protocol <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-10 left-0 w-full text-center z-10 pointer-events-none">
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.3em]">System Status: Online // Monitoring Active</p>
            </div>
        </div>
    );
};

export default LandingPage;
