---
layout: post
title: Cloud Pass — Mountain Motorcycle Game
subtitle: Interactive Three.js & WebGL mountain-pass riding game with volumetric clouds
gh-repo: hestayn/cloud-pass-game
gh-badge: [star, fork]
tags: [threejs, webgl, game, javascript, open-source]
---

An interactive browser-based 3D mountain-pass motorcycle driving game built with Three.js and custom GLSL shaders, adapting the procedural architecture and volumetric cloud pipeline of Meng To's *Cloud Pass* scene into a playable high-FPS riding experience.

**[Play Live in Browser (hestayn.github.io/cloud-pass)](/cloud-pass/)**

![Cloud Pass Mountain Motorcycle Game](/assets/img/cloud-pass-preview.jpg)

### Overview

**[Cloud Pass Game](https://github.com/hestayn/cloud-pass-game)** transforms a passive cinematic WebGL showcase into a controllable motorcycle ride across a winding mountain post road beneath cliffside palace roofs, stone curtain walls, karst ridges, and terraced mountain villages.

### Key Features

- **Winding Mountain Road & Riding Physics:** Multi-harmonic S-curve mountain road geometry paired with player-controlled throttle, disc braking with fork dive and stop-lamp glow, speed-dependent corner lean, 6-speed gearbox simulation, and 240 Hz spring-damper suspension over 3D slate roadstones.
- **Gravel Powerslides (`Space`):** Rear-wheel drift mechanics that leave persistent skidmarks on the slate surface while kicking up sunlit volumetric dust billows, 3D gravel chips, and flint sparks.
- **Live 3D & Frosted-Glass HUD:** Real-time updates on both the motorcycle's 3D handlebar instrument panel (`KM/H` and tachometer needle) and the on-screen HUD, including 5 dynamic sky presets (*Sunrise*, *Daylight*, *Sunset*, *Storm*, *Night*) and 3 chase camera modes.
- **WebGL Performance Optimizations:** Half-resolution bilinear volumetric cloud raymarching, jittered 5-tap motion blur and depth-of-field shaders, throttled cubemap reflection updates, and selectable quality presets (*Performans*, *Yüksek*, *Ultra 1080p*).

### Attribution & Credits

Based on the original **[Cloud Pass](https://threeui.com/cloud-pass)** interactive 3D scene, procedural world, and volumetric shader pipeline created by **[Meng To](https://github.com/MengTo)** for **[ThreeUI](https://threeui.com)** (MIT License), with *Red Heron* and *Lin* meshes generated via Tripo3D and CC0 materials from Poly Haven.

- **Play Online:** [hestayn.github.io/cloud-pass](https://hestayn.github.io/cloud-pass/)
- **Source Code:** [github.com/hestayn/cloud-pass-game](https://github.com/hestayn/cloud-pass-game)
- **Original Scene:** [threeui.com/cloud-pass](https://threeui.com/cloud-pass)
