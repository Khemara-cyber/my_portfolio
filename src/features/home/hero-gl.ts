import type * as OGL from "ogl";
// Only the four pieces the hero light needs: OGL's package root brings in
// the whole library (~39 KB gzipped), these core modules a fraction of it.
import { Renderer as R } from "ogl/src/core/Renderer.js";
import { Program as P } from "ogl/src/core/Program.js";
import { Mesh as M } from "ogl/src/core/Mesh.js";
import { Triangle as T } from "ogl/src/extras/Triangle.js";

export const Renderer = R as typeof OGL.Renderer;
export const Program = P as typeof OGL.Program;
export const Mesh = M as typeof OGL.Mesh;
export const Triangle = T as typeof OGL.Triangle;
