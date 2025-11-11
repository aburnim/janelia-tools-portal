---
# REQUIRED FIELDS
title: "MIMMS 2.2 (2024)"
category: "lab-tools"
shortDescription: "Latest version of the Modular In Vivo Multi-photon Microscope with updated components, redesigned detection arm, voice coil-based remote focusing, and integrated DMD-based opto-stimulation for cutting-edge two-photon imaging applications."

# AUTHOR/LAB INFORMATION
authors:
  - "Turner Lab"
  - "Janelia Experimental Technology"

# LICENSING
license: "Open Source"

# DATES
datePublished: "2024-01-01"
dateUpdated: "2024-01-01"

# LINKS
links:
  homepage: "https://www.janelia.org/open-science/mimms-22-2024"
  documentation: "http://bit.ly/jMIMMS20"

# TAGS
tags:
  - "two-photon-microscopy"
  - "TPLSM"
  - "in-vivo-imaging"
  - "modular-microscopy"
  - "open-source-hardware"
  - "neurobiology"
  - "opto-stimulation"

# OPTIONAL FIELDS

# Internal reference code
contactReference: "Janelia 2018-014"

# Commercial availability
commercial: "Open-source documentation available for commercial and non-commercial use"

image: "/images/mimms-2-2.jpg"
---

# Overview

MIMMS (Modular In vivo Multiphoton Microscopy System) is a modular platform for performing two‐photon laser scanning microscopy (TPLSM) optimized for in vivo applications. The system generally uses commercially available core parts for movement of the objective in the X‐, Y­‐, and Z­‐axis linear translation and X‐axis rotation for in vivo experiments.

The backbone of the design is a movable, raised optical breadboard, providing a large area for affixing optical equipment associated with the microscope. The raised design also provides space for additional testing equipment and allows the entire microscope system to be moved out of the way for 360° access to the working area. The microscope is designed with a modular approach to the components, with interchangeable systems for different laser scanning modalities, moving and fixed objective lens mounting, widefield conventional imaging, and high acceptance, non‐descanned fluorescence detection.

## The Solution

MIMMS 2.2 (2024) includes significant updates and improvements over previous versions:

**Version 2.2 (2024) Key Updates:**
- **Updated Bill of Materials**: Replaced obsolete or prohibitively expensive components
- **Redesigned detection arm module**: Accommodates new piezo-based objective scanners from PI and Thorlabs, with improved stiffness and stability for fast-z scanning
- **ROI RGG laser scanner redesign**: Complete redesign for ScannerMax galvos with miniature XY translation stages for precise laser beam alignment
- **Combined widefield and opto-stimulation**: Integrated modules at same port, freeing up space for second laser scanner and enabling widefield imaging with per-pixel illumination control
- **Custom electronics updates**: Redesigned mechanisms and updated CAD models for all custom electronics

**Version 2.1 (2020) Features:**
- Voice coil-based remote focusing (VC-RF) module (6-8 ms step & settle time, at least twice faster than piezo)
- DMD-projector-based Illumination module with PRO4500 projector
- Extended Bill of Materials including all custom-built electronics
- Complete documentation for custom power supply housings

**Version 2.0 (2018) Features:**
- Comprehensive Autodesk Inventor 3D CAD model
- Cost reduction of approximately $10,000
- New XYZ stages for improved stability and positional accuracy
- Streamlined components and design features

## Key Features

### Cutting-Edge Component Integration
Updated design accommodates the latest piezo-based objective scanners and incorporates voice coil-based remote focusing that is at least twice as fast as traditional piezo scanners, with 6-8 ms step and settle time.

### Dual-Purpose Optical Port
Combined widefield/1p-epifluorescence and DMD-based opto-stimulation modules at the same port, freeing up space for a second laser scanner module and enabling widefield imaging with per-pixel illumination intensity control.

### Enhanced Laser Scanning
Complete redesign of galvo-galvo submodule for ScannerMax galvos with added miniature XY translation stages for precise laser beam alignment, enabling more accurate and flexible scanning capabilities.

### Improved Mechanical Stability
Redesigned detection arm with improved stiffness and stability specifically optimized for fast-z scanning applications, ensuring consistent performance during high-speed imaging.

## Technical Details

### Core Components
- X, Y, and Z-axis linear translation capability with improved stability
- X-axis rotation for in vivo experiments
- Movable, raised optical breadboard design
- Voice coil-based remote focusing (VC-RF) module with 6-8 ms step & settle time
- Piezo-based objective scanners from PI and Thorlabs
- ScannerMax galvos with XY translation stages
- DMD-based opto-stimulation with PRO4500 projector
- Custom electronics including PMT controller and resonant mirror controller

### Performance Characteristics
- Extensible in vivo 2-photon microscopy system
- Full 360° access to specimen when moved
- Compatible with multiple laser scanning modalities
- Moving and fixed objective lens mounting options
- Widefield conventional imaging with per-pixel control
- High acceptance, non-descanned fluorescence detection
- Fast-z scanning capability with enhanced stability

### System Requirements
The system uses commercially available core parts where possible, with custom-designed components available as 3D CAD models for fabrication. Complete Bill of Materials includes all electronics and mechanical components.

## Applications

This technology is particularly well-suited for:

1. **Neurobiology imaging**: High-resolution imaging in highly scattering tissues including neural tissue
2. **Embryology studies**: In vivo developmental imaging
3. **Opto-stimulation experiments**: Combined imaging and targeted optical stimulation with per-pixel control
4. **Fast volumetric imaging**: Applications requiring rapid z-scanning with voice coil technology
5. **Multi-modal imaging**: Studies requiring widefield, two-photon, and optogenetic stimulation

## Availability

### Open Source Access
Open-source documentation is available for commercial and non-commercial use via the link to Flintbox. By accessing the free designs and materials information, users agree to acknowledge the Howard Hughes Medical Institute, Janelia Research Campus in publications and talks that incorporate results from use of the MIMMS.

### Design Files
Complete designs, documentation, and parts lists available at: http://bit.ly/jMIMMS20

### Earlier Versions
- MIMMS 1.0 (2016): https://www.janelia.org/node/46028
- Provides foundation for current modular design

For access to documentation and designs:
- **Contact**: Vasily Goncharov PhD, goncharovv@janelia.hhmi.org
- **Reference**: Janelia 2018-014
- **License type**: Open Source for commercial and non-commercial use

## Documentation & Support

Resources include:
- Comprehensive Autodesk Inventor 3D CAD models
- Complete Bill of Materials with updated components
- Custom electronics designs and PCB models
- Documentation and drawings for custom power supply housings
- Pictures and assembly instructions

## Getting Started

### Installation
The system is built from a combination of commercially available components and custom parts that can be fabricated from provided CAD files. The 2024 update ensures all components are currently available and cost-effective.

### Basic Usage
MIMMS 2.2 provides the most advanced and flexible platform for two-photon imaging with integrated opto-stimulation capabilities. The modular design allows researchers to configure the system for their specific experimental requirements, from basic two-photon imaging to complex multi-modal experiments.

## Contact

For inquiries about designs, documentation, or implementation:

**Vasily Goncharov PhD**
Engineering Manager
Email: goncharovv@janelia.hhmi.org

**General Contact:**
Janelia Research Campus
19700 Helix Drive, Ashburn, Virginia 20147
Phone: 571.209.4000
