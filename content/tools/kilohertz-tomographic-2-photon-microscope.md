---
# REQUIRED FIELDS
title: "Kilohertz Frame-Rate Tomographic 2-Photon Microscope (SLAP)"
category: "lab-tools"
shortDescription: "Revolutionary tomographic two-photon microscope capturing megapixel fields of view at over 1000 Hz within scattering tissue by scanning excitation lines at multiple angles with computational image recovery."

# AUTHOR/LAB INFORMATION
authors:
  - "Podgorski Lab"
  - "Janelia Experimental Technology"

# LICENSING
license: "Click-through License for Non-Commercial Construction"

# DATES
datePublished: "2018-06-28"
dateUpdated: "2018-06-28"

# LINKS
links:
  homepage: "https://www.janelia.org/open-science/kilohertz-frame-rate-tomographic-2-photon-microscope"
  paper: "https://www.janelia.org/publication/kilohertz-frame-rate-two-photon-tomography"
  documentation: "https://bit.ly/jSLAPmicroscope"

# TAGS
tags:
  - "two-photon-microscopy"
  - "SLAP-microscopy"
  - "high-speed-imaging"
  - "tomographic-imaging"
  - "computational-microscopy"
  - "neuronal-imaging"
  - "kilohertz-imaging"

# OPTIONAL FIELDS

# Patent information
patentStatus: "US Patent 10,830,701"

# Internal reference code
contactReference: "Janelia 2017-034"

# Commercial availability
commercial: "Click-through license available for non-commercial construction; Training workshops available"

image: "/images/kh.jpg"
---

# Resources

## Documentation & Design Files
Complete documentation, designs, and assembly instructions are available via click-through license at: https://bit.ly/jSLAPmicroscope

The documentation includes:
- Complete parts list and assembly instructions
- 3D PDF visualization of the complete system
- Computational solvers for image recovery
- Alignment and calibration protocols

## Training Workshops
Janelia hosts assembly, alignment, and training workshops for SLAP Microscope construction. Workshop dates are determined by demand. Contact innovation@janelia.hhmi.org for information about upcoming workshops.

## Licensing
A click-through license is available that allows construction of one SLAP Microscope under the licensee's supervision for non-commercial research purposes.

## Applications
The system has been successfully demonstrated for:
- In vivo glutamate imaging with iGluSnFR.A184V sensors
- Optical voltage recording at kilohertz rates
- 3D particle tracking in biological samples
- Brain motion tracking and compensation during imaging

## Compatible Sensors
Works with fluorescent sensors developed by the Looger, Schreiter, and Podgorski labs. Contact Kaspar Podgorski for information about optimal sensors for kilohertz-rate imaging.

# Overview

This patent-pending microscope advances conventional two-photon imaging by recording tomographic projections through scanning excitation lines within 2D sample planes at multiple angles, rather than collecting individual pixels. The SLAP (Scanned Line Angular Projection) Microscope captures megapixel fields of view at over 1000 Hz within scattering tissue, enabling observation of biological dynamics that were previously too fast to capture.

High-speed dynamics such as neuronal firing, synaptic activity, sample motion, or particle movement are recovered from tomographic measurements using computational solvers. The system retains the optical sectioning, imaging depth, and resolution benefits of traditional two-photon microscopes while dramatically increasing speed - achieving frame rates over 1000 Hz for fields of view greater than 250 µm in diameter.

The microscope uses an inexpensive, powerful femtosecond fiber laser fixed at 1030 nm wavelength, making it more cost-effective than traditional tunable laser systems while maintaining excellent performance for imaging with red-shifted fluorescent indicators.

## The Challenge

Conventional two-photon microscopy faces fundamental speed limitations:
- Pixel-by-pixel raster scanning is inherently slow for large fields of view
- Trade-off between field of view size and frame rate
- Difficulty capturing rapid biological events like action potentials or synaptic transmission
- High-speed neuronal dynamics occur faster than traditional imaging can resolve
- Sample motion and fast particle tracking require kilohertz frame rates

## The Solution

Key innovations include:
- **Tomographic line scanning**: Scans excitation lines at multiple angles instead of individual pixels
- **Computational image recovery**: Uses advanced solvers to reconstruct high-resolution images from tomographic projections
- **Random access imaging**: Selectively excites arbitrary patterns with constant frame rate regardless of number of targets
- **Fixed wavelength laser**: Uses 1030 nm femtosecond fiber laser for cost-effectiveness and high power
- **Motion tracking integration**: Provides submicron precision 3D position estimation at >1000 Hz

## Key Features

### Exceptional Speed and Coverage
Achieves frame rates exceeding 1000 Hz for megapixel fields of view greater than 250 µm diameter, enabling capture of rapid neuronal dynamics, synaptic activity, and particle movements within scattering tissue.

### Maintained Two-Photon Advantages
Retains all benefits of traditional two-photon microscopy including optical sectioning, deep imaging (>300 µm), and excellent resolution (<0.44 µm lateral, <1.62 µm axial) while dramatically increasing acquisition speed.

### Random Access Capability
Enables user-specified selective excitation of arbitrary patterns with constant frame rate regardless of the quantity of targets, ideal for tracking specific cells or regions of interest.

### Integrated Motion Tracking
Provides submicron precision 3D sample position estimation at kilohertz rates, allowing for motion compensation and tracking during high-speed imaging experiments.

### Cost-Effective Design
Uses an inexpensive, powerful femtosecond fiber laser at fixed 1030 nm wavelength instead of expensive tunable systems, reducing system cost while maintaining excellent performance.

## Technical Details

### Performance Characteristics
- **Frame rate**: >1000 Hz
- **Field of view**: >250 µm diameter (megapixel)
- **Imaging depth**: >300 µm in scattering tissue
- **Lateral resolution**: <0.44 µm FWHM
- **Axial resolution**: <1.62 µm FWHM
- **Excitation wavelength**: 1030 nm (fixed)
- **Projection angles**: 4 tomographic angles
- **Motion tracking precision**: Submicron 3D position estimation at >1000 Hz

### Optical Design
- Tomographic projection imaging with line scanning
- 4 angular projections per frame
- Optical sectioning maintained through two-photon excitation
- Compatible with standard two-photon fluorescent indicators

### Computational Components
- Includes computational solvers for image recovery from tomographic measurements
- Algorithms for extracting high-speed dynamics
- Motion compensation and tracking software
- 3D position estimation routines

### System Requirements
- Femtosecond fiber laser at 1030 nm
- High-speed detection system
- Computational hardware for real-time or near-real-time image reconstruction
- Custom optical assembly (detailed in documentation)

### Compatibility
- Works with red-shifted fluorescent sensors including iGluSnFR.A184V for glutamate imaging
- Compatible with voltage indicators for optical electrophysiology
- Suitable for various fluorescent particles and beads for tracking applications

## Applications

This technology is particularly well-suited for:

1. **High-speed neuronal imaging**: Capturing action potentials and synaptic transmission at kilohertz rates
2. **In vivo neurotransmitter imaging**: Real-time glutamate dynamics with iGluSnFR sensors
3. **Optical voltage recording**: Kilohertz-rate voltage imaging in neural tissue
4. **3D particle tracking**: High-speed tracking of particles, vesicles, or cells in 3D
5. **Motion compensation**: Brain motion tracking and compensation during in vivo experiments
6. **Large-field functional imaging**: Simultaneous observation of hundreds of neurons at high temporal resolution

## Availability

### Click-Through License
A click-through license is available via the documentation link (https://bit.ly/jSLAPmicroscope) that allows construction of one SLAP Microscope under the licensee's supervision for non-commercial research purposes.

### Training and Support
Janelia hosts assembly, alignment, and training workshops for researchers building SLAP microscopes. Workshop dates are determined by demand.

For information about:
- **Workshops**: Contact innovation@janelia.hhmi.org
- **Licensing**: Access documentation at https://bit.ly/jSLAPmicroscope
- **Commercial opportunities**: Contact innovation@janelia.hhmi.org
- **Reference**: Janelia 2017-034
- **Patent**: US Patent 10,830,701

## Documentation & Support

Complete resources include:
- Full parts list with supplier information
- Step-by-step assembly instructions
- 3D PDF visualization of complete system
- Optical alignment protocols
- Computational image recovery software
- Calibration procedures
- Example datasets and analysis code
- Training workshop materials (for workshop participants)

## Related Publications

> "Kilohertz frame-rate two-photon tomography." Podgorski Lab, June 28, 2018. Available at: https://www.janelia.org/publication/kilohertz-frame-rate-two-photon-tomography

The publication includes detailed technical specifications, validation experiments, and example applications demonstrating the capabilities of SLAP microscopy.

## Citation

If you use this technology in your research, please cite the primary publication and reference the patent:

> Podgorski Lab. (2018). "Kilohertz frame-rate two-photon tomography." Available at: https://www.janelia.org/publication/kilohertz-frame-rate-two-photon-tomography

Reference: US Patent 10,830,701

## Getting Started

### Installation
Complete documentation for building a SLAP microscope is available through the click-through license. The system uses commercially available components combined with custom optical assemblies detailed in the documentation.

### Basic Usage
The SLAP microscope operates by scanning excitation lines at multiple angles through the sample. Computational solvers reconstruct images from the tomographic projections. The documentation includes software for image recovery and analysis.

### Training
Consider attending a Janelia workshop for hands-on training in assembly, alignment, and operation. Contact innovation@janelia.hhmi.org for workshop schedules.

## Contact

For inquiries about licensing, workshops, technical details, or commercial availability:

**Mike Perham**
Director, Innovations and External Relations
Janelia Research Campus
Email: innovation@janelia.hhmi.org
Phone: 571.209.4000

**For Sensor Information:**
**Kaspar Podgorski**
Podgorski Lab
Janelia Research Campus
