---
# Required Fields
title: "Your Dataset Name"
category: "data"
shortDescription: "Brief description of what data this contains and its purpose"

# Authors/Contributors
authors:
  - "Principal Investigator"
  - "Lab/Team Name"

# Data License
license: "CC-BY"  # Options: MIT, GPL, Apache, CC-BY, Commercial, Academic Research License

# Dates
datePublished: "2024-01-15"
dateUpdated: "2024-01-15"

# Links
links:
  homepage: "https://www.janelia.org/..."
  github: ""  # If code is included
  documentation: "https://data-repository.com/docs"
  paper: "https://doi.org/..."

# Search Keywords
tags:
  - "neural recordings"
  - "imaging"
  - "behavior"
  - "drosophila"

# Dataset Specifications
specifications:
  - "Format: NWB, HDF5, CSV"
  - "Size: 500 GB"
  - "Subjects: 50 animals"
  - "Sessions: 200 recording sessions"
  - "Time period: 2020-2023"

# Image
image: "/images/your-dataset-slug.jpg"
---

# Dataset Description

Provide a comprehensive description of your dataset. What was measured? Under what conditions? What scientific questions can it help answer?

## Contents

### Data Structure
- **File format**: Neurodata Without Borders (NWB) 2.0
- **Total size**: ~500 GB
- **Number of files**: 200 individual session files

### What's Included
1. **Neural recordings**: Two-photon calcium imaging data
2. **Behavioral data**: Video recordings and extracted features
3. **Stimulus information**: Timing and parameters
4. **Metadata**: Experimental conditions, animal info, etc.

## Collection Methods

Describe how the data was collected:
- Equipment used
- Experimental protocol
- Quality control measures
- Any preprocessing applied

## Data Organization

```
dataset/
├── subject-01/
│   ├── session-2024-01-15/
│   │   ├── imaging_data.nwb
│   │   ├── behavior_video.mp4
│   │   └── metadata.json
│   └── session-2024-01-16/
├── subject-02/
└── README.txt
```

## Access & Download

### Download Options
- **Full dataset**: [Download link](https://data-repository.com/dataset)
- **Sample data**: [Small subset for testing](https://...)
- **Via API**: See documentation for programmatic access

### Requirements
- Storage: 500 GB free space
- Software: Python 3.8+ with NWB support recommended

## Usage Example

```python
import pynwb

# Load a session
with pynwb.NWBHDF5IO('session.nwb', 'r') as io:
    nwbfile = io.read()

    # Access imaging data
    imaging = nwbfile.acquisition['TwoPhotonSeries']

    # Access behavioral data
    behavior = nwbfile.behavior
```

## Related Publications

This dataset accompanies the following publication:

> Author et al. (2024). Paper Title. *Journal Name*, Volume(Issue), pages. DOI: ...

## Citation

If you use this dataset, please cite:

> Author et al. (2024). Dataset Name. Janelia Research Campus. DOI: ...

## Terms of Use

This data is released under CC-BY 4.0. You are free to:
- Share and redistribute
- Adapt and build upon the data

Please provide appropriate credit and indicate if changes were made.
