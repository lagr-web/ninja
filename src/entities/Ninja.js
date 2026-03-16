//src/entities/Ninja.js
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import gsap from "gsap";
 import { Howl } from "howler";

class Ninja {
  jumpFinished = true;

  constructor(world, obj = {}) {

    const defaults = {
      model: "/assets/little.glb",
      scale: [0.4, 0.4, 0.4],
      position: [0.1, 0.55, 3.5],
      rotationY: 0.3,
      sound: "",
    };

    const settings = { ...defaults, ...obj };

    const [xScale, yScale, zScale] = settings.scale;
    const [xPos, yPos, zPos] = settings.position;
    const rotationy = settings.rotationY;

    console.log(world, settings);

     if(settings.sound != ""){
    this.jumpNinjaSound = new Howl({
      src: ['/assets/' + settings.sound ]
    });
 }


    const loader = new GLTFLoader();

    loader.load(obj.model, (gltf) => {
      this.modelAnim = gltf.scene;
      this.modelAnim.position.set(xPos, yPos, zPos);
      this.modelAnim.rotation.y = rotationy;
      this.modelAnim.scale.set(xScale, yScale, zScale);

      this.modelAnim.traverse((n) => {
        if (n.isMesh) {
          n.castShadow = true;
          //n.receiveShadow = true;

          if (n.material) {
            n.material.metalness = 0; // fuldt metal
            n.material.roughness = 0.5;
            n.material.envMapIntensity = 1; // lidt blank
          }
        }
      });

      world.scene.add(this.modelAnim);

      this.mixer = new THREE.AnimationMixer(this.modelAnim);

      this.clips = gltf.animations;

      const clip = THREE.AnimationClip.findByName(this.clips, "breath");
      const breath = this.mixer.clipAction(clip);
      breath.timeScale = 1.5;
      breath.play();

      world.mixers.push(this);
    });
  } //end constructor

  jump() {

    if (this.jumpFinished) {

      if (this.actionJump) this.actionJump.reset();

      const clipJump = THREE.AnimationClip.findByName(this.clips, "jump");
      this.actionJump = this.mixer.clipAction(clipJump);
      this.actionJump.setLoop(THREE.LoopOnce);
      this.actionJump.play();

      gsap.to(this.modelAnim.position, {
        duration: 0.5,
        y: 1.5,
        repeat: 1,
        yoyo: true,
        ease: "Circ.easeInOut",
        onComplete: () => {
          this.jumpFinished = true;
        },
      });

      gsap.to(this.modelAnim.rotation, {
        delay: 0.1,
        duration: 0.5,
        x: this.modelAnim.rotation.x + Math.PI * 2,
        ease: "Circ.easeInOut",
      });
    }

    this.jumpFinished = false;

     if (this.jumpNinjaSound) this.jumpNinjaSound.play();
  }
} //end class

export default Ninja;
