# My PC

The state of your PC at a glance: what is slowing it down, and a button to act on it. Brings together System, Network, Processes and Startup.

*Version française : [README.md](README.md)*

## Overview

An open case, drawn in pixels, lives with your measurements: the processor fan spins faster when it works, the memory sticks fill up, the disks show their space, packets run along the network port. Click a part to see its measurements.

Next to it, what matters, in plain words:

| What the app spots | What it offers |
|---|---|
| A program using the processor, or a maxed out processor | Close it, or see the list |
| Memory almost full | See what uses the most |
| A disk almost full | Open Windows storage |
| Too many programs at startup | Choose which to turn off |
| Windows in power saver mode | Change the mode |
| The antivirus or a Windows update at work | Wait |
| A PC too hot, a battery almost empty | What to do |
| A program started from an unusual folder | See it |
| A PC on for more than a week | Restart |
| Internet or the router down (if monitoring is ticked) | See the outages |

## The other pages

- **Measurements**: charts of the last 5 minutes (processor, memory, NVIDIA graphics card, Internet), to hover; each core, the disks, memory per program and details about the PC.
- **Programs**: everything that runs, grouped by name and explained in plain words. “Close” forces the program shut; the ones Windows cannot do without are protected.
- **NeoDex plugins**: what each plugin uses, and a button to stop it.
- **Startup**: the programs that start with Windows, to turn on or off.
- **Connection test**: the path from your PC to the game server (router, DNS, Internet, game) and a sentence that says where it gets stuck.
- **Outages**: your connection checked every 10 seconds, with a log to copy or save as a spreadsheet for your provider.
- **Saved Wi-Fi**: the networks this PC knows. A password is only read when you click “Show”, and hides when you change page.

## Your data

Nothing is sent or synced. Measurements stop when you leave the app. The outage log stays on this PC; the one from the old Network app is taken over at first launch.

On Linux, only the Overview, Measurements and Plugins pages are there.

## Install

In NeoDex: **NeoStore → My PC → Install**.

Building a plugin: see the [NeoDex SDK](https://github.com/NDesumeur/neodex-sdk).
