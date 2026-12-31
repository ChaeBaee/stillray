import * as core from "./engine.js";
const $ = (id) => document.getElementById(id),
  canvas = $("art"),
  ctx = canvas.getContext("2d"),
  status = $("status");
$("save").onclick = () => {
  const a = document.createElement("a");
  a.download = "Stillray.png";
  a.href = canvas.toDataURL();
  a.click();
};
let worker;
function render() {
  const angle = +$("sun").value,
    mirror = +$("mirror").value;
  $("angle").value = angle + "°";
  $("shine").value = mirror + "%";
  worker?.terminate();
  worker = new Worker("./worker.js", { type: "module" });
  status.textContent = "Rendering…";
  $("save").disabled = true;
  worker.onmessage = ({ data }) => {
    ctx.putImageData(data, 0, 0);
    status.textContent = "960 × 720 · 2 reflection bounces";
    $("save").disabled = false;
    worker.terminate();
  };
  worker.postMessage([$("palette").selectedIndex, angle, mirror / 100]);
}
for (const id of ["palette", "sun", "mirror"]) $(id).oninput = render;
$("reset").onclick = () => {
  $("palette").selectedIndex = 0;
  $("sun").value = -50;
  $("mirror").value = 40;
  render();
};
render();
