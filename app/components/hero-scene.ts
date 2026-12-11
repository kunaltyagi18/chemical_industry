import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sceneWidth = 1672;
const sceneHeight = 941;
const mobileCrop = { left: 727, sourceWidth: 925, width: 720, artworkHeight: 732, height: 1280 };

// Crop positions of the four silhouettes in the original photograph, back to front.
const pieces = [
  { file: "flask", x: 1234, y: 80, width: 290, height: 455, drift: 50, tilt: 0.075, start: 0.045, end: 0.46 },
  { file: "jar", x: 823, y: 146, width: 263, height: 430, drift: -30, tilt: -0.08, start: 0.12, end: 0.58 },
  { file: "beaker", x: 1337, y: 538, width: 225, height: 254, drift: 35, tilt: 0.055, start: 0.24, end: 0.72 },
  { file: "powder", x: 775, y: 588, width: 432, height: 225, drift: -22, tilt: -0.045, start: 0.35, end: 0.88 },
] as const;

function loadImage(source: string) {
  const image = new Image();
  image.src = source;
  return image.decode().then(() => image);
}

export function setupHeroScene(hero: HTMLElement, compact: boolean) {
  const canvas = hero.querySelector<HTMLCanvasElement>(".hero-canvas");
  const context = canvas?.getContext("2d", { alpha: false });
  if (!canvas || !context) return;

  const width = compact ? mobileCrop.width : sceneWidth;
  const height = compact ? mobileCrop.height : sceneHeight;
  const scale = compact ? width / mobileCrop.sourceWidth : 1;
  const offsetX = compact ? -mobileCrop.left * scale : 0;
  const offsetY = compact ? height - mobileCrop.artworkHeight : 0;
  const header = compact ? document.querySelector<HTMLElement>(".site-header") : null;
  canvas.width = width;
  canvas.height = height;

  let disposed = false;
  let render: (() => void) | undefined;
  const position = { progress: 0 };
  const animation = gsap.to(position, {
    progress: 1,
    ease: "none",
    paused: true,
    onUpdate: () => render?.(),
  });
  const trigger = ScrollTrigger.create({
    trigger: hero,
    animation,
    start: () => header ? `top ${header.offsetHeight}px` : "top top",
    end: () => {
      const distance = compact
        ? gsap.utils.clamp(250, 390, hero.offsetHeight * 0.48)
        : gsap.utils.clamp(690, 1120, window.innerHeight * 1.24);
      return `+=${Math.round(distance)}`;
    },
    pin: true,
    scrub: compact ? 0.16 : 0.24,
    anticipatePin: 1,
    refreshPriority: 1,
  });

  // The poster remains visible until the full scene can be drawn, including on load failure.
  void Promise.all([
    loadImage(compact ? "/images/hero-lab-mobile-plate.webp" : "/images/hero-lab-plate.webp"),
    loadImage(compact ? "/images/hero-lab-mobile.webp" : "/images/hero-lab.webp"),
    ...pieces.map(({ file }) => loadImage(`/images/hero-lab-${file}.webp`)),
  ]).then(([plate, photograph, ...images]) => {
    if (disposed) return;

    render = () => {
      const { progress } = position;
      if (progress >= 0.99) {
        context.drawImage(photograph, 0, 0, width, height);
        return;
      }

      context.drawImage(plate, 0, 0, width, height);

      context.save();
      context.setTransform(scale, 0, 0, scale, offsetX, offsetY);
      pieces.forEach((piece, index) => {
        if (progress <= piece.start) return;

        const time = gsap.utils.clamp(0, 1, (progress - piece.start) / (piece.end - piece.start));
        const remaining = (1 - time) ** 2;
        const center = piece.x + piece.width / 2;
        const base = piece.y + piece.height;
        const shadow = context.createRadialGradient(0, 0, 0, 0, 0, 1);

        shadow.addColorStop(0, "rgba(8, 8, 7, 0.58)");
        shadow.addColorStop(1, "rgba(8, 8, 7, 0)");
        context.save();
        context.translate(center - piece.width * 0.12, base - 9);
        context.scale(piece.width * 0.66, piece.width * 0.1);
        context.globalAlpha = time ** 3;
        context.fillStyle = shadow;
        context.fillRect(-1, -1, 2, 2);
        context.restore();

        context.save();
        const lift = base + 54 + offsetY / scale;
        context.translate(center + piece.drift * remaining, base - lift * remaining);
        context.rotate(piece.tilt * remaining);
        const pieceScale = 1 - 0.1 * remaining;
        context.scale(pieceScale, pieceScale);
        context.drawImage(images[index], -piece.width / 2, -piece.height, piece.width, piece.height);
        context.restore();
      });
      context.restore();

      // Finish on the original photo so the real reflections and table shadows line up exactly.
      if (progress > 0.88) {
        context.save();
        context.globalAlpha = gsap.utils.clamp(0, 1, (progress - 0.88) / 0.11);
        context.drawImage(photograph, 0, 0, width, height);
        context.restore();
      }
    };

    render();
    canvas.dataset.ready = "true";
  }).catch(() => {
    if (disposed) return;
    trigger.kill();
    animation.kill();
    ScrollTrigger.refresh();
  });

  return () => {
    disposed = true;
    trigger.kill();
    animation.kill();
    delete canvas.dataset.ready;
  };
}
