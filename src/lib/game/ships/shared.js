import * as THREE from 'three';
export const INK = 0x2a2540;
let rampTexture;
export const ramp = () => { if (!rampTexture) { rampTexture = new THREE.DataTexture(new Uint8Array([128, 128, 200, 255]), 4, 1, THREE.RedFormat); rampTexture.magFilter = rampTexture.minFilter = THREE.NearestFilter; rampTexture.needsUpdate = true; } return rampTexture; };
