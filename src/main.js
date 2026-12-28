import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './style.css';

// Create the world
const scene = new THREE.Scene();

// Create the camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(1.30167, -0.00757, -0.05530);
camera.lookAt(0, 0, 0);

// Create the renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);


// Import the Blender model
const loader = new GLTFLoader();

loader.load('/wall.glb', (gltf) => {
    scene.add(gltf.scene);

    gltf.scene.traverse((object) => {
        if (object.isMesh) {
            console.log("Object:", object.name);
            console.log("Origin:",
                object.getWorldPosition(new THREE.Vector3()).toArray()
            );
            object.geometry.computeBoundingBox();
            console.log("Bounding box:", 
              new THREE.Box3().setFromObject(object)
            );
        }
    });
    const screen = gltf.scene.getObjectByName('Computer_Screen');
    if (screen) {
    console.log(
        "Screen position:",
        screen.getWorldPosition(new THREE.Vector3()).toArray()
    );
}
});

// Add lighting
const light = new THREE.AmbientLight(0xffffff, 2);
scene.add(light);

const cameraRadius = Math.hypot(1.30167, -0.05530);
const initialAngle = Math.atan2(-0.05530, 1.30167);

let angle = initialAngle;
let targetAngle = initialAngle;

window.addEventListener('wheel', (event) => {
    targetAngle += event.deltaY * 0.001;

    targetAngle = THREE.MathUtils.clamp(
        targetAngle,
        -Math.PI / 3,
        Math.PI / 3
    );
});

const directionalLight = new THREE.DirectionalLight(
    0xffffff, 2
);

directionalLight.position.set(3, 4, 2);

scene.add(directionalLight);

// Continuously render the scene
renderer.setAnimationLoop(() => {

    angle += (targetAngle - angle) * 0.05;

    camera.position.set(
        cameraRadius * Math.cos(angle),
        1.5,
        cameraRadius * Math.sin(angle)
    );

    camera.lookAt(
        -4 * Math.cos(angle),
        0,
        -4 * Math.sin(angle)
    );

    renderer.render(scene, camera);
});