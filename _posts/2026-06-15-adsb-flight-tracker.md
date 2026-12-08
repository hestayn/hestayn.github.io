---
layout: post
title: 1090 MHz ADS-B Demodulator & Flight Tracker
subtitle: Real-time aircraft telemetry receiver written from scratch in Python & NumPy
gh-repo: hestayn/adsb_demod_decode
gh-badge: [star, fork]
tags: [sdr, rf, dsp, python, open-source]
---

A real-time 1090 MHz ADS-B (Mode-S Extended Squitter) receiver and live aircraft radar tracker built from scratch in Python and NumPy using an RTL-SDR Blog V4 dongle, without relying on pre-built ADS-B decoder libraries.

### Signal Processing Pipeline

**[adsb_demod_decode](https://github.com/hestayn/adsb_demod_decode)** implements each stage of the RF reception and decoding chain step by step:

- **I/Q Envelope & CFAR:** Reads 8-bit raw I/Q samples at 2 MS/s, removes DC offset, computes magnitude envelope, and applies sliding-window CFAR normalization against varying noise floors.
- **Preamble, PPM & CRC-24:** Detects 8 μs Mode-S preambles, demodulates 112-bit PPM frames, and validates packets using the `0xFFF409` CRC-24 polynomial.
- **CPR Position Decoding & Live Map:** Parses aircraft callsign, barometric altitude, ground speed/heading, and odd/even CPR frames into WGS-84 coordinates displayed on a live map interface.

Source code is available on GitHub: [github.com/hestayn/adsb_demod_decode](https://github.com/hestayn/adsb_demod_decode).
