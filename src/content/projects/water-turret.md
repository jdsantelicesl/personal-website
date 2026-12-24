---
title: Water Turret
summary: A two-axis turret that tracks an ArUco target by camera and hits it with water from 1.5 m away.
when: Nov – Dec 2026
tech: [ROS 2, Raspberry Pi 5, Arduino, RealSense]
featured: true
order: 1
image: ./water-turret.jpg
imageAlt: "The finished water turret: a RealSense camera and nozzle on top of a black 3D-printed body"
links:
  site: https://jdsantelicesl.github.io/blastoise-website/
  code: https://github.com/rath-hy/water-turret
---

## Overview

A team project: a two-axis turret that finds an ArUco marker with a RealSense camera, aims and fires water to hit it from 1.5 m away.

## What I built

- The Arduino firmware that drives the servos, pump and valve.
- The ROS 2 serial bridge between the Raspberry Pi 5 and the Arduino.
- PID control for aiming.
- A firmware watchdog that stops the base and closes the valve if commands from the Pi stop arriving.
