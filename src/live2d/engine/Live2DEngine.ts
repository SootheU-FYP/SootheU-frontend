import { CubismFramework, Option } from '@framework/live2dcubismframework';
import * as LAppDefine from './cubism/lappdefine';
import { LAppPal } from './cubism/lapppal';
import { LAppSubdelegate } from './cubism/lappsubdelegate';

export class Live2DEngine {
  private canvas: HTMLCanvasElement | null = null;
  private container: HTMLElement | null = null;
  private frameId = 0;
  private initialized = false;
  private pendingMotionGroup: string | null = null;
  private subdelegate: LAppSubdelegate | null = null;

  public init(container: HTMLElement): void {
    if (this.initialized || !container) {
      return;
    }

    this.container = container;
    this.canvas = document.createElement('canvas');
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.display = 'block';
    this.canvas.style.background = 'transparent';
    this.container.appendChild(this.canvas);

    const option = new Option();
    option.logFunction = LAppPal.printMessage;
    option.loggingLevel = LAppDefine.CubismLoggingLevel;

    CubismFramework.startUp(option);
    CubismFramework.initialize();

    this.subdelegate = new LAppSubdelegate();
    this.subdelegate.initialize(this.canvas);
    this.initialized = true;
    this.run();
  }

  public setEmotionMotion(group: string | null): void {
    if (!group) {
      return;
    }

    this.pendingMotionGroup = group;
    this.flushPendingMotion();
  }

  public destroy(): void {
    if (this.frameId) {
      cancelAnimationFrame(this.frameId);
      this.frameId = 0;
    }

    this.subdelegate?.release();
    this.subdelegate = null;

    CubismFramework.dispose();

    this.canvas?.remove();
    this.canvas = null;
    this.container = null;
    this.pendingMotionGroup = null;
    this.initialized = false;
  }

  private flushPendingMotion(): void {
    if (!this.pendingMotionGroup || !this.subdelegate) {
      return;
    }

    const didStart = this.subdelegate
      .getLive2DManager()
      .startMotionGroup(this.pendingMotionGroup);

    if (didStart) {
      this.pendingMotionGroup = null;
    }
  }

  private run(): void {
    const tick = (): void => {
      if (!this.initialized || !this.subdelegate) {
        return;
      }

      LAppPal.updateTime();
      this.subdelegate.update();
      this.flushPendingMotion();
      this.frameId = requestAnimationFrame(tick);
    };

    tick();
  }
}
