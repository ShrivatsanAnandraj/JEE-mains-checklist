// JEE Main 2027 — Complete Subject, Chapter & Topic Checklist Data
// Physics: 32 chapters (119 topics) | Chemistry: 26 chapters (142 topics) | Mathematics: 29 chapters (65 topics)
// Total: 87 chapters, 326 topics

window.SYLLABUS_DATA = {
  physics: {
    id: "physics",
    name: "Physics",
    totalChapters: 32,
    color: "#1f4e79",
    colorDark: "#143554",
    tint: "#e2ebf3",
    chapters: [
      {
        rank: 1,
        name: "Ray Optics",
        cls: "XII",
        weightage: "6.13%",
        topics: [
          { rank: 11, name: "Thin Lenses" },
          { rank: 13, name: "Prism & Dispersion" },
          { rank: 20, name: "Lens Combinations & Optical Systems" },
          { rank: 31, name: "Spherical Mirrors" },
          { rank: 57, name: "Refraction at Spherical Surfaces" },
          { rank: 59, name: "Refraction at Plane Surfaces" },
          { rank: 110, name: "Optical Instruments" },
          { rank: 119, name: "Total Internal Reflection" }
        ]
      },
      {
        rank: 2,
        name: "Electrostatics",
        cls: "XII",
        weightage: "6.00%",
        topics: [
          { rank: 6, name: "Electric Potential & Potential Energy" },
          { rank: 14, name: "Electric Field & Electric Field Lines" },
          { rank: 21, name: "Electric Dipole" },
          { rank: 42, name: "Electric Charge & Coulomb's Law" },
          { rank: 43, name: "Electric Flux & Gauss's Law" },
          { rank: 97, name: "Conductors in Electrostatics" }
        ]
      },
      {
        rank: 3,
        name: "Current Electricity",
        cls: "XII",
        weightage: "5.74%",
        topics: [
          { rank: 34, name: "Galvanometer, Ammeter & Voltmeter" },
          { rank: 35, name: "Resistor Networks" },
          { rank: 37, name: "Cells, EMF & Internal Resistance" },
          { rank: 49, name: "Bridge Circuits & Resistance Measurement" },
          { rank: 53, name: "Electrical Power, Heating & Appliances" },
          { rank: 54, name: "Resistance & Resistivity" },
          { rank: 117, name: "Current, Current Density & Microscopic Conduction" }
        ]
      },
      {
        rank: 4,
        name: "Units, Dimensions & Measurement",
        cls: "XI",
        weightage: "5.23%",
        topics: [
          { rank: 1, name: "Dimensions & Dimensional Analysis" },
          { rank: 9, name: "Errors & Uncertainty" },
          { rank: 84, name: "Physical Quantities & SI Units" },
          { rank: 107, name: "Significant Figures & Estimation" }
        ]
      },
      {
        rank: 5,
        name: "Rotational Motion",
        cls: "XI",
        weightage: "4.97%",
        topics: [
          { rank: 8, name: "Moment of Inertia" },
          { rank: 19, name: "Fixed-Axis Rotational Dynamics" },
          { rank: 27, name: "Angular Momentum" },
          { rank: 32, name: "Rolling Motion" }
        ]
      },
      {
        rank: 6,
        name: "Magnetic Effects of Current",
        cls: "XII",
        weightage: "4.45%",
        topics: [
          { rank: 12, name: "Force on Charges in Electric and Magnetic Fields" },
          { rank: 25, name: "Biot–Savart Law & Magnetic Field of Currents" },
          { rank: 48, name: "Ampere's Circuital Law & Symmetric Fields" },
          { rank: 82, name: "Magnetic Dipole, Current Loop & Torque" },
          { rank: 105, name: "Force on Current-Carrying Conductors" }
        ]
      },
      {
        rank: 7,
        name: "Mechanical Properties of Fluids",
        cls: "XI",
        weightage: "4.26%",
        topics: [
          { rank: 15, name: "Surface Tension & Surface Energy" },
          { rank: 23, name: "Viscosity & Real Fluid Flow" },
          { rank: 79, name: "Bernoulli's Equation" },
          { rank: 89, name: "Capillarity & Contact Angle" },
          { rank: 103, name: "Buoyancy & Flotation" }
        ]
      },
      {
        rank: 8,
        name: "Wave Optics",
        cls: "XII",
        weightage: "4.13%",
        topics: [
          { rank: 4, name: "Young's Double-Slit Experiment" },
          { rank: 52, name: "Diffraction of Light" },
          { rank: 55, name: "Polarisation of Light" },
          { rank: 77, name: "Interference of Light" }
        ]
      },
      {
        rank: 9,
        name: "Semiconductor Electronics",
        cls: "XII",
        weightage: "3.87%",
        topics: [
          { rank: 2, name: "Digital Electronics & Logic Gates" },
          { rank: 10, name: "p–n Junction Diode" }
        ]
      },
      {
        rank: 10,
        name: "Dual Nature of Radiation & Matter",
        cls: "XII",
        weightage: "3.55%",
        topics: [
          { rank: 5, name: "Photoelectric Effect" },
          { rank: 17, name: "Matter Waves & de Broglie Relation" },
          { rank: 81, name: "Photon Nature, Flux & Momentum" }
        ]
      },
      {
        rank: 11,
        name: "Thermodynamics",
        cls: "XI",
        weightage: "3.55%",
        topics: [
          { rank: 3, name: "Thermodynamic Processes" },
          { rank: 45, name: "First Law of Thermodynamics" },
          { rank: 76, name: "P–V Diagrams & Cyclic Processes" }
        ]
      },
      {
        rank: 12,
        name: "Electromagnetic Waves",
        cls: "XII",
        weightage: "3.29%",
        topics: [
          { rank: 29, name: "Propagation of Electromagnetic Waves" },
          { rank: 39, name: "Energy, Momentum & Radiation Pressure" },
          { rank: 50, name: "Generation & Nature of Electromagnetic Waves" },
          { rank: 61, name: "Maxwell's Ideas & Displacement Current" },
          { rank: 102, name: "Electromagnetic Spectrum" }
        ]
      },
      {
        rank: 13,
        name: "Kinetic Theory of Gases",
        cls: "XI",
        weightage: "3.16%",
        topics: [
          { rank: 38, name: "Ideal Gas Laws & Equation of State" },
          { rank: 56, name: "Specific Heats of Gases" },
          { rank: 90, name: "Kinetic Theory & Gas Pressure" },
          { rank: 95, name: "Mean Free Path & Molecular Collisions" },
          { rank: 101, name: "Mixture of Ideal Gases" }
        ]
      },
      {
        rank: 14,
        name: "Capacitance",
        cls: "XII",
        weightage: "3.03%",
        topics: [
          { rank: 24, name: "Dielectrics & Polarization" },
          { rank: 26, name: "RC Circuits" },
          { rank: 88, name: "Charge Redistribution & Switching" },
          { rank: 96, name: "Combination of Capacitors" },
          { rank: 111, name: "Energy, Force & Mechanical Coupling" }
        ]
      },
      {
        rank: 15,
        name: "Electromagnetic Induction",
        cls: "XII",
        weightage: "3.03%",
        topics: [
          { rank: 30, name: "Self Inductance & LR Circuits" },
          { rank: 33, name: "Motional EMF" },
          { rank: 36, name: "Magnetic Flux, Faraday's Law & Lenz's Law" },
          { rank: 94, name: "Mutual Inductance" }
        ]
      },
      {
        rank: 16,
        name: "Atomic Physics",
        cls: "XII",
        weightage: "2.97%",
        topics: [
          { rank: 7, name: "Bohr Model of Hydrogen-like Atoms" },
          { rank: 47, name: "Hydrogen Spectrum & Energy-Level Transitions" },
          { rank: 93, name: "Atomic Models & Rutherford Scattering" }
        ]
      },
      {
        rank: 17,
        name: "Alternating Current",
        cls: "XII",
        weightage: "2.84%",
        topics: [
          { rank: 60, name: "AC Power & Power Factor" },
          { rank: 62, name: "Series AC Circuits" },
          { rank: 75, name: "Series Resonance" },
          { rank: 80, name: "AC Waveforms, RMS & Phasors" }
        ]
      },
      {
        rank: 18,
        name: "Gravitation",
        cls: "XI",
        weightage: "2.65%",
        topics: [
          { rank: 40, name: "Satellites & Circular Orbits" },
          { rank: 66, name: "Escape & Launch" },
          { rank: 87, name: "Acceleration Due to Gravity" }
        ]
      },
      {
        rank: 19,
        name: "Work, Energy & Power",
        cls: "XI",
        weightage: "2.65%",
        topics: [
          { rank: 58, name: "Work Done by a Force" },
          { rank: 67, name: "Work-Energy Theorem" },
          { rank: 86, name: "Kinetic & Potential Energy" },
          { rank: 98, name: "Conservative Forces & Potential Energy" },
          { rank: 112, name: "Power" }
        ]
      },
      {
        rank: 20,
        name: "Laws of Motion",
        cls: "XI",
        weightage: "2.65%",
        topics: [
          { rank: 44, name: "Friction" },
          { rank: 85, name: "Connected Bodies & Pulley Systems" },
          { rank: 106, name: "Newton's Laws & Free-Body Diagrams" },
          { rank: 109, name: "Non-Inertial Frames & Pseudo Force" }
        ]
      },
      {
        rank: 21,
        name: "Nuclear Physics",
        cls: "XII",
        weightage: "2.52%",
        topics: [
          { rank: 28, name: "Mass Defect, Binding Energy & Stability" },
          { rank: 51, name: "Nuclear Reactions, Fission & Fusion" },
          { rank: 64, name: "Nuclear Structure & Properties" },
          { rank: 114, name: "Radioactivity" }
        ]
      },
      {
        rank: 22,
        name: "Mechanical Properties of Solids",
        cls: "XI",
        weightage: "2.45%",
        topics: [
          { rank: 22, name: "Elastic Moduli" },
          { rank: 73, name: "Extension of Wires & Rods" },
          { rank: 104, name: "Stress, Strain & Hooke's Law" }
        ]
      },
      {
        rank: 23,
        name: "Oscillations & Simple Harmonic Motion",
        cls: "XI",
        weightage: "2.39%",
        topics: [
          { rank: 41, name: "Phase, Kinematics & Graphs" },
          { rank: 78, name: "Spring–Mass Oscillators" },
          { rank: 91, name: "Simple Pendulum" },
          { rank: 118, name: "Energy in SHM" }
        ]
      },
      {
        rank: 24,
        name: "Motion in One Dimension",
        cls: "XI",
        weightage: "2.32%",
        topics: [
          { rank: 63, name: "Uniform & Uniformly Accelerated Motion" },
          { rank: 69, name: "Variable Acceleration" },
          { rank: 83, name: "Motion Under Gravity" },
          { rank: 100, name: "Graphs of Motion" }
        ]
      },
      {
        rank: 25,
        name: "Motion in Two Dimensions",
        cls: "XI",
        weightage: "2.06%",
        topics: [
          { rank: 16, name: "Projectile Motion" },
          { rank: 92, name: "Two-Dimensional Kinematics" }
        ]
      },
      {
        rank: 26,
        name: "Waves & Sound",
        cls: "XI",
        weightage: "2.00%",
        topics: [
          { rank: 65, name: "Organ Pipes & Resonance Columns" },
          { rank: 68, name: "Speed of Mechanical Waves" },
          { rank: 71, name: "Wave Motion & Progressive Waves" }
        ]
      },
      {
        rank: 27,
        name: "Circular Motion",
        cls: "XI",
        weightage: "1.81%",
        topics: [
          { rank: 46, name: "Vertical Circular Motion" },
          { rank: 99, name: "Circular Motion Kinematics" },
          { rank: 115, name: "Horizontal Circular Motion" }
        ]
      },
      {
        rank: 28,
        name: "Experimental Physics",
        cls: "XI+XII",
        weightage: "1.81%",
        topics: [
          { rank: 18, name: "Direct Measurement Instruments" },
          { rank: 116, name: "Optical Measurement Experiments" }
        ]
      },
      {
        rank: 29,
        name: "Thermal Properties of Matter",
        cls: "XI",
        weightage: "1.55%",
        topics: [
          { rank: 72, name: "Thermal Expansion" },
          { rank: 74, name: "Change of State & Latent Heat" }
        ]
      },
      {
        rank: 30,
        name: "Centre of Mass, Momentum & Collision",
        cls: "XI",
        weightage: "1.35%",
        topics: [
          { rank: 108, name: "Collisions in One Dimension" }
        ]
      },
      {
        rank: 31,
        name: "Magnetic Properties of Matter",
        cls: "XII",
        weightage: "0.97%",
        topics: [
          { rank: 70, name: "Bar Magnets & Magnetic Dipoles" },
          { rank: 113, name: "Magnetic Quantities & Fields in Matter" }
        ]
      }
    ]
  },

  chemistry: {
    id: "chemistry",
    name: "Chemistry",
    totalChapters: 26,
    color: "#0d7462",
    colorDark: "#085245",
    tint: "#dff0ec",
    chapters: [
      {
        rank: 1,
        name: "Coordination Compounds",
        cls: "XII",
        weightage: "7.40%",
        topics: [
          { rank: 4, name: "Magnetic Properties of Coordination Compounds" },
          { rank: 7, name: "Crystal Field Theory — Octahedral: Electronic Configuration & CFSE" },
          { rank: 29, name: "Fundamental Terminology & Werner's Theory" },
          { rank: 34, name: "Valence Bond Theory — Geometry & Hybridisation" },
          { rank: 63, name: "Colour & Electronic Transitions" },
          { rank: 98, name: "Applications of Coordination Compounds" },
          { rank: 107, name: "Ligand Field Strength & Spin State" },
          { rank: 117, name: "Crystal Field Theory — Tetrahedral Complexes" },
          { rank: 140, name: "Isomer Counting & Enumeration" }
        ]
      },
      {
        rank: 2,
        name: "General Organic Chemistry",
        cls: "XI",
        weightage: "6.60%",
        topics: [
          { rank: 14, name: "Bond Fission & Reaction Intermediates" },
          { rank: 20, name: "Electronic Effects & Conjugation" },
          { rank: 21, name: "Organic Structures & Classification" },
          { rank: 30, name: "IUPAC Nomenclature" },
          { rank: 40, name: "Acidity & Basicity" },
          { rank: 66, name: "Resonance & Resonance Stabilisation" },
          { rank: 101, name: "Aromaticity" }
        ]
      },
      {
        rank: 3,
        name: "d and f Block Elements",
        cls: "XII",
        weightage: "5.80%",
        topics: [
          { rank: 26, name: "First Transition Series — Atomic & Physical Property Trends" },
          { rank: 46, name: "Magnetic Properties of Free d-Block Atoms & Ions" },
          { rank: 60, name: "Manganese(VI/VII) — Manganate & Permanganate" },
          { rank: 78, name: "Oxidation States — Compound & Redox Consequences" },
          { rank: 86, name: "Chromium(VI) — Dichromate Oxidation & Equivalents" },
          { rank: 97, name: "Colour of d-Block Species" },
          { rank: 99, name: "Chromium(VI) — Chromate & Dichromate" },
          { rank: 114, name: "Catalytic Properties" },
          { rank: 134, name: "f-Block — Position & Electronic Configuration" }
        ]
      },
      {
        rank: 4,
        name: "Chemical Bonding",
        cls: "XI",
        weightage: "5.20%",
        topics: [
          { rank: 19, name: "Hybridisation Determination & Correlation" },
          { rank: 39, name: "Lone-Pair-Modified & Derived Molecular Shapes" },
          { rank: 58, name: "Bond Formation, Lewis Structures & Octet Rule" },
          { rank: 61, name: "Bond Polarity & Dipole Moment" },
          { rank: 123, name: "Bond Angle & Geometrical Distortion" },
          { rank: 124, name: "Molecular Orbital Theory — Comparative Species Analysis" }
        ]
      },
      {
        rank: 5,
        name: "Chemical Kinetics",
        cls: "XII",
        weightage: "4.70%",
        topics: [
          { rank: 2, name: "Integrated Rate Laws" },
          { rank: 9, name: "Arrhenius Equation & Activation Energy" },
          { rank: 82, name: "Rate Law & Order" },
          { rank: 126, name: "Rate of Reaction" },
          { rank: 129, name: "Reaction Mechanism" }
        ]
      },
      {
        rank: 6,
        name: "Structure of Atom",
        cls: "XI",
        weightage: "4.50%",
        topics: [
          { rank: 10, name: "Hydrogen Spectrum & Electronic Transitions" },
          { rank: 32, name: "Bohr's Model & Hydrogen-like Species" },
          { rank: 35, name: "Electromagnetic Radiation & Quantum Theory" },
          { rank: 57, name: "Electronic Configuration — Rules & Filling" },
          { rank: 102, name: "Dual Nature & Uncertainty" },
          { rank: 118, name: "Orbital Energies & Degeneracy" },
          { rank: 133, name: "Quantum Numbers" }
        ]
      },
      {
        rank: 7,
        name: "Hydrocarbons",
        cls: "XI",
        weightage: "5.00%",
        topics: [
          { rank: 8, name: "Aromatic Hydrocarbons - Electrophilic Aromatic Substitution" },
          { rank: 12, name: "Alkenes - Electrophilic Addition" },
          { rank: 25, name: "Alkanes & Cycloalkanes - Radical, Thermal & Ring Reactions" },
          { rank: 55, name: "Alkenes - Oxidation & Cleavage" },
          { rank: 69, name: "Aromatic Hydrocarbons - Side-Chain & Reduction Reactions" },
          { rank: 90, name: "Alkynes - Addition, Reduction & Oxidation" },
          { rank: 103, name: "Alkynes - Acetylide Chemistry" },
          { rank: 109, name: "Hydrocarbon Physical Properties & Stability" }
        ]
      },
      {
        rank: 8,
        name: "Electrochemistry",
        cls: "XII",
        weightage: "4.80%",
        topics: [
          { rank: 13, name: "Nernst Equation" },
          { rank: 43, name: "Conductance" },
          { rank: 59, name: "Standard Electrode Potentials" },
          { rank: 70, name: "Conductance Applications" },
          { rank: 72, name: "Electrochemical Thermodynamics" },
          { rank: 87, name: "Batteries & Fuel Cells" },
          { rank: 91, name: "Faraday's Laws & Electrolytic Calculations" }
        ]
      },
      {
        rank: 9,
        name: "Some Basic Concepts of Chemistry",
        cls: "XI",
        weightage: "4.70%",
        topics: [
          { rank: 3, name: "Core Stoichiometric Calculations" },
          { rank: 22, name: "Concentration Terms" },
          { rank: 50, name: "Mole Concept & Molar Mass" },
          { rank: 96, name: "Multi-Reaction & Gas-Phase Stoichiometry" },
          { rank: 105, name: "Chemical Composition & Formula Determination" },
          { rank: 131, name: "Solution Preparation & Non-reactive Mixing" }
        ]
      },
      {
        rank: 10,
        name: "Thermodynamics",
        cls: "XI",
        weightage: "4.60%",
        topics: [
          { rank: 6, name: "First Law, Heat & Work" },
          { rank: 37, name: "Gibbs Free Energy & Spontaneity" },
          { rank: 53, name: "Bond Enthalpy & Lattice Energetics" },
          { rank: 79, name: "Heat Capacity & Calorimetry" },
          { rank: 106, name: "Hess's Law & Enthalpy Cycles" },
          { rank: 132, name: "Thermochemical Equations & Enthalpy of Formation" },
          { rank: 138, name: "Enthalpy of Solution, Dilution & Neutralisation" }
        ]
      },
      {
        rank: 11,
        name: "Biomolecules",
        cls: "XII",
        weightage: "4.10%",
        topics: [
          { rank: 33, name: "Proteins - Peptide Bond, Structure & Denaturation" },
          { rank: 45, name: "Amino Acids - Structure & Acid-Base Behaviour" },
          { rank: 68, name: "Carbohydrates - Classification & Reducing Behaviour" },
          { rank: 80, name: "Disaccharides & Glycosidic Linkages" },
          { rank: 81, name: "Monosaccharides - Cyclic Structure, Anomers & Reactions" },
          { rank: 89, name: "Vitamins" },
          { rank: 94, name: "Nucleic Acids - Components & Structure" }
        ]
      },
      {
        rank: 12,
        name: "Practical Organic Chemistry",
        cls: "XI",
        weightage: "4.10%",
        topics: [
          { rank: 1, name: "Quantitative Elemental Analysis" },
          { rank: 5, name: "Purification & Separation Techniques" },
          { rank: 142, name: "Qualitative Elemental Analysis" }
        ]
      },
      {
        rank: 13,
        name: "Amines",
        cls: "XII",
        weightage: "4.20%",
        topics: [
          { rank: 15, name: "Preparation of Amines" },
          { rank: 31, name: "Aromatic Amines - Characteristic Ring Reactions & Protection" },
          { rank: 48, name: "Diazonium Salts - Replacement Reactions" },
          { rank: 49, name: "Identification & Distinction of Amines" },
          { rank: 56, name: "Diazonium Salts - Coupling & Synthetic Applications" },
          { rank: 119, name: "Basicity & Ammonium Salt Formation" }
        ]
      },
      {
        rank: 14,
        name: "Solutions",
        cls: "XII",
        weightage: "3.90%",
        topics: [
          { rank: 16, name: "Vapour Pressure & Raoult's Law" },
          { rank: 24, name: "Osmosis & Osmotic Pressure" },
          { rank: 36, name: "Colligative Properties" },
          { rank: 38, name: "Abnormal Molar Mass & van't Hoff Factor" },
          { rank: 76, name: "Solubility of Gases in Liquids" },
          { rank: 113, name: "Ideal & Non-Ideal Solutions" }
        ]
      },
      {
        rank: 15,
        name: "Periodicity of Properties",
        cls: "XI",
        weightage: "3.60%",
        topics: [
          { rank: 27, name: "Ionisation Enthalpy — Anomalies & Applications" },
          { rank: 41, name: "Ionisation Enthalpy — Fundamentals & Trends" },
          { rank: 73, name: "Atomic, Covalent, Metallic & van der Waals Radii" },
          { rank: 95, name: "Periodic Acid-Base Character of Oxides & Hydroxides" },
          { rank: 112, name: "Electropositive, Metallic & Non-Metallic Character" },
          { rank: 141, name: "Electronegativity" }
        ]
      },
      {
        rank: 16,
        name: "Aldehydes & Ketones",
        cls: "XII",
        weightage: "3.90%",
        topics: [
          { rank: 11, name: "Distinction Tests & Qualitative Identification" },
          { rank: 23, name: "Alpha-Carbon, Enolate & Aldol Chemistry" },
          { rank: 77, name: "Nucleophilic Addition & Condensation Reactions" },
          { rank: 88, name: "Carbonyl Reactions Without Alpha-Hydrogen" },
          { rank: 100, name: "Reduction & Deoxygenation" },
          { rank: 128, name: "Nucleophilic Addition - Mechanism & Reactivity" }
        ]
      },
      {
        rank: 17,
        name: "Haloalkanes & Haloarenes",
        cls: "XII",
        weightage: "3.50%",
        topics: [
          { rank: 54, name: "SN1 Mechanism" },
          { rank: 74, name: "Nucleophilic Substitution - Product Mapping" },
          { rank: 75, name: "SN1 vs SN2 - Mechanism Selection" },
          { rank: 116, name: "Classification, C-X Bond & Physical Properties" },
          { rank: 121, name: "Haloarenes - Structure & Nucleophilic Aromatic Substitution" },
          { rank: 122, name: "Organometallic Formation & Coupling" },
          { rank: 130, name: "Substitution-Elimination Competition" }
        ]
      },
      {
        rank: 18,
        name: "Chemical Equilibrium",
        cls: "XI",
        weightage: "2.70%",
        topics: [
          { rank: 17, name: "Equilibrium Composition" },
          { rank: 44, name: "Reaction Quotient & Gibbs Energy" },
          { rank: 83, name: "Equilibrium Constant Types & Interconversion" },
          { rank: 111, name: "Algebraic Manipulation of Equilibrium Constants" },
          { rank: 135, name: "Temperature Dependence of Equilibrium" },
          { rank: 137, name: "Le Chatelier's Principle" }
        ]
      },
      {
        rank: 19,
        name: "Alcohols, Phenols & Ethers",
        cls: "XII",
        weightage: "2.90%",
        topics: [
          { rank: 42, name: "Phenols - Named & Functional-Group Reactions" },
          { rank: 51, name: "Distinction Tests & Qualitative Identification" },
          { rank: 84, name: "Ethers - C-O Bond Cleavage & Aromatic Reactions" },
          { rank: 127, name: "Alcohols - Dehydration" },
          { rank: 139, name: "Classification, Structure & Physical Properties" }
        ]
      },
      {
        rank: 20,
        name: "p-Block (Group 15-18)",
        cls: "XII",
        weightage: "2.30%",
        topics: [
          { rank: 67, name: "Group 15 — Hydride Trends" },
          { rank: 115, name: "Group 17 — General Chemical Properties & Group Trends" },
          { rank: 120, name: "Nitrogen — First-Element Anomalous Behaviour" }
        ]
      },
      {
        rank: 21,
        name: "Practical Chemistry",
        cls: "XI+XII",
        weightage: "2.40%",
        topics: [
          { rank: 18, name: "Cation Analysis & Confirmatory Tests" },
          { rank: 28, name: "Anion Analysis & Confirmatory Tests" },
          { rank: 92, name: "Preliminary Examination & Dry Tests" }
        ]
      },
      {
        rank: 22,
        name: "Ionic Equilibrium",
        cls: "XI",
        weightage: "2.40%",
        topics: [
          { rank: 52, name: "Solubility Equilibrium" },
          { rank: 65, name: "Acid-Base pH Calculations" },
          { rank: 85, name: "Buffer Composition & Henderson–Hasselbalch" },
          { rank: 125, name: "Acid-Base Titration & Indicators" },
          { rank: 136, name: "Polyprotic & Amphiprotic Equilibria" }
        ]
      },
      {
        rank: 23,
        name: "p-Block (Group 13 & 14)",
        cls: "XI",
        weightage: "2.10%",
        topics: [
          { rank: 47, name: "Group 13 — General Physical Properties & Periodic Trends" },
          { rank: 93, name: "Group 14 — General Chemical Properties & Group Trends" }
        ]
      },
      {
        rank: 24,
        name: "Isomerism",
        cls: "XI",
        weightage: "2.00%",
        topics: [
          { rank: 62, name: "Isomer Enumeration & Counting" },
          { rank: 71, name: "Isomerism Foundations & Relationships" }
        ]
      },
      {
        rank: 25,
        name: "Redox Reactions",
        cls: "XI",
        weightage: "1.40%",
        topics: [
          { rank: 64, name: "Redox Stoichiometry" },
          { rank: 110, name: "Electron Transfer & Redox n-Factor" }
        ]
      },
      {
        rank: 26,
        name: "Carboxylic Acids & Derivatives",
        cls: "XII",
        weightage: "1.20%",
        topics: [
          { rank: 104, name: "Reduction, Decarboxylation & Alpha-Substitution" },
          { rank: 108, name: "Amides - Structure, Hydrolysis & Transformations" }
        ]
      }
    ]
  },

  mathematics: {
    id: "mathematics",
    name: "Mathematics",
    totalChapters: 29,
    color: "#b85319",
    colorDark: "#873b0f",
    tint: "#f5e8df",
    chapters: [
      {
        rank: 1,
        name: "Three-Dimensional Geometry",
        cls: "XII",
        weightage: "6.94%",
        topics: [
          { rank: 2, name: "Point, Projection & Reflection with a Line" },
          { rank: 12, name: "Relations Between Lines in Space" },
          { rank: 19, name: "Shortest Distance & Common Perpendicular" },
          { rank: 30, name: "Lines in Space: Equations & Construction" }
        ]
      },
      {
        rank: 2,
        name: "Sequences & Series",
        cls: "XI",
        weightage: "6.33%",
        topics: [
          { rank: 7, name: "Arithmetic Progression" },
          { rank: 26, name: "Geometric Progression" },
          { rank: 34, name: "Telescoping & Special Series" },
          { rank: 44, name: "Standard Summation & Sigma Notation" },
          { rank: 56, name: "Mixed AP–GP & Transformed Progressions" }
        ]
      },
      {
        rank: 3,
        name: "Differential Equations",
        cls: "XII",
        weightage: "5.71%",
        topics: [
          { rank: 1, name: "Linear Differential Equations" },
          { rank: 32, name: "Variable-Separable Equations" },
          { rank: 59, name: "Homogeneous Differential Equations" }
        ]
      },
      {
        rank: 4,
        name: "Vector Algebra",
        cls: "XII",
        weightage: "5.65%",
        topics: [
          { rank: 11, name: "Dot Product" },
          { rank: 24, name: "Vector Equations & Identities" },
          { rank: 41, name: "Cross Product" },
          { rank: 53, name: "Vector Addition & Scalar Multiplication" }
        ]
      },
      {
        rank: 5,
        name: "Definite Integration",
        cls: "XII",
        weightage: "5.35%",
        topics: [
          { rank: 4, name: "Evaluation of Definite Integrals" },
          { rank: 13, name: "Properties of Definite Integrals" },
          { rank: 62, name: "Variable Limits & Leibniz Rule" }
        ]
      },
      {
        rank: 6,
        name: "Functions",
        cls: "XI+XII",
        weightage: "5.23%",
        topics: [
          { rank: 21, name: "Functional Equations" },
          { rank: 25, name: "Domain of Functions" },
          { rank: 27, name: "Types of Functions & Mapping" },
          { rank: 61, name: "Greatest Integer, Fractional Part & Signum Functions" }
        ]
      },
      {
        rank: 7,
        name: "Probability",
        cls: "XI+XII",
        weightage: "4.42%",
        topics: [
          { rank: 20, name: "Classical & Combinatorial Probability" },
          { rank: 29, name: "Total Probability & Bayes' Theorem" },
          { rank: 39, name: "Random Variables & Probability Distributions" }
        ]
      },
      {
        rank: 8,
        name: "Permutation & Combination",
        cls: "XI",
        weightage: "4.23%",
        topics: [
          { rank: 17, name: "Linear Permutations & Word/Number Formation" },
          { rank: 58, name: "Combinations & Selections" },
          { rank: 64, name: "Geometric, Graph & Path Counting" }
        ]
      },
      {
        rank: 9,
        name: "Binomial Theorem",
        cls: "XI",
        weightage: "4.23%",
        topics: [
          { rank: 8, name: "Terms & Coefficients in Binomial Expansion" },
          { rank: 43, name: "Properties of Binomial Coefficients" },
          { rank: 49, name: "Binomial Summations" }
        ]
      },
      {
        rank: 10,
        name: "Straight Lines",
        cls: "XI",
        weightage: "4.13%",
        topics: [
          { rank: 31, name: "Coordinate Geometry of Triangle Centres" },
          { rank: 36, name: "Distance, Projection and Reflection" },
          { rank: 60, name: "Angles, Direction and Angle Bisectors" }
        ]
      },
      {
        rank: 11,
        name: "Quadratic Equations",
        cls: "XI",
        weightage: "4.00%",
        topics: [
          { rank: 18, name: "Roots & Coefficients" },
          { rank: 23, name: "Equations Reducible to Quadratic" },
          { rank: 55, name: "Location & Distribution of Roots" }
        ]
      },
      {
        rank: 12,
        name: "Matrices",
        cls: "XII",
        weightage: "3.87%",
        topics: [
          { rank: 15, name: "Adjoint of a Matrix" },
          { rank: 28, name: "Matrix Powers, Polynomials & Cayley–Hamilton" }
        ]
      },
      {
        rank: 13,
        name: "Area Under Curves",
        cls: "XII",
        weightage: "3.81%",
        topics: [
          { rank: 5, name: "Area involving Special Curves & Functions" },
          { rank: 9, name: "Area using Integration" }
        ]
      },
      {
        rank: 14,
        name: "Complex Numbers",
        cls: "XI",
        weightage: "3.74%",
        topics: [
          { rank: 35, name: "Complex Equations" },
          { rank: 48, name: "Maximum–Minimum in the Complex Plane" },
          { rank: 51, name: "Locus & Regions in the Complex Plane" }
        ]
      },
      {
        rank: 15,
        name: "Application of Derivatives",
        cls: "XII",
        weightage: "3.20%",
        topics: [
          { rank: 14, name: "Maxima & Minima" },
          { rank: 46, name: "Increasing & Decreasing Functions" }
        ]
      },
      {
        rank: 16,
        name: "Determinants",
        cls: "XII",
        weightage: "2.97%",
        topics: [
          { rank: 6, name: "System of Linear Equations" }
        ]
      },
      {
        rank: 17,
        name: "Sets & Relations",
        cls: "XI+XII",
        weightage: "2.84%",
        topics: [
          { rank: 33, name: "Properties of Relations" },
          { rank: 54, name: "Relation Fundamentals" }
        ]
      },
      {
        rank: 18,
        name: "Circle",
        cls: "XI",
        weightage: "2.77%",
        topics: [
          { rank: 38, name: "Equations and Representations of a Circle" },
          { rank: 42, name: "Line-Circle Intersection and Chords" }
        ]
      },
      {
        rank: 19,
        name: "Ellipse",
        cls: "XI",
        weightage: "2.52%",
        topics: [
          { rank: 16, name: "Standard Equation and Geometric Elements of an Ellipse" }
        ]
      },
      {
        rank: 20,
        name: "Statistics",
        cls: "XI",
        weightage: "2.45%",
        topics: [
          { rank: 3, name: "Measures of Dispersion" }
        ]
      },
      {
        rank: 21,
        name: "Limits",
        cls: "XI",
        weightage: "2.32%",
        topics: [
          { rank: 47, name: "Limits & Existence" },
          { rank: 65, name: "Advanced Limit Methods" }
        ]
      },
      {
        rank: 22,
        name: "Continuity & Differentiability",
        cls: "XII",
        weightage: "2.26%",
        topics: [
          { rank: 22, name: "Continuity at a Point" }
        ]
      },
      {
        rank: 23,
        name: "Hyperbola",
        cls: "XI",
        weightage: "2.00%",
        topics: [
          { rank: 10, name: "Standard Equation and Geometric Elements of a Hyperbola" }
        ]
      },
      {
        rank: 24,
        name: "Parabola",
        cls: "XI",
        weightage: "1.94%",
        topics: [
          { rank: 52, name: "Line-Parabola Intersection and Chords" },
          { rank: 57, name: "Focal Chords and Focal Properties" },
          { rank: 63, name: "Parametric Representation of a Parabola" }
        ]
      },
      {
        rank: 25,
        name: "Trigonometric Ratios & Identities",
        cls: "XI",
        weightage: "1.68%",
        topics: [
          { rank: 37, name: "Compound, Multiple & Submultiple Angles" }
        ]
      },
      {
        rank: 26,
        name: "Inverse Trigonometric Functions",
        cls: "XII",
        weightage: "1.61%",
        topics: [
          { rank: 50, name: "Equations, Inequalities & Solution Counts" }
        ]
      },
      {
        rank: 27,
        name: "Indefinite Integration",
        cls: "XII",
        weightage: "1.55%",
        topics: [
          { rank: 45, name: "Integration by Substitution" }
        ]
      },
      {
        rank: 28,
        name: "Trigonometric Equations",
        cls: "XI",
        weightage: "1.48%",
        topics: [
          { rank: 40, name: "General, Principal & Interval Solutions" }
        ]
      }
    ]
  }
};
