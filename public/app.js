let scene, camera, renderer, cube, controls;
let autoRotate = false;
let lastTime = 0;

function init() {
  const container = document.getElementById('canvas-container');

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a1a1a);

  camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 5;

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const geometry = new THREE.BoxGeometry(2, 2, 2);

  const material = new THREE.MeshPhongMaterial({
    color: 0x00ff00,
    transparent: true,
    opacity: 0.7,
    shininess: 100
  });

  cube = new THREE.Mesh(geometry, material);
  scene.add(cube);

  const ambientLight = new THREE.AmbientLight(0x404040);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
  directionalLight.position.set(5, 5, 5);
  scene.add(directionalLight);

  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.rotateSpeed = 1;

  window.addEventListener('resize', onWindowResize);

  document.getElementById('resetBtn').addEventListener('click', resetView);
  document.getElementById('toggleAutoRotate').addEventListener('click', toggleAutoRotate);

  animate();
}

function onWindowResize() {
  const container = document.getElementById('canvas-container');
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}

function resetView() {
  camera.position.set(0, 0, 5);
  camera.lookAt(0, 0, 0);
  cube.rotation.set(0, 0, 0);
  cube.scale.set(1, 1, 1);
  controls.reset();
}

function toggleAutoRotate() {
  autoRotate = !autoRotate;
}

function animate(currentTime = 0) {
  requestAnimationFrame(animate);

  const deltaTime = (currentTime - lastTime) / 1000;
  lastTime = currentTime;

  if (autoRotate && deltaTime > 0) {
    cube.rotation.y += 1 * deltaTime;
    cube.rotation.x += 0.5 * deltaTime;
  }

  controls.update();
  renderer.render(scene, camera);
}

init();
