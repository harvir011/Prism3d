import { create } from 'zustand'

export type ShapeName = 'sphere' | 'torus' | 'knot' | 'icosahedron' | 'box' | 'octahedron'
export type MaterialName = 'glass' | 'metal' | 'matte' | 'holo' | 'glossy' | 'transparent'
type EditorState = {
  shape: ShapeName
  material: MaterialName
  color: string
  background: string
  scale: number
  rotation: number
  speed: number
  light: number
  set: (values: Partial<EditorState>) => void
  reset: () => void
}
const initial = {
  shape: 'torus' as ShapeName, material: 'holo' as MaterialName, color: '#ff5cb8',
  background: '#171326', scale: 1, rotation: 0.4, speed: 0.7, light: 2.2,
}
export const useEditorStore = create<EditorState>((set) => ({
  ...initial,
  set: (values) => set(values),
  reset: () => set(initial),
}))