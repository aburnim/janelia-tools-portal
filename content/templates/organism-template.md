---
# Required Fields
title: "Organism Strain Name or Line Number"
category: "organisms"
shortDescription: "Brief description of the organism and its key genetic features"

# Developers
authors:
  - "Principal Investigator"
  - "Lab Name"

# Availability
license: "Academic Research License"

# Dates
datePublished: "2024-01-15"
dateUpdated: "2024-01-15"

# Links
links:
  homepage: "https://www.janelia.org/..."
  github: ""  # If sequences/plasmids available
  documentation: "https://flybase.org/..."  # Or WormBase, MGI, etc.
  paper: "https://doi.org/..."

# Keywords
tags:
  - "drosophila"
  - "transgenic"
  - "GAL4"
  - "behavioral analysis"

# Organism Details
specifications:
  - "Species: Drosophila melanogaster"
  - "Genetic background: w1118"
  - "Transgene: GAL4 under specific promoter"
  - "Chromosome: 2nd (attP40)"
  - "Expression pattern: Specific neuron population"

# Availability
commercial: "Available from Bloomington Drosophila Stock Center (BDSC #12345)"
contactReference: "Janelia 2024-XXX"

# Image
image: "/images/your-organism-slug.jpg"
---

# Description

Provide detailed information about this organism line. What makes it unique? What research applications is it designed for?

## Genetic Details

### Genotype
```
w[1118]; P{your-construct}attP40/+
```

### Transgene Components
- **Promoter**: 2.5 kb upstream region of gene X
- **Effector**: GAL4, QF, or other driver system
- **Reporter**: If applicable (e.g., GFP, RFP)
- **Insertion site**: attP40 (chromosome 2L)

### Expression Pattern
Describe where and when the transgene is expressed:
- Brain regions: Specific neuron types (e.g., MB neurons, PN)
- Developmental stages: Larval, pupal, adult
- Expression level: Strong, moderate, weak
- Specificity: Number of cells labeled

## Applications

This organism line is useful for:

1. **Neural circuit mapping**: Label specific neuron populations
2. **Behavioral experiments**: Manipulate activity to study behavior
3. **Optogenetics**: Express channelrhodopsin for light activation
4. **Calcium imaging**: Express GCaMP indicators to monitor activity

## Usage Recommendations

### Crossing Schemes
```
Parent 1: This GAL4 line
         ×
Parent 2: UAS-effector line
         ↓
F1: Express effector in specific neurons
```

### Controls
- **Genetic control**: Cross to UAS-empty or w1118
- **GAL80 repression**: Use tub-GAL80ts for temporal control
- **Split-GAL4**: Combine with other hemidrivers for refinement

## Husbandry

### Optimal Conditions
- Temperature: 25°C (or 18°C for lower expression)
- Food: Standard cornmeal medium
- Density: 20-30 flies per vial

### Generation Time
- Egg to adult: ~10 days at 25°C
- Recommended collection: 2-5 day old adults

## Validation Data

### Expression Pattern
- Confocal images showing expression in target neurons
- Co-labeling with known markers confirms identity
- Expression is stable across generations

### Behavioral Phenotypes
If applicable, describe any baseline behavioral characteristics:
- Normal locomotion
- Standard courtship behavior
- No obvious developmental defects

## How to Obtain

### Bloomington Drosophila Stock Center
- **Stock number**: BDSC #12345
- **Link**: [BDSC catalog](https://bdsc.indiana.edu/)

### Directly from Janelia
Contact for material transfer:
- Email: innovation@janelia.hhmi.org
- Reference: Janelia 2024-XXX

## Quality Control

Each stock is:
- Verified by PCR for transgene presence
- Checked for expression pattern by immunostaining
- Balanced or maintained as homozygous stable line

## Related Lines

- **Split-GAL4 version**: For refined expression (see [link])
- **QF driver version**: For orthogonal expression system
- **LexA version**: For intersectional experiments

## Citation

If you use this organism line, please cite:

> Author et al. (2024). Title describing the line. *Journal*, Volume(Issue), pages. DOI: ...

## Support

For questions about this line:
- Email: fly-support@janelia.hhmi.org
- Include stock number in subject

## Sequence Information

Full construct sequences available in supplementary materials or by request.
