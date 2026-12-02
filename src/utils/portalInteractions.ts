import * as THREE from "three";
import type { createPortalEllipse } from "../components/createPortalEllipse";
import {
  getPointerFromEvent,
  pointerInsidePortal,
  portalFromIntersected,
  projectObjectToScreenUv,
} from "../components/portalMath";

type PortalInstance = ReturnType<typeof createPortalEllipse>;

export type PortalInteractionsParams = {
  renderer: THREE.WebGLRenderer;
  camera: THREE.PerspectiveCamera;
  leftPortal: PortalInstance;
  rightPortal: PortalInstance;
  wavyTexts: THREE.Mesh[];
  tmpVec3: THREE.Vector3;
  isPointInMeshBounds: (
    clickX: number,
    clickY: number,
    textMesh: THREE.Mesh
  ) => boolean;
  toggleLeft: () => void;
  toggleRight: () => void;
};

/**
 * Attaches pointermove and pointerdown raycasting/bounding-box handlers
 * for portals and clickable wavy text meshes, returning a cleanup function.
 */
export function attachPortalInteractions({
  renderer,
  camera,
  leftPortal,
  rightPortal,
  wavyTexts,
  tmpVec3,
  isPointInMeshBounds,
  toggleLeft,
  toggleRight,
}: PortalInteractionsParams): () => void {
  function onPointerMove(event: PointerEvent) {
    const pointer = getPointerFromEvent(event, renderer);

    for (let i = 0; i < wavyTexts.length; i++) {
      const textMesh = wavyTexts[i];
      if (!textMesh.userData.isClickable) continue;

      if (isPointInMeshBounds(event.clientX, event.clientY, textMesh)) {
        renderer.domElement.style.cursor = "pointer";
        return;
      }
    }

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObjects(
      [leftPortal.mesh, rightPortal.mesh],
      false
    );

    if (intersects.length > 0) {
      const intersectedObj = intersects[0].object;
      const which =
        intersectedObj === leftPortal.mesh
          ? "left"
          : intersectedObj === rightPortal.mesh
          ? "right"
          : null;
      if (which) {
        const portal = which === "left" ? leftPortal : rightPortal;
        projectObjectToScreenUv(
          portal.mesh,
          camera,
          portal.uniforms.uCenter.value as THREE.Vector2,
          tmpVec3
        );
        if (pointerInsidePortal(portal, pointer)) {
          renderer.domElement.style.cursor = "pointer";
          return;
        }
      }
    }
    renderer.domElement.style.cursor = "default";
  }

  function onPointerDown(event: PointerEvent) {
    const pointer = getPointerFromEvent(event, renderer);

    for (let i = 0; i < wavyTexts.length; i++) {
      const textMesh = wavyTexts[i];
      if (!textMesh.userData.isClickable || !textMesh.userData.onClick) {
        continue;
      }

      if (isPointInMeshBounds(event.clientX, event.clientY, textMesh)) {
        textMesh.userData.onClick();
        return;
      }
    }

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObjects(
      [leftPortal.mesh, rightPortal.mesh],
      false
    );
    if (!intersects.length) return;

    const which = portalFromIntersected(
      intersects[0].object,
      leftPortal,
      rightPortal
    );
    if (!which) return;

    const portal = which === "left" ? leftPortal : rightPortal;
    projectObjectToScreenUv(
      portal.mesh,
      camera,
      portal.uniforms.uCenter.value as THREE.Vector2,
      tmpVec3
    );
    if (!pointerInsidePortal(portal, pointer)) return;

    if (which === "left") {
      toggleLeft();
    } else if (which === "right") {
      toggleRight();
    }
  }

  renderer.domElement.addEventListener("pointermove", onPointerMove);
  renderer.domElement.addEventListener("pointerdown", onPointerDown);

  return () => {
    renderer.domElement.removeEventListener("pointermove", onPointerMove);
    renderer.domElement.removeEventListener("pointerdown", onPointerDown);
  };
}
