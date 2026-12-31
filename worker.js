import { scene } from "./engine.js";
onmessage = ({ data }) => {
  const sample = scene(...data),
    img = new ImageData(960, 720);
  for (let y = 0; y < 720; y++)
    for (let x = 0; x < 960; x++) {
      const rgb = sample((x - 480) / 1100, (360 - y) / 1100),
        i = 4 * (y * 960 + x);
      img.data.set(rgb, i);
      img.data[i + 3] = 255;
    }
  postMessage(img);
};
