---
# REQUIRED FIELDS
title: "PMT Controller and Power Supply"
category: "lab-tools"
shortDescription: "Advanced two-channel GaAsP PMT controller with low-noise design, independent voltage control, built-in trip detection, and safety features for high-performance microscopy systems including the 2-photon random access mesoscope."

# AUTHOR/LAB INFORMATION
authors:
  - "Svoboda Lab"
  - "Janelia Experimental Technology"

# LICENSING
license: "Open Source for Non-Commercial Use, Commercial License Available"

# DATES
datePublished: "2016-07-14"
dateUpdated: "2016-07-14"

# LINKS
links:
  homepage: "https://www.janelia.org/open-science/pmt-controller-and-power-supply"
  paper: "https://www.janelia.org/publication/large-field-view-two-photon-mesoscope-subcellular-resolution-vivo-imaging"
  documentation: "http://bit.ly/jPMTController"
  commercial: "https://www.thorlabs.com/newgrouppage9.cfm?objectgroup_id=10646"

# TAGS
tags:
  - "PMT-controller"
  - "GaAsP-PMT"
  - "two-photon-microscopy"
  - "mesoscope"
  - "low-noise-electronics"
  - "photomultiplier-tube"

# OPTIONAL FIELDS

# Internal reference code
contactReference: "Janelia 2017-017"

# Commercial availability
commercial: "Open-source designs available; Compatible mesoscope available from Thorlabs"

image: "/images/pmt_controller.jpg"
---

# Overview

The Janelia PMT Controller is an updated design for use in high-performance microscopy systems. It was designed and built to meet the needs of the new large field of view 2 photon random access mesoscope, also available via license or purchase.

The PMT Controller provides two channels of control for GaAsP Photo Multiplier Tubes. The low-noise design uses static logic, linear power supplies, and AC line filters. The control voltages are independently adjustable over their entire range via multi-turn controls, with the voltages displayed on the built-in meters. Each PMT can be switched on and off independently. A trip circuit is built-in to detect high PMT currents. Users can independently set trip levels and duration for each channel. A trip condition turns off both PMTs and can be reset via a front panel control. External control of high voltage and trip reset are also provided.

Engineers took care to eliminate switching noise in the controller, so only the panel meters use switching electronics. The trip detects circuits have some high-frequency noise filters (~30kHz), followed by a level comparator with an adjustable threshold, followed by an adjustable trip delay circuit. A trip detection occurs when the input signal reaches a particular threshold and lasts a certain duration. The two trip signals are OR'ed together to create a single trip event if either input satisfies the trip requirements. This, in turn, sets a latch to turn off the high voltage control and a trip indicator LED. The trip condition can be reset using the Trip Reset switch.

## The Solution

Key innovations include:
- **Low-noise design**: Static logic, linear power supplies, and AC line filters eliminate switching noise
- **Independent dual-channel control**: Two completely independent channels for controlling GaAsP PMTs
- **Built-in safety trip circuit**: Detects high PMT currents and automatically shuts down to prevent damage
- **Adjustable trip parameters**: Independent trip level and duration settings for each channel
- **Front panel controls and displays**: Multi-turn voltage controls with built-in meters for precise adjustment
- **External control interface**: Allows integration with automated imaging systems

## Key Features

### Dual Independent Channel Control
Provides two channels of control for GaAsP Photo Multiplier Tubes with independent voltage adjustment, on/off switching, and trip detection for maximum flexibility in multi-channel imaging.

### Low-Noise Electronics
Eliminates switching noise through use of static logic, linear power supplies, and AC line filters, with only the panel meters using switching electronics for minimal interference.

### Advanced Trip Protection
Built-in trip circuit with ~30kHz high-frequency noise filters, adjustable threshold comparator, and adjustable trip delay protects expensive PMTs from damage due to high currents.

### Precise Voltage Control
Multi-turn controls allow fine adjustment of control voltages over their entire range, with built-in voltage meters providing real-time feedback on settings.

## Technical Details

### Performance Characteristics
- **PMT Type**: GaAsP (Gallium Arsenide Phosphide) Photo Multiplier Tubes
- **Number of Channels**: 2 (dual-channel, independent control)
- **Noise Filter**: ~30kHz high-frequency noise filters
- **Power Supply Type**: Linear power supplies (low noise)
- **Logic Type**: Static logic (eliminates switching noise)
- **Control Type**: Multi-turn controls for precise voltage adjustment

### Safety Features
- Trip circuit with adjustable threshold and delay for each channel
- OR'ed trip signals create single trip event from either channel
- Automatic high voltage shutoff on trip condition
- Trip indicator LED for visual feedback
- Front panel trip reset control
- External trip reset interface

### Control Options
- Independent on/off switching for each PMT
- Common high voltage control
- Front panel multi-turn voltage controls
- Built-in voltage meters
- External control interface for high voltage
- External trip reset capability

### System Requirements
Compatible with high-performance microscopy systems, particularly designed for two-photon mesoscopes and other applications requiring GaAsP PMT detection.

## Applications

This technology is particularly well-suited for:

1. **Two-photon microscopy**: Optimized for large field of view 2-photon random access mesoscopes
2. **High-performance imaging**: Applications requiring low-noise PMT control
3. **In vivo imaging**: Subcellular resolution imaging in living specimens
4. **Multi-channel detection**: Experiments requiring independent control of two PMT channels

## Availability

### Open Source Design
Designs and documentation are available under a non-commercial, open-source license at Flintbox: http://bit.ly/jPMTController

### Commercial Licenses
Commercial licenses are also available for manufacturing and sale.

### Related Commercial System
The complementary large field of view 2 photon random access mesoscope is available for purchase through Thorlabs: https://www.thorlabs.com/newgrouppage9.cfm?objectgroup_id=10646

For academic institutions or commercial entities interested in using this technology:
- **Contact**: Michael Perham, innovation@janelia.hhmi.org
- **Phone**: 571-209-4362
- **Reference**: Janelia 2017-017
- **License type**: Open Source for Non-Commercial Use, Commercial License available

## Documentation & Support

Resources include:
- Complete electronics designs and schematics
- CAD models for custom electronics
- Bill of Materials
- Assembly instructions
- Integration guides for mesoscope systems

## Related Publications

> "A large field of view two-photon mesoscope with subcellular resolution for in vivo imaging." Svoboda Lab, July 14, 2016. Available at: https://www.janelia.org/publication/large-field-view-two-photon-mesoscope-subcellular-resolution-vivo-imaging

## Getting Started

### Installation
The PMT Controller can be built from the provided designs and schematics. All custom electronics designs and mechanical components are included in the documentation package available via Flintbox.

### Basic Usage
The controller provides straightforward front panel controls for voltage adjustment and on/off switching. The built-in trip protection automatically safeguards PMTs from damage. External control interfaces allow integration with automated imaging systems.

## Contact

For inquiries about designs, licensing, or commercial availability:

**Michael Perham**
Director, Innovations and External Relations
Janelia Research Campus
Email: innovation@janelia.hhmi.org
Phone: 571-209-4362
