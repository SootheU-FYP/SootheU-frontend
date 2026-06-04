import * as Cubism from "./cubism/Framework/src/live2dcubismframework";

type Live2DManagerParams = {
  canvasParent: HTMLElement;
  modelPath: string;
};

export class Live2DManager {
  private canvasParent: HTMLElement;
  private modelPath: string;

  private canvas: HTMLCanvasElement | null = null;
  private gl: WebGLRenderingContext | null = null;

  private isInitialized: boolean = false;

  constructor({ canvasParent, modelPath }: Live2DManagerParams) {
    this.canvasParent = canvasParent;
    this.modelPath = modelPath;
  }

  init() {
    Cubism.CubismFramework.startUp();
    Cubism.CubismFramework.initialize();

    this.createCanvas();
    this.initGL();

    this.isInitialized = true;

    requestAnimationFrame(this.loop.bind(this));
  }

  private createCanvas() {
    this.canvas = document.createElement("canvas");
    this.canvas.width = this.canvasParent.clientWidth;
    this.canvas.height = this.canvasParent.clientHeight;

    this.canvasParent.appendChild(this.canvas);
  }

  private initGL() {
    if (!this.canvas) return;

    this.gl =
      this.canvas.getContext("webgl") ||
      this.canvas.getContext("experimental-webgl");

    if (!this.gl) {
      throw new Error("WebGL not supported");
    }
  }

  private loop() {
    if (!this.isInitialized || !this.gl) return;

    this.gl.clear(this.gl.COLOR_BUFFER_BIT);

    requestAnimationFrame(this.loop.bind(this));
  }

  setEmotion(motionName: string) {
    console.log("Emotion trigger:", motionName);
  }

  destroy() {
    if (this.canvas?.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }

    Cubism.CubismFramework.dispose();
    this.isInitialized = false;
  }
}