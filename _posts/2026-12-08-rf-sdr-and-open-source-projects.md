---
layout: post
title: RF, SDR & Open-Source Projects
subtitle: Signal processing with RTL-SDR and native Linux desktop tools
tags: [sdr, rf, cpp, python, open-source]
---

A quick overview of some recent open-source projects on my [GitHub](https://github.com/hestayn):

- **[SDR Studio](https://github.com/hestayn/sdr-studio):** Experimental PyQt5 RTL-SDR receiver with live spectrum/waterfall visualization, wideband sweep, AM/WFM/NFM/USB/LSB/CW demodulation, and built-in CW, RTTY, APRS, and DTMF decoders.
- **[ADS-B Flight Tracker](https://github.com/hestayn/adsb_demod_decode):** Real-time 1090 MHz ADS-B demodulator and aircraft telemetry decoder written from scratch in Python and NumPy (CFAR thresholding, PPM demodulation, CRC-24 check, and CPR coordinate decoding) using an RTL-SDR V4.
- **[Plasma Nexus](https://github.com/hestayn/plasma-nexus):** Native C++17 and QtQuick OpenGL force-directed graph desktop and Obsidian command center built for KDE Plasma Activities (~28 MB RAM, 0% idle CPU).
