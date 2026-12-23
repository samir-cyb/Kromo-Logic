import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export default function Sculpture() {
  const host = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const element = host.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha:true, antialias:window.devicePixelRatio < 2, powerPreference:'low-power' }); }
    catch { setFallback(true); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
    renderer.setClearColor(0x000000,0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32,1,0.1,100);
    camera.position.set(0,0,10.8);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room,0.04);
    scene.environment = env.texture;
    const group = new THREE.Group();
    const geometry = new THREE.TorusGeometry(2.07,0.39,32,150);
    const material = new THREE.MeshPhysicalMaterial({ color:0xc1aceb, metalness:0.96, roughness:0.22, clearcoat:1, clearcoatRoughness:0.15 });
    const ring = new THREE.Mesh(geometry,material);
    ring.rotation.set(0.75,-0.48,0.35);
    group.add(ring);
    const innerMaterial = new THREE.MeshPhysicalMaterial({ color:0xe2c5a9, metalness:0.95, roughness:0.21,clearcoat:1 });
    const innerGeometry = new THREE.TorusGeometry(1.45,0.14,24,130);
    const inner = new THREE.Mesh(innerGeometry,innerMaterial);
    inner.rotation.set(-0.9,0.6,-0.42);
    group.add(inner);
    const sphereGeometry = new THREE.SphereGeometry(0.22,28,24);
    const sphereMaterial = new THREE.MeshStandardMaterial({ color:0xeadfff,metalness:0.7,roughness:0.16 });
    const sphere = new THREE.Mesh(sphereGeometry,sphereMaterial);
    sphere.position.set(2.35,0.66,0.25);
    group.add(sphere);
    group.rotation.z = -0.24;
    scene.add(group);
    scene.add(new THREE.AmbientLight(0xd5c5ff,1.5));
    const key = new THREE.DirectionalLight(0xf6f0ff,6); key.position.set(-3,4,5);scene.add(key);
    const rim = new THREE.PointLight(0x9e77ff,35,20);rim.position.set(3,-2,3);scene.add(rim);
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;});observer.observe(element);
    const resize = new ResizeObserver(() => {const w=element.clientWidth,h=element.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();});resize.observe(element);
    let px=0,py=0;
    const pointer=(e:PointerEvent)=>{px=(e.clientX/innerWidth-0.5)*0.3;py=(e.clientY/innerHeight-0.5)*0.2;};
    window.addEventListener('pointermove',pointer,{passive:true});
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0, previous=0, elapsed=0;
    const render=(time:number)=>{
      frame=requestAnimationFrame(render);
      if(!visible || document.hidden || time-previous<32) return;
      elapsed += Math.min((time-previous)/1000,0.05);previous=time;
      if(!reduce.matches){group.rotation.y += (px-group.rotation.y)*0.035;group.rotation.x += (py-group.rotation.x)*0.035;group.position.y=Math.sin(elapsed*0.55)*0.1;inner.rotation.z= -0.42+elapsed*0.11;ring.rotation.y=-0.48+Math.sin(elapsed*0.28)*0.12;}
      renderer.render(scene,camera);
    };
    frame=requestAnimationFrame(render);
    return () => {cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();window.removeEventListener('pointermove',pointer);geometry.dispose();innerGeometry.dispose();sphereGeometry.dispose();material.dispose();innerMaterial.dispose();sphereMaterial.dispose();env.dispose();room.dispose();pmrem.dispose();renderer.dispose();renderer.domElement.remove();};
  },[]);
  return <div className="sculpture" ref={host} aria-hidden="true">{fallback && <div className="sculpture-fallback"><i/><i/><b/></div>}</div>;
}
