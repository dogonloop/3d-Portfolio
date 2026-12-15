/** Original dimensions and descriptions of illustrations in the older CMS posts. */
type Illustration = { width: number; height: number; alt?: string };
const art: Record<string, Illustration> = {
  "vzrpplsi6boj8ctlnenq.webp": { width: 1200, height: 600 },
  "latmbgsk3qik65o6pkd5.png": { width: 837, height: 396 },
  "zynlgldnlryroieg6dwz.png": { width: 591, height: 446, alt: "H.264 achieves higher video quality than MPEG-2 at the same bit rate." },
  "ipdezsngeucdhjhwa0l1.png": { width: 250, height: 139, alt: "AV1 logo" },
  "ddeiux9i4mmwh0tvska1.png": { width: 1045, height: 578 },
  "qiu6ehcqwccykyw2fqp5.png": { width: 898, height: 486, alt: "Five frames stored individually compared with storing one frame and the changes between frames." },
  "wyc8y0agr52nopsg4eje.png": { width: 878, height: 854, alt: "A group of pictures starts with a key frame followed by predicted and bidirectional frames." },
  "xzeist8magd66cekhgld.jpg": { width: 1024, height: 559 },
  "khz7vorkflgxcvgqrvqw.png": { width: 633, height: 354, alt: "Runner shown at 24, 60 and 120 frames per second." },
  "fzclrz8d5bsfqctqdyic.jpg": { width: 1124, height: 647, alt: "Memory layout of the luma and interleaved chroma planes in NV12." },
  "nddcbrmsrrsdaddyruu4.webp": { width: 862, height: 500, alt: "Color banding in a low bit depth gradient compared with smoother transitions at higher bit depth." },
  "t0qwfcrxwh7byqt4hpx6.jpg": { width: 1200, height: 600 },
  "sc18zp9nf1cyocuszuv8.png": { width: 5031, height: 3574, alt: "Architecture diagram of the parallel video transcoding pipeline." },
};

export function blogArt(src: string) {
  const image = art[src.split("?")[0].split("/").pop() ?? ""];
  if (!image) return undefined;
  if (!/^https:\/\/res\.cloudinary\.com\/dfikqcwon\/image\/upload\/v\d+\/portfolio_blogs\/[\w.-]+$/.test(src)) {
    return image;
  }
  const widths = [480, 768, 1080, 1440].filter((width) => width < image.width);
  if (!widths.length) return image;
  const variants = widths.map((width) =>
    src.replace("/upload/", "/upload/c_limit,w_" + width + ",q_auto,f_auto/") + " " + width + "w"
  );
  return {
    ...image,
    srcSet: [...variants, src + " " + image.width + "w"].join(", "),
    sizes: "(min-width: 900px) 820px, 94vw",
  };
}
