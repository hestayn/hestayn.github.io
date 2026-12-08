---
layout: post
title: SDR Studio
subtitle: PyQt5 RTL-SDR receiver and multi-mode digital/analog decoder
gh-repo: hestayn/sdr-studio
gh-badge: [star, fork]
tags: [sdr, rf, dsp, python, open-source]
---

An experimental desktop RTL-SDR receiver and multi-mode signal decoder written in Python and PyQt5, combining live spectrum/waterfall visualization with analog demodulation and built-in digital protocol decoders.

### Overview

**[SDR Studio](https://github.com/hestayn/sdr-studio)** was built as an open-source hobby and educational tool for exploring unencrypted amateur radio, broadcast, and open telemetry signals with an RTL-SDR dongle on Linux.

### Main Features

- **Spectrum & Waterfall:** Real-time FFT spectrum analyzer, waterfall display, wideband frequency sweep mode, and automatic signal peak detection.
- **Demodulation:** AM, WFM, NFM, USB, LSB, and CW audio demodulation.
- **Built-in Decoders:** CW (Morse), RTTY, APRS / Packet, and DTMF — including an automatic mode-aware decoder option.
- **Extra Tools:** Antenna length calculator, quick band presets, basic analog TV frame viewer, and I/Q or WAV recording with bookmarks.

Source code is available on GitHub: [github.com/hestayn/sdr-studio](https://github.com/hestayn/sdr-studio).
