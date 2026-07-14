// Main application logic for the U.S.S. WebGL scene.
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020208);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 15, 35);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
mainLight.position.set(10, 20, 15);
scene.add(mainLight);

const fillLight = new THREE.DirectionalLight(0x33aaff, 0.3);
fillLight.position.set(-10, -10, -10);
scene.add(fillLight);

const shipGroup = new THREE.Group();

const hullMaterial = new THREE.MeshStandardMaterial({
    color: 0xd0d5dd,
    roughness: 0.4,
    metalness: 0.1
});
const glowingRedMat = new THREE.MeshBasicMaterial({ color: 0xff3300 });
const glowingBlueMat = new THREE.MeshBasicMaterial({ color: 0x00aaff });
const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x444448, roughness: 0.5 });

const saucerGeom = new THREE.CylinderGeometry(10, 10, 1, 32);
saucerGeom.scale(1, 0.4, 1);
const saucer = new THREE.Mesh(saucerGeom, hullMaterial);
saucer.position.set(0, 0, 8);
shipGroup.add(saucer);

const bridgeGeom = new THREE.SphereGeometry(2, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
const bridge = new THREE.Mesh(bridgeGeom, hullMaterial);
bridge.position.set(0, 0.3, 8);
bridge.scale.set(1, 0.4, 1.5);
shipGroup.add(bridge);

const engHullGeom = new THREE.CylinderGeometry(2, 1.5, 12, 16);
engHullGeom.rotateX(Math.PI / 2);
const engHull = new THREE.Mesh(engHullGeom, hullMaterial);
engHull.position.set(0, -3, -2);
shipGroup.add(engHull);

const deflectorGeom = new THREE.ConeGeometry(1.6, 1, 16);
deflectorGeom.rotateX(-Math.PI / 2);
const deflector = new THREE.Mesh(deflectorGeom, glowingBlueMat);
deflector.position.set(0, -3, 4.01);
shipGroup.add(deflector);

const neckGeom = new THREE.BoxGeometry(1.2, 4, 6);
const neck = new THREE.Mesh(neckGeom, hullMaterial);
neck.position.set(0, -1.5, 3);
neck.rotation.x = 0.2;
shipGroup.add(neck);

const createNacelle = (xOffset) => {
    const nacelleGroup = new THREE.Group();

    const tubeGeom = new THREE.CylinderGeometry(0.9, 0.7, 14, 16);
    tubeGeom.rotateX(Math.PI / 2);
    const tube = new THREE.Mesh(tubeGeom, hullMaterial);
    nacelleGroup.add(tube);

    const glowStripGeom = new THREE.BoxGeometry(0.2, 0.4, 8);
    const glowStrip = new THREE.Mesh(glowStripGeom, glowingBlueMat);
    glowStrip.position.set(0, 0.4, 0);
    nacelleGroup.add(glowStrip);

    const capGeom = new THREE.SphereGeometry(0.9, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    capGeom.rotateX(Math.PI / 2);
    const cap = new THREE.Mesh(capGeom, glowingRedMat);
    cap.position.set(0, 0, 7);
    nacelleGroup.add(cap);

    nacelleGroup.position.set(xOffset, 1, -3);
    return nacelleGroup;
};

const leftNacelle = createNacelle(6);
const rightNacelle = createNacelle(-6);
shipGroup.add(leftNacelle);
shipGroup.add(rightNacelle);

const createPylon = (xOffset, isLeft) => {
    const pylonGeom = new THREE.BoxGeometry(4, 0.5, 2);
    const pylon = new THREE.Mesh(pylonGeom, hullMaterial);

    pylon.position.set(xOffset / 2, -1, -3);
    pylon.rotation.z = isLeft ? -0.4 : 0.4;
    pylon.rotation.y = -0.2;
    return pylon;
};

const leftPylon = createPylon(6, true);
const rightPylon = createPylon(-6, false);
shipGroup.add(leftPylon);
shipGroup.add(rightPylon);

scene.add(shipGroup);

const starsGeometry = new THREE.BufferGeometry();
const starsCount = 1000;
const starPositions = new Float32Array(starsCount * 3);

for (let i = 0; i < starsCount * 3; i++) {
    starPositions[i] = (Math.random() - 0.5) * 200;
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.5 });
const starField = new THREE.Points(starsGeometry, starsMaterial);
scene.add(starField);

function animate() {
    requestAnimationFrame(animate);

    shipGroup.rotation.y += 0.003;
    shipGroup.rotation.x = Math.sin(Date.now() * 0.0005) * 0.05;

    controls.update();
    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', onWindowResize, false);

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
