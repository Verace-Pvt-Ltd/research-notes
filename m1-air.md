---
title: "M1 MacBook Air GPU power limits and cooldown calculator"
image: /m1-dashboard.png
---
# What does a GPU power limit change on an M1 MacBook Air?

When the GPU limit on our test MacBook Air went from **19.74 W to 10 W**, did the GPU immediately use half as much power? The setting alone can’t answer that. A limit sets a ceiling. A workload already drawing 4 W may never reach either ceiling.

[M1 OverClocking Lab](https://github.com/Krrish2004/M1-OverClocking-Lab) puts the live readings beside the controls. Krrish built this open-source macOS utility after modifying the cooling on his M1 Air. He wanted to see how quickly temperatures rose during a test and how long they took to settle afterward.

<video controls playsinline preload="metadata" width="100%" poster="m1-dashboard.png" aria-label="M1 OverClocking Lab dashboard, power profiles and GPU limit demonstration" src="m1-lab.mp4"></video>

[Watch the 46-second demo on YouTube](https://youtu.be/VxQJFwM2Ark) · [Download the macOS release](https://github.com/Krrish2004/M1-OverClocking-Lab/releases/tag/v0.1.0)

## What the recording shows

The GPU sequence uses live readings and restores the original 19.74 W limit. The Eco and Power scenes preview the controls. The recording uses automated navigation and shortens the installer wait. We haven’t verified any clock speed above stock or a performance gain.

## Compare two runs

Start with the default settings. Note the room temperature, power source and starting GPU temperature. Use the same workload for each run and give the machine time to return to its starting temperature between runs.

1. Record the workload’s completion time or throughput alongside the peak temperature.
2. Check the live GPU draw. If it stays below both limits, a change in the ceiling may have little effect.
3. Watch the first minute after the workload ends. How far does the temperature fall in 30 seconds? Two runs can share a peak and still cool at different rates.

<section id="cooldown" aria-labelledby="cool-title">
  <h2 id="cool-title">30-second cooldown calculator</h2>
  <p>Pick one sensor. Enter its reading when the workload ends and again 30 seconds later. The example uses fictional readings. Your values stay in this browser.</p>
  <fieldset><legend>Run A</legend>
    <label>At stop (°C)<input type="number" required min="-273.15" max="200" step="any" placeholder="80"></label>
    <label>After 30 s (°C)<input type="number" required min="-273.15" max="200" step="any" placeholder="65"></label>
  </fieldset>
  <fieldset><legend>Run B</legend>
    <label>At stop (°C)<input type="number" required min="-273.15" max="200" step="any" placeholder="80"></label>
    <label>After 30 s (°C)<input type="number" required min="-273.15" max="200" step="any" placeholder="71"></label>
  </fieldset>
  <button type="button">Load example</button>
  <output aria-live="polite"></output>
  <div>Compare runs with similar starting temperatures. A bigger drop alone doesn’t prove a cooling upgrade worked.</div>
  <a class="project" href="https://github.com/Krrish2004/M1-OverClocking-Lab">★ Star M1 OverClocking Lab on GitHub</a>
</section>
<script src="cooldown.js" defer></script>
<style>
#cooldown{margin:2em 0;padding:clamp(16px,4vw,32px);border-radius:26px;background:linear-gradient(#fff,#eef2f8);box-shadow:0 10px 30px #16375b18,inset 0 0 0 1px #d9e0ea;font-size:16px}
#cooldown h2{margin:0}
#cooldown fieldset{border:0;min-width:0;margin:12px 0;padding:0;display:flex;gap:12px}
#cooldown legend{font-weight:700;padding:0}
#cooldown label{flex:1;min-width:0;font-size:14px}
#cooldown input{display:block;width:100%;border:1px solid #b1bece;border-radius:10px;padding:9px;font:600 18px system-ui;box-shadow:inset 0 2px 5px #13284915}
#cooldown button{cursor:pointer;border:0;color:#004da4;background:transparent;font:inherit;text-decoration:underline}
#cooldown output{display:block;border-radius:14px;padding:14px;background:linear-gradient(#283345,#080c12);color:white;font-weight:600;text-align:center;margin:14px 0;font-variant-numeric:tabular-nums}
#cooldown .project{display:inline-block;margin-top:18px;background:linear-gradient(#0870dc,#003d9b);border-radius:24px;padding:9px 18px;color:white;font-weight:600;box-shadow:0 3px 6px #00387633}
</style>

You can use the menu bar monitor and the 60-second history without changing any power controls. The controls use private macOS interfaces and the driver can reject a request. Testing has focused on the M1 MacBook Air. The downloads are unnotarized, and the repository includes build instructions.

[Share your observations in the Verace forum](https://github.com/Verace-Pvt-Ltd/research-notes/discussions) · [More research notes](./)
