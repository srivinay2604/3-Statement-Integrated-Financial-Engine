import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import type { YearFinancialData } from '../../engine/gsFinancialData';

interface FinancialNexus3DProps {
  data: YearFinancialData[];
  selectedYear: number;
}

export const FinancialNexus3D: React.FC<FinancialNexus3DProps> = ({ data, selectedYear }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Get current year metrics
  const activeData = data.find(d => d.year === selectedYear) || data[data.length - 1];
  const activeDataRef = useRef(activeData);
  const dataRef = useRef(data);

  // Keep refs synced on every render
  activeDataRef.current = activeData;
  dataRef.current = data;

  useEffect(() => {
    if (!canvasRef.current) return;

    // 1. Scene Setup
    const width = canvasRef.current.clientWidth;
    const height = canvasRef.current.clientHeight || 450;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#080c14');

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 8, 14);
    camera.lookAt(0, 0, 0);

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;

    // 4. Lights
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.25);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight('#ffffff', 0.85);
    dirLight.position.set(5, 15, 5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const goldLight = new THREE.PointLight('#d4af37', 1.8, 35);
    goldLight.position.set(0, 5, 0);
    scene.add(goldLight);

    // 5. Materials
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.85,
      roughness: 0.18,
      name: 'gold'
    });

    const slateMaterial = new THREE.MeshStandardMaterial({
      color: 0x475569,
      metalness: 0.55,
      roughness: 0.35,
      name: 'slate'
    });

    const emeraldMaterial = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      metalness: 0.75,
      roughness: 0.25,
      name: 'emerald'
    });

    // 6. Base / Grid helper
    const gridHelper = new THREE.GridHelper(16, 16, '#d4af37', '#1e293b');
    gridHelper.position.y = -0.5;
    scene.add(gridHelper);

    // 7. Dynamic Revenue Segment Towers
    const towerGroup = new THREE.Group();
    scene.add(towerGroup);

    // Create 3 towers (Global Banking, Asset/Wealth, Platform Solutions)
    const towerGeometries = [
      new THREE.BoxGeometry(1.3, 1, 1.3),
      new THREE.BoxGeometry(1.3, 1, 1.3),
      new THREE.BoxGeometry(1.3, 1, 1.3)
    ];

    const towers: THREE.Mesh[] = [];
    const positionsX = [-3.5, 0, 3.5];

    positionsX.forEach((x, i) => {
      const mesh = new THREE.Mesh(towerGeometries[i], i === 0 ? goldMaterial : i === 1 ? slateMaterial : emeraldMaterial);
      mesh.position.set(x, 0, 0);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      towerGroup.add(mesh);
      towers.push(mesh);
    });

    // 8. 3D Balance Sheet Balance Scale
    const scaleGroup = new THREE.Group();
    scaleGroup.position.set(0, 0, -4);
    scene.add(scaleGroup);

    // Center pivot post
    const postGeo = new THREE.CylinderGeometry(0.15, 0.15, 3.5, 16);
    const post = new THREE.Mesh(postGeo, goldMaterial);
    post.position.y = 1.25;
    scaleGroup.add(post);

    // Cross beam
    const beamGeo = new THREE.BoxGeometry(4.5, 0.15, 0.15);
    const beam = new THREE.Mesh(beamGeo, goldMaterial);
    beam.position.y = 3;
    scaleGroup.add(beam);

    // Left pan (Assets)
    const panLeftGroup = new THREE.Group();
    panLeftGroup.position.set(-2.25, 1.5, 0);
    scaleGroup.add(panLeftGroup);

    const panGeo = new THREE.CylinderGeometry(1.0, 1.0, 0.08, 32);
    const panLeft = new THREE.Mesh(panGeo, slateMaterial);
    panLeftGroup.add(panLeft);

    const hangerGeo = new THREE.TorusGeometry(0.8, 0.04, 8, 24, Math.PI);
    const hangerLeft = new THREE.Mesh(hangerGeo, goldMaterial);
    hangerLeft.rotation.x = Math.PI / 2;
    hangerLeft.position.y = 0.8;
    panLeftGroup.add(hangerLeft);

    // Right pan (Liabilities + Equity)
    const panRightGroup = new THREE.Group();
    panRightGroup.position.set(2.25, 1.5, 0);
    scaleGroup.add(panRightGroup);

    const panRight = new THREE.Mesh(panGeo, slateMaterial);
    panRightGroup.add(panRight);

    const hangerRight = new THREE.Mesh(hangerGeo, goldMaterial);
    hangerRight.rotation.x = Math.PI / 2;
    hangerRight.position.y = 0.8;
    panRightGroup.add(hangerRight);

    // 9. Animation Loop with Camera auto-rotation & Interactive updates
    let angle = 0;
    let animationFrameId: number;

    const animate = () => {
      const currentData = activeDataRef.current;
      const allData = dataRef.current;

      // Fixed baseline scaling against maximum institutional revenue across all years
      // This ensures when moving from 2020 ($43B) to 2029 ($71B), the towers visibly shoot upward!
      const maxRevenue = Math.max(...allData.map(d => d.totalRevenue), 75000);
      const scaleMultiplier = 6.5 / maxRevenue;

      const targetHeights = [
        currentData.revGlobalBanking * scaleMultiplier,
        currentData.revAssetWealth * scaleMultiplier,
        currentData.revPlatformSolutions * scaleMultiplier
      ];

      // Smoothly interpolate heights in real time without tearing down the WebGL scene
      towers.forEach((tower, i) => {
        const target = Math.max(0.15, targetHeights[i]);
        tower.scale.y += (target - tower.scale.y) * 0.12;
        // Adjust position y so the base stays grounded exactly on the grid
        tower.position.y = tower.scale.y / 2 - 0.5;
      });

      // Slowly rotate scene group for dynamic 3D feel
      angle += 0.006;
      towerGroup.rotation.y = Math.sin(angle * 0.5) * 0.18;
      scaleGroup.rotation.y = Math.cos(angle * 0.5) * 0.18;

      // Gently tilt scale beam based on balance check row (equilibrium check)
      const balanceCheck = currentData.bsCheckRow;
      const tiltAngle = balanceCheck !== 0 ? Math.min(0.3, Math.max(-0.3, balanceCheck / 100000)) : Math.sin(angle * 2) * 0.015;
      beam.rotation.z = tiltAngle;

      // Adjust pan heights based on beam angle
      panLeftGroup.position.y = 1.5 + Math.sin(tiltAngle) * 2.25;
      panRightGroup.position.y = 1.5 - Math.sin(tiltAngle) * 2.25;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 10. Handle window resize
    const handleResize = () => {
      if (!canvasRef.current) return;
      const w = canvasRef.current.clientWidth;
      const h = canvasRef.current.clientHeight || 450;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  // Safe percentage calculator
  const getSharePct = (val: number) => {
    if (!activeData.totalRevenue) return '0%';
    return `${((val / activeData.totalRevenue) * 100).toFixed(1)}%`;
  };

  return (
    <div className="glass-panel-gold rounded-2xl overflow-hidden relative border-slate-800 flex flex-col min-h-[520px] h-full transition-all duration-300">
      {/* Header Info Panel */}
      <div className="absolute top-4 left-6 z-10 pointer-events-none">
        <h3 className="text-slate-400 font-medium text-xs tracking-wider uppercase">Interactive 3D Nexus</h3>
        <p className="text-xl font-bold tracking-tight text-white flex items-center gap-2 mt-0.5">
          Revenue Pillars & Balance Scale
          <span className="text-xs px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-400 border border-emerald-500/35 font-mono">
            {selectedYear} {activeData.isHistorical ? 'Actual' : 'Projected'}
          </span>
        </p>
      </div>

      {/* 3D WebGL Canvas */}
      <canvas ref={canvasRef} className="w-full flex-grow block outline-none min-h-[350px]" />

      {/* Footer Info Display */}
      <div className="border-t border-slate-800/80 bg-[#080c14]/90 p-4 grid grid-cols-3 gap-3 text-center">
        <div>
          <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Global Banking</span>
          <span className="font-mono text-sm font-semibold text-[#d4af37] block mt-0.5">
            ${Math.round(activeData.revGlobalBanking).toLocaleString()}M
          </span>
          <span className="text-[10px] text-slate-400 font-semibold bg-[#d4af37]/10 border border-[#d4af37]/20 rounded px-1.5 py-0.2 select-none inline-block mt-0.5">
            {getSharePct(activeData.revGlobalBanking)} Share
          </span>
        </div>
        <div className="border-x border-slate-800/80">
          <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Asset & Wealth</span>
          <span className="font-mono text-sm font-semibold text-slate-200 block mt-0.5">
            ${Math.round(activeData.revAssetWealth).toLocaleString()}M
          </span>
          <span className="text-[10px] text-slate-400 font-semibold bg-slate-800 border border-slate-700 rounded px-1.5 py-0.2 select-none inline-block mt-0.5">
            {getSharePct(activeData.revAssetWealth)} Share
          </span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Platform Solutions</span>
          <span className="font-mono text-sm font-semibold text-emerald-400 block mt-0.5">
            ${Math.round(activeData.revPlatformSolutions).toLocaleString()}M
          </span>
          <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-950/20 border border-emerald-800/30 rounded px-1.5 py-0.2 select-none inline-block mt-0.5">
            {getSharePct(activeData.revPlatformSolutions)} Share
          </span>
        </div>
      </div>
    </div>
  );
};
