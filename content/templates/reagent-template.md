---
# Required Fields
title: "Your Reagent Name"
category: "reagents"
shortDescription: "Brief description of the reagent and its primary use"

# Developers/Source
authors:
  - "Lead Scientist/Lab"
  - "Collaborating Institution"

# Availability
license: "Academic Research License"  # How it can be obtained

# Dates
datePublished: "2024-01-15"
dateUpdated: "2024-01-15"

# Links
links:
  homepage: "https://www.janelia.org/..."
  github: ""  # If plasmid/sequence info
  documentation: "https://protocols.io/..."
  paper: "https://doi.org/..."

# Keywords
tags:
  - "fluorescent protein"
  - "calcium indicator"
  - "genetic tool"
  - "optogenetics"

# Reagent Details
specifications:
  - "Type: Genetically encoded indicator"
  - "Excitation: 488 nm"
  - "Emission: 510 nm"
  - "Response time: <100 ms"
  - "Expression system: AAV, transgenic"

# Distribution
commercial: "Available from Addgene (Plasmid #12345)"
contactReference: "Janelia 2024-XXX"

# Image
image: "/images/your-reagent-slug.jpg"
---

# Description

Provide a detailed description of the reagent. What is it? What does it do? Why is it useful for research?

## Key Features

- **Feature 1**: High sensitivity to calcium changes
- **Feature 2**: Fast kinetics for temporal resolution
- **Feature 3**: Bright fluorescence for deep tissue imaging
- **Feature 4**: Compatible with multiple expression systems

## Applications

This reagent is suitable for:

1. **In vivo calcium imaging**: Monitor neural activity in behaving animals
2. **Cell culture studies**: Track signaling dynamics in real-time
3. **High-throughput screening**: Compatible with plate readers
4. **Multi-color imaging**: Can be combined with red indicators

## Technical Specifications

### Photophysical Properties
- Excitation peak: 488 nm
- Emission peak: 510 nm
- Quantum yield: 0.65
- Brightness: 45,000 M⁻¹cm⁻¹

### Kinetics
- Rise time (τ_on): 80 ms
- Decay time (τ_off): 150 ms
- Dynamic range (ΔF/F): 300%

### Expression
- Promoters tested: CMV, CAG, Syn, UAS
- Delivery methods: AAV, lentivirus, plasmid, transgenic

## How to Obtain

### For Academic Research
Contact Janelia Innovations Team:
- Email: innovation@janelia.hhmi.org
- Reference: Janelia 2024-XXX

### Commercial Source
Available from **Addgene**:
- Plasmid #12345: [Link](https://www.addgene.org/12345/)
- AAV prep: Available through Addgene AAV service

## Protocols

### Recommended Expression Protocol
1. Clone into expression vector of choice
2. Package into AAV serotype (we recommend AAV9 for CNS)
3. Inject or transduce target tissue
4. Allow 2-3 weeks for expression
5. Image with 488 nm excitation

### Imaging Settings
- Laser power: 10-20 mW at sample
- Frame rate: 10-30 Hz typical
- Binning: 2x2 for faster frame rates

## Tips for Success

- **Expression level**: Moderate expression works best (avoid overexpression)
- **Age of expression**: 2-4 weeks post-injection is optimal
- **Baseline fluorescence**: Record baseline before stimulation
- **Photo-stability**: Minimize exposure time between acquisitions

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Low expression | Increase titer or wait longer |
| Dim fluorescence | Check excitation wavelength, increase laser power |
| No response to stimulus | Verify indicator is responsive to your signal |

## Related Materials

- **Red indicator variant**: See [related tool]
- **Genetically encoded voltage indicator**: See [related tool]

## Citation

If you use this reagent, please cite:

> Author et al. (2024). Reagent Name: A description of the tool. *Nature Methods*, Volume(Issue), pages. DOI: ...

## Support

For technical questions:
- Email: reagent-support@janelia.hhmi.org
- Include "Reagent Name" in subject line
