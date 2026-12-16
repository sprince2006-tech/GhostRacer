export const PALETTE = ["#e0412b", "#1e6fd9", "#2a9d5c", "#e8a317", "#7a4fd1", "#e46aa0"];

export const FINGERS = [
  { name: "left little", keys: "qaz", color: "#e0412b" },
  { name: "left ring", keys: "wsx", color: "#e8842b" },
  { name: "left middle", keys: "edc", color: "#c9a100" },
  { name: "left index", keys: "rfvtgb", color: "#2a9d5c" },
  { name: "right index", keys: "yhnujm", color: "#1e6fd9" },
  { name: "right middle", keys: "ik", color: "#5b5fd1" },
  { name: "right ring", keys: "ol", color: "#8a4fd1" },
  { name: "right little", keys: "p", color: "#d0558f" },
];

export function fingerFor(ch) {
  return FINGERS.find((f) => f.keys.includes(ch));
}