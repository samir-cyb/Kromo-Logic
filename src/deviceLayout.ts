import * as THREE from 'three';

type Pointer={yaw:number;pitch:number;roll?:number;lift?:number;phoneYaw?:number;phonePitch?:number;phoneRoll?:number;phoneLift?:number};
type Drift={laptopY:number;phoneY:number;laptopYaw:number;phoneYaw:number;phoneRoll:number;lidTilt:number};
type Reveal={laptopY:number;phoneX:number;lidTilt:number};

/** Separate positions and small rotation budgets preserve a visible gap. */
export function devicePose(pointer:Pointer,drift:Drift,reveal:Reveal){
 return {
  laptop:{x:-.55,y:-.05+drift.laptopY+reveal.laptopY+(pointer.lift||0),z:(pointer.lift||0)*.8,rx:.015+pointer.pitch,ry:-.11+pointer.yaw+drift.laptopYaw,rz:-.012+(pointer.roll||0)},
  phone:{x:3.7+reveal.phoneX,y:-.03+drift.phoneY+(pointer.phoneLift||0),z:.35+(pointer.phoneLift||0)*1.5,rx:-.015+(pointer.phonePitch||0),ry:-.10+drift.phoneYaw+(pointer.phoneYaw||0),rz:-.035+drift.phoneRoll+(pointer.phoneRoll||0)},
  hinge:-.09+drift.lidTilt+reveal.lidTilt
 };
}

/** Fit a conservative envelope containing both devices at every animated pose. */
export function frameDeviceCamera(camera:THREE.PerspectiveCamera,aspect:number){
 camera.aspect=aspect;
 const target=new THREE.Vector3(.4,.25,.45),direction=new THREE.Vector3(0,.14,1).normalize();
 const right=new THREE.Vector3(1,0,0),up=new THREE.Vector3().crossVectors(direction,right).normalize();
 const tangent=Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
 let distance=0;
 for(const x of[-4.6,5.15])for(const y of[-2.0,2.95])for(const z of[-1.9,3.7]){
  const p=new THREE.Vector3(x,y,z).sub(target),depth=p.dot(direction);
  distance=Math.max(distance,Math.abs(p.dot(right))/(tangent*aspect)+depth,Math.abs(p.dot(up))/tangent+depth);
 }
 camera.position.copy(target).addScaledVector(direction,distance*1.055);
 camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
}
