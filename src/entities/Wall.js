//src/entities/Wall.js

 import * as THREE from "three";

 class Wall {

  constructor(world, obj = {}) {
    
    const defaults = {
      color: 0xffffff,
      size: [10, 10],
      pos: [0, 0, 0],
      rotation: 0,
    };

    const settings = { ...defaults, ...obj };
    const [width, height] = settings.size;

    const [x, y, z] = settings.pos;

    const geometryWall = new THREE.PlaneGeometry(width, height);
    const materialWall = new THREE.MeshPhongMaterial({
      color: settings.color,
      side: THREE.DoubleSide,
    });

    const wall = new THREE.Mesh(geometryWall, materialWall);
    wall.receiveShadow = true;
    wall.position.set(x, y, z);
    wall.rotation.x = settings.rotation;

    // Tilføj til scenen
    world.scene.add(wall);
  }
 }

 export default Wall;
