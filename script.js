// Configuração da Cena Tridimensional
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg3d'),
  antialias: true
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

// Iluminação Dinâmica
const pointLight = new THREE.PointLight(0x00f2fe, 2.5);
pointLight.position.set(20, 20, 20);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(pointLight, ambientLight);

// Elemento Geométrico Central (4D Visual Effect)
const geometry = new THREE.TorusKnotGeometry(9, 2.2, 120, 16);
const material = new THREE.MeshStandardMaterial({ 
  color: 0x00f2fe, 
  wireframe: true,
  transparent: true,
  opacity: 0.75
});
const torusKnot = new THREE.Mesh(geometry, material);
scene.add(torusKnot);

// Partículas e Formas Periféricas Distribuídas
const shapes = [];
const geometries = [
  new THREE.TetrahedronGeometry(1.5),
  new THREE.BoxGeometry(1.2, 1.2, 1.2),
  new THREE.OctahedronGeometry(1.4)
];

for (let i = 0; i < 75; i++) {
  const randomGeo = geometries[Math.floor(Math.random() * geometries.length)];
  const shapeMaterial = new THREE.MeshStandardMaterial({ 
    color: Math.random() > 0.5 ? 0x4facfe : 0x00f2fe, 
    wireframe: true,
    transparent: true,
    opacity: 0.5
  });
  
  const mesh = new THREE.Mesh(randomGeo, shapeMaterial);
  const [x, y, z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread(100));
  mesh.position.set(x, y, z);
  
  scene.add(mesh);
  shapes.push(mesh);
}

// Controle de Animação Relacionado ao Mouse e Scroll (Efeito 4D Espaço-Tempo)
let mouseX = 0;
let mouseY = 0;
let scrollY = 0;

document.addEventListener('mousemove', (event) => {
  mouseX = (event.clientX / window.innerWidth) - 0.5;
  mouseY = (event.clientY / window.innerHeight) - 0.5;
});

window.addEventListener('scroll', () => {
  scrollY = window.scrollY;
});

// Loop de Renderização e Animação
function animate() {
  requestAnimationFrame(animate);

  // Rotação contínua e reação ao mouse
  torusKnot.rotation.x += 0.003 + (mouseY * 0.02);
  torusKnot.rotation.y += 0.005 + (mouseX * 0.02);
  
  // Efeito de rolagem da página alterando a posição Z e rotação (4ª Dimensão Visual)
  torusKnot.position.z = scrollY * 0.02;
  camera.position.y = -scrollY * 0.015;

  // Animação individual dos elementos pequenos
  shapes.forEach((shape, index) => {
    shape.rotation.x += 0.008;
    shape.rotation.y += 0.008;
    shape.position.y += Math.sin(Date.now() * 0.001 + index) * 0.02;
  });

  renderer.render(scene, camera);
}

// Ajuste automático de resolução na alteração de tela
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();