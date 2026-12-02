import type * as THREE from "three";
import type { Font } from "three/addons/loaders/FontLoader.js";

export type ThreeFont = Font;

export interface RtlTextPlugin {
  applyArabicShaping: (text: string) => string;
  processBidirectionalText: (
    text: string,
    lineBreakPoints: number[]
  ) => string[];
}

export interface TextMaterialControls {
  color: string;
  opacity: number;
  roughness: number;
  metalness: number;
  emissiveEnabled: boolean;
  emissiveIntensity: number;
}

export interface EnglishTextControls extends TextMaterialControls {
  size: number;
  depth: number;
  curveSegments: number;
  bevelEnabled: boolean;
  bevelThickness: number;
  bevelSize: number;
  bevelSegments: number;
  posX: number;
  posY: number;
  posZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  verticalPerspective: number;
}

export interface FarsiTextControls extends TextMaterialControls {
  fontSize: number;
  depth: number;
  curveSegments: number;
  bevelEnabled: boolean;
  bevelThickness: number;
  bevelSize: number;
  bevelSegments: number;
  posX: number;
  posY: number;
  posZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  verticalPerspective: number;
}

export type TextControlsUnion = EnglishTextControls | FarsiTextControls;

export interface TextGeometryConfig {
  font: ThreeFont;
  size: number;
  depth: number;
  curveSegments: number;
  bevelEnabled: boolean;
  bevelThickness?: number;
  bevelSize?: number;
  bevelSegments?: number;
}

export type ShaderUniformMap = Record<string, THREE.IUniform>;

export interface SpiralMaterialUniforms extends ShaderUniformMap {
  uScrollFade?: THREE.IUniform<number>;
  uGradientStartFromTop?: THREE.IUniform<number>;
  uGradientStrength?: THREE.IUniform<number>;
  uPulseSpeed?: THREE.IUniform<number>;
  uHoleRadius?: THREE.IUniform<THREE.Vector2>;
  uHoleRadiusOuter?: THREE.IUniform<THREE.Vector2>;
  uSideTextLeftTopAngle?: THREE.IUniform<number>;
  uSideTextLeftBottomAngle?: THREE.IUniform<number>;
  uSideTextRightTopAngle?: THREE.IUniform<number>;
  uSideTextRightBottomAngle?: THREE.IUniform<number>;
}

export type CreateGeometryConfigHelper = (
  controls: TextControlsUnion,
  font: ThreeFont,
  isFarsi?: boolean
) => TextGeometryConfig;

export type CreateTextMaterialHelper = (
  controls: TextControlsUnion
) => THREE.MeshStandardMaterial;
