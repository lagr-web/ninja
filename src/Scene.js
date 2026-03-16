//src/Scene.js
import World from "./World";
import Ninja from "./entities/Ninja";
import Light from "./entities/Light";
import Wall from "./entities/Wall";
import Props from "./entities/Props";

class Scene {
  constructor() {

    const headline = document.createElement("header");

headline.id = "headline";
headline.innerHTML =
"THE FORMER <span style='color:#9b1010ff'>RED</span> NINJA WRAPS IT UP";

document.body.appendChild(headline);



    this.world = new World({
      //2
      showCameraPos: false,
      setCameraPos: [0.1, 0.7, 8],
      showGrid: false,
      showAxes: false,
      ambientLight: true,
      orbitControl: true,
      showFloor: true,
      floorColor: 0xfff000,
    });


    this.world.loadHDRI("../assets/hdri/sky.hdr", 0.5, false);

   this.world.loadFog(0x000,.09);

       // this.world.sun();

    new Wall(this.world, {
      color: 0xfff000,
      size: [50, 10],
      pos: [0, 4, -2],
      rotation: 0,
    }); 

/*          const sand = new Props(this.world, {
      model: "../assets/sand1.glb",
      position: [-2, 0, 1.5], //x,y,z
      rotationY: -2,
      scale: [1, 1, 1],
    });  */

    const stone = new Props(this.world, {
      model: "/assets/stones.glb",
      position: [-2, 0.7, 1.5], //x,y,z
      rotationY: 0.3,
      scale: [0.4, 0.4, 0.4],
    });

    const stone1 = new Props(this.world, {
      model: "/assets/stones.glb",
      position: [5.5, 0.9, 1.5], //x,y,z
      rotationY: -2,
      scale: [0.6, 0.6, 0.6],
    });


    
    const bambus = new Props(this.world, {
      model: "/assets/bambus.glb",
      position: [-2, 0.7, 1.5], //x,y,z
      rotationY: 0.3,
      scale: [0.6, 0.6, 0.6],
    });

    const bambus1 = new Props(this.world, {
      model: "/assets/bambus.glb",
      position: [2.5, 1.5, 3], //x,y,z
      rotationY: 0,
      scale: [0.5, 0.4, 0.4],
    });

    new Light(this.world, {
      color: 0xffffff,
      strength: 400,
    });

    const ninja = new Ninja(this.world, {
      model: "/assets/red_lump.glb",
      position: [0.1, 0.4, 3.5], //x,y,z
      rotationY: 0,
      scale: [0.4, 0.4, 0.4],
      sound: "juhu.mp3",
    });

    
 this.world.renderer.domElement.addEventListener("click", (event) => {
      
  ninja.jump();

 });


    this.world.renderer.setAnimationLoop((time) => this.world.animation(time));
  } //end constructor
}

export default Scene;
