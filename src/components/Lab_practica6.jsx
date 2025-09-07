import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Timer } from "three/addons/misc/Timer.js";
import { Sky } from "three/addons/objects/Sky.js";
import GUI from "lil-gui";

const CasaEscena = () => {
  const canvasRef = useRef();

  useEffect(() => {
    const gui = new GUI();
    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    const textureLoader = new THREE.TextureLoader();

    // ------------------ Floor ------------------
    const floorColorTexture = textureLoader.load("./floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_diff_1k.webp");
    const floorARMTexture = textureLoader.load("./floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_arm_1k.webp");
    const floorNormalTexture = textureLoader.load("./floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_nor_gl_1k.webp");
    const floorDisplacementTexture = textureLoader.load("./floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_disp_1k.webp");

    floorColorTexture.colorSpace = THREE.SRGBColorSpace;
    floorColorTexture.repeat.set(8, 8);
    floorARMTexture.repeat.set(8, 8);
    floorNormalTexture.repeat.set(8, 8);
    floorDisplacementTexture.repeat.set(8, 8);
    floorColorTexture.wrapS = floorColorTexture.wrapT =
    floorARMTexture.wrapS = floorARMTexture.wrapT =
    floorNormalTexture.wrapS = floorNormalTexture.wrapT =
    floorDisplacementTexture.wrapS = floorDisplacementTexture.wrapT =
      THREE.RepeatWrapping;

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20, 100, 100),
      new THREE.MeshStandardMaterial({
        map: floorColorTexture,
        aoMap: floorARMTexture,
        roughnessMap: floorARMTexture,
        metalnessMap: floorARMTexture,
        normalMap: floorNormalTexture,
        displacementMap: floorDisplacementTexture,
        displacementScale: 0.3,
        displacementBias: -0.2,
      })
    );
    floor.rotation.x = -Math.PI * 0.5;
    floor.receiveShadow = true;
    scene.add(floor);

    gui.add(floor.material, "displacementScale").min(0).max(1).step(0.01).name("floorDisplacementScale");
    gui.add(floor.material, "displacementBias").min(-1).max(1).step(0.01).name("floorDisplacementBias");

    // ------------------ House ------------------
    const house = new THREE.Group();
    scene.add(house);

    // Walls
    const wallColorTexture = textureLoader.load("./wall/castle_brick_broken_06_1k/castle_brick_broken_06_diff_1k.webp");
    const wallARMTexture = textureLoader.load("./wall/castle_brick_broken_06_1k/castle_brick_broken_06_arm_1k.webp");
    const wallNormalTexture = textureLoader.load("./wall/castle_brick_broken_06_1k/castle_brick_broken_06_nor_gl_1k.webp");
    wallColorTexture.colorSpace = THREE.SRGBColorSpace;

    const walls = new THREE.Mesh(
      new THREE.BoxGeometry(4, 2.5, 4),
      new THREE.MeshStandardMaterial({
        map: wallColorTexture,
        aoMap: wallARMTexture,
        roughnessMap: wallARMTexture,
        metalnessMap: wallARMTexture,
        normalMap: wallNormalTexture,
      })
    );
    walls.position.y = 1.25;
    walls.castShadow = true;
    walls.receiveShadow = true;
    house.add(walls);

    // Roof
    const roofColorTexture = textureLoader.load("./roof/roof_slates_02_1k/roof_slates_02_diff_1k.webp");
    const roofARMTexture = textureLoader.load("./roof/roof_slates_02_1k/roof_slates_02_arm_1k.webp");
    const roofNormalTexture = textureLoader.load("./roof/roof_slates_02_1k/roof_slates_02_nor_gl_1k.webp");
    roofColorTexture.colorSpace = THREE.SRGBColorSpace;
    roofColorTexture.repeat.set(3, 1);
    roofARMTexture.repeat.set(3, 1);
    roofNormalTexture.repeat.set(3, 1);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(3.5, 1.5, 4),
      new THREE.MeshStandardMaterial({
        map: roofColorTexture,
        aoMap: roofARMTexture,
        roughnessMap: roofARMTexture,
        metalnessMap: roofARMTexture,
        normalMap: roofNormalTexture,
      })
    );
    roof.position.y = 3.25;
    roof.rotation.y = Math.PI * 0.25;
    roof.castShadow = true;
    house.add(roof);

    // Door
    const doorColorTexture = textureLoader.load("./door/color.webp");
    const doorAlphaTexture = textureLoader.load("./door/alpha.webp");
    const doorAmbientOcclusionTexture = textureLoader.load("./door/ambientOcclusion.webp");
    const doorHeightTexture = textureLoader.load("./door/height.webp");
    const doorNormalTexture = textureLoader.load("./door/normal.webp");
    const doorMetalnessTexture = textureLoader.load("./door/metalness.webp");
    const doorRoughnessTexture = textureLoader.load("./door/roughness.webp");
    doorColorTexture.colorSpace = THREE.SRGBColorSpace;

    const door = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 2.2, 100, 100),
      new THREE.MeshStandardMaterial({
        map: doorColorTexture,
        transparent: true,
        alphaMap: doorAlphaTexture,
        aoMap: doorAmbientOcclusionTexture,
        displacementMap: doorHeightTexture,
        displacementScale: 0.15,
        displacementBias: -0.04,
        normalMap: doorNormalTexture,
        metalnessMap: doorMetalnessTexture,
        roughnessMap: doorRoughnessTexture,
      })
    );
    door.position.set(0, 1, 2.01);
    house.add(door);

    // ------------------ Bushes ------------------
    const bushColorTexture = textureLoader.load("./bush/leaves_forest_ground_1k/leaves_forest_ground_diff_1k.webp");
    const bushARMTexture = textureLoader.load("./bush/leaves_forest_ground_1k/leaves_forest_ground_arm_1k.webp");
    const bushNormalTexture = textureLoader.load("./bush/leaves_forest_ground_1k/leaves_forest_ground_nor_gl_1k.webp");
    bushColorTexture.colorSpace = THREE.SRGBColorSpace;
    bushColorTexture.repeat.set(2, 1);
    bushARMTexture.repeat.set(2, 1);
    bushNormalTexture.repeat.set(2, 1);

    const bushMaterial = new THREE.MeshStandardMaterial({
      color: "#ccffcc",
      map: bushColorTexture,
      aoMap: bushARMTexture,
      roughnessMap: bushARMTexture,
      metalnessMap: bushARMTexture,
      normalMap: bushNormalTexture,
    });
    const bushGeometry = new THREE.SphereGeometry(1, 16, 16);

    const bushes = [
      { pos: [0.8, 0.2, 2.2], scale: 0.5 },
      { pos: [1.4, 0.1, 2.1], scale: 0.25 },
      { pos: [-0.8, 0.1, 2.2], scale: 0.4 },
      { pos: [-1, 0.05, 2.6], scale: 0.15 },
    ];
    bushes.forEach(b => {
      const bush = new THREE.Mesh(bushGeometry, bushMaterial);
      bush.scale.set(b.scale, b.scale, b.scale);
      bush.position.set(...b.pos);
      bush.rotation.x = -0.75;
      house.add(bush);
    });

    // ------------------ Cruces (tumbas reemplazadas) ------------------
    const crossTexture = textureLoader.load("./assets/textura4.png");
    crossTexture.colorSpace = THREE.SRGBColorSpace;
    const crossMaterial = new THREE.MeshStandardMaterial({ map: crossTexture });

    const verticalBox = new THREE.BoxGeometry(0.2, 1.2, 0.1);
    const horizontalBox = new THREE.BoxGeometry(0.8, 0.2, 0.1);

    const createCross = () => {
      const cross = new THREE.Group();
      const vertical = new THREE.Mesh(verticalBox, crossMaterial);
      vertical.position.y = 0.6;
      const horizontal = new THREE.Mesh(horizontalBox, crossMaterial);
      horizontal.position.y = 1.0;
      cross.add(vertical, horizontal);

      cross.traverse(child => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      return cross;
    };

    const crossesGroup = new THREE.Group();
    scene.add(crossesGroup);

    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 3 + Math.random() * 4;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      const cross = createCross();
      cross.position.set(x, Math.random() * 0.4, z);
      cross.rotation.y = (Math.random() - 0.5) * 0.4;
      crossesGroup.add(cross);
    }

    // ------------------ Lights ------------------
    const ambientLight = new THREE.AmbientLight("#86cdff", 0.275);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight("#86cdff", 1);
    directionalLight.position.set(3, 2, -8);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const doorLight = new THREE.PointLight("#ff7d46", 5);
    doorLight.position.set(0, 2.2, 2.5);
    house.add(doorLight);

    const ghost1 = new THREE.PointLight("#8800ff", 6);
    const ghost2 = new THREE.PointLight("#ff0088", 6);
    const ghost3 = new THREE.PointLight("#ff0000", 6);
    scene.add(ghost1, ghost2, ghost3);

    // ------------------ Camera & Controls ------------------
    const sizes = { width: window.innerWidth, height: window.innerHeight };
    const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
    camera.position.set(4, 2, 5);
    scene.add(camera);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;

    // ------------------ Renderer ------------------
    const renderer = new THREE.WebGLRenderer({ canvas });
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // ------------------ Sky ------------------
    const sky = new Sky();
    sky.scale.set(100, 100, 100);
    scene.add(sky);
    sky.material.uniforms["turbidity"].value = 10;
    sky.material.uniforms["rayleigh"].value = 3;
    sky.material.uniforms["mieCoefficient"].value = 0.1;
    sky.material.uniforms["mieDirectionalG"].value = 0.95;
    sky.material.uniforms["sunPosition"].value.set(0.3, -0.038, -0.95);

    // ------------------ Fog ------------------
    scene.fog = new THREE.FogExp2("#04343f", 0.1);

    // ------------------ Animate ------------------
    const timer = new Timer();
    const tick = () => {
      timer.update();
      const t = timer.getElapsed();

      ghost1.position.set(Math.cos(t * 0.5) * 4, Math.sin(t * 3) + 1, Math.sin(t * 0.5) * 4);
      ghost2.position.set(Math.cos(-t * 0.38) * 5, Math.sin(t * 4) + 1, Math.sin(-t * 0.38) * 5);
      ghost3.position.set(Math.cos(t * 0.23) * 6, Math.sin(t * 5) + 1, Math.sin(t * 0.23) * 6);

      controls.update();
      renderer.render(scene, camera);
      window.requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener("resize", () => {
      sizes.width = window.innerWidth;
      sizes.height = window.innerHeight;
      camera.aspect = sizes.width / sizes.height;
      camera.updateProjectionMatrix();
      renderer.setSize(sizes.width, sizes.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    return () => {
      gui.destroy();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="webgl"></canvas>;
};

export default CasaEscena;
