// On-page console for devices without dev tools: add ?debug to the URL
if (new URLSearchParams(location.search).has("debug")) {
  const panel = document.createElement("div");
  panel.style.cssText =
    "position:fixed;bottom:0;left:0;right:0;height:40%;overflow:auto;z-index:9999;" +
    "background:rgba(0,0,0,.85);color:#0f0;font:11px monospace;padding:6px;" +
    "white-space:pre-wrap;word-break:break-all;user-select:text";
  const copyBtn = document.createElement("button");
  copyBtn.textContent = "Copy all";
  copyBtn.style.cssText = "position:fixed;bottom:40%;right:0;z-index:10000";
  copyBtn.onclick = () => navigator.clipboard.writeText(panel.innerText);
  document.body.append(panel, copyBtn);

  ["log", "warn", "error"].forEach((level) => {
    const original = console[level];
    console[level] = (...args) => {
      original.apply(console, args);
      const line = document.createElement("div");
      if (level === "error") line.style.color = "#f66";
      if (level === "warn") line.style.color = "#fc0";
      line.textContent = args.map((a) => (typeof a === "string" ? a : JSON.stringify(a))).join(" ");
      panel.appendChild(line);
      panel.scrollTop = panel.scrollHeight;
    };
  });
  window.addEventListener("error", (e) => console.error(e.message));
  window.addEventListener("unhandledrejection", (e) => console.error(String(e.reason)));
}
