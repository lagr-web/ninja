//src/entities/Light.js

 import gsap from "gsap";
 import * as THREE from "three";

 class Light {

   constructor(world,settings) {


    const ligthBox = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const ligtMaterial = new THREE.MeshNormalMaterial();

    const ligthMesh = new THREE.Mesh(ligthBox, ligtMaterial);
    ligthMesh.visible = false;
    ligthMesh.position.set(0, 0.5, 2.5);
    world.scene.add(ligthMesh);

    const spotlightDown = new THREE.SpotLight(
      settings.color,
      settings.strength,
    );
    spotlightDown.position.set(1.5, 20, 7.5);
    spotlightDown.angle = 0.314; //spreading
    spotlightDown.penumbra = 0.4; //blur in my world
     spotlightDown.shadow.bias = -0.009; 
    //spotLightDown.decay=2;
    spotlightDown.distance = 0;
    spotlightDown.castShadow = true;
    spotlightDown.target = ligthMesh;
    //spotlightDown.shadow.bias = -0.0005;
    //spotlightDown.shadow.mapSize.width = 2048; // default
    //spotlightDown.shadow.mapSize.height = 2048; // default
    const slHelper = new THREE.SpotLightHelper(spotlightDown);
    world.scene.add(spotlightDown);

    gsap.to(spotlightDown.position, {
      duration: 8,
      y: 0.3,
      repeat: -1,
      yoyo: true,
    });


    

   }
  
 }
 
 export default Light;
