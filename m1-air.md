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

You can use the menu bar monitor and the 60-second history without changing any power controls. The controls use private macOS interfaces and the driver can reject a request. Testing has focused on the M1 MacBook Air. The downloads are unnotarized, and the repository includes build instructions.

[Share your observations in the Verace forum](https://github.com/Verace-Pvt-Ltd/research-notes/discussions) · [More research notes](./)
