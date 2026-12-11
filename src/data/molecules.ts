import rawMolecules from "./molecules_3d.json";

export interface MoleculeEntry {
  id: string;
  name: string;
  formula: string;
  role: string;
  researchTopic: string;
  context: string;
  sdf: string;
}

export const MOLECULES: MoleculeEntry[] = [
  {
    id: "methylimidazole",
    name: "2-Methylimidazole",
    formula: "C4H6N2",
    role: "ZIF-8 MOF Organic Linker",
    researchTopic: "Porous Materials, MOFs & Nanocomposites",
    context:
      "Imidazolate bridging ligand forming water-stable ZIF-8 Metal-Organic Frameworks explored for selective adsorption, structural porosity, and visible-light photocatalysis.",
    sdf: rawMolecules.methylimidazole,
  },
  {
    id: "caffeine",
    name: "Caffeine",
    formula: "C8H10N4O2",
    role: "QSAR & ADMET ML Benchmark",
    researchTopic: "AI & Machine Learning for Chemistry",
    context:
      "Benchmark purine scaffold used in Python QSAR, aqueous solubility, and blood-brain barrier ML descriptor pipelines for structure-property prediction.",
    sdf: rawMolecules.caffeine,
  },
  {
    id: "acetaminophen",
    name: "Acetaminophen",
    formula: "C8H9NO2",
    role: "DFT, Docking & DMPK Probe",
    researchTopic: "Computational Chemistry & Drug Design",
    context:
      "Phenolic-amide probe molecule for DFT frontier-orbital reactivity descriptors, hydrogen-bond docking geometry, and preclinical DMPK metabolism analysis.",
    sdf: rawMolecules.acetaminophen,
  },
];
