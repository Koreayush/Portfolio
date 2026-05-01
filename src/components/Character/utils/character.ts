import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;

                const name = child.name.toUpperCase();

                if (name.includes("SHIRT")) {
                  const newMaterial = new THREE.MeshPhysicalMaterial({
                    color: "#FF8C00", // Orange
                    roughness: 0.5,
                    metalness: 0,
                  });
                  child.material = newMaterial;
                }

                if (name.includes("PANTS") || name.includes("BOTTOM")) {
                  const newMaterial = new THREE.MeshPhysicalMaterial({
                    color: "#000000", // Black
                    roughness: 0.8,
                    metalness: 0,
                  });
                  child.material = newMaterial;
                }

                if (name.includes("SKIN") || name.includes("BODY") || name.includes("HEAD")) {
                  // Only apply if it's not already handled by shirt/pants
                  if (!name.includes("SHIRT") && !name.includes("PANTS") && !name.includes("BOTTOM")) {
                    const newMaterial = new THREE.MeshPhysicalMaterial({
                      color: "#FFE0BD", // Fair Skin Tone
                      roughness: 0.4,
                      metalness: 0,
                    });
                    child.material = newMaterial;
                  }
                }

                if (name.includes("SHOES") || name.includes("FOOTWEAR") || name.includes("FEET")) {
                  const newMaterial = new THREE.MeshPhysicalMaterial({
                    color: "#808080", // Grey
                    roughness: 0.5,
                    metalness: 0,
                  });
                  child.material = newMaterial;
                }
              }
            });
            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();
            character!.getObjectByName("footR")!.position.y = 3.36;
            character!.getObjectByName("footL")!.position.y = 3.36;
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
