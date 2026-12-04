export interface Pantheon {
  labelKey: string;
  accent: string;
  groupIds: string[];
}

export const pantheons: Pantheon[] = [
  {
    labelKey: "teogoniaGreekOlympians",
    accent: "bg-blue-800",
    groupIds: [
      "zeus-gods",
      "zeus-gods-ares",
      "zeus-gods-hestia",
      "zeus-gods-hera",
      "zeus-gods-aphrodite",
      "zeus-gods-hephaestus",
      "zeus-gods-eileithyia",
      "zeus-gods-hebe",
      "zeus-gods-hades",
      "zeus-gods-demeter",
      "zeus-gods-poseidon",
      "zeus-gods-heracles",
      "zeus-gods-dionysus",
      "athena-gods",
      "poseidon-gods",
      "poseidon-gods-triton",
      "hades-gods",
      "hades-gods-persephone",
      "hades-pluton-facelessgods",
      "hades-brother-gods",
      "hades-dream-gods",
      "apollo-gods",
      "apollo-abel-gods",
      "apollo-golden-warriors-gods",
      "artemis-gods",
      "ares-gods",
      "ares-mars-gods",
      "ares-mars-heavenly-kings",
      "eris-gods",
      "eris-gods-ares",
      "eris-phantoms",
    ],
  },
  {
    labelKey: "teogoniaGreekTitansPrimordials",
    accent: "bg-emerald-800",
    groupIds: [
      "chronos-gods",
      "chronos-gods-kairos",
      "cronus-titans-1",
      "pontos-primordial-gods",
      "pontos-primordial-gods-gaia",
      "pontos-primordial-gods-uranus",
      "typhon-gods",
      "astraea-gods",
      "pallas-gods",
      "nemesis-gods",
    ],
  },
  {
    labelKey: "teogoniaNordicMythology",
    accent: "bg-indigo-800",
    groupIds: ["odin-gods", "odin-gods-loki", "odin-gods-freyin"],
  },
  {
    labelKey: "teogoniaEgyptianMythology",
    accent: "bg-amber-700",
    groupIds: ["ra-egyptian-gods", "ra-egyptian-gods-anubis", "ra-egyptian-gods-apophis"],
  },
  {
    labelKey: "teogoniaAztecMythology",
    accent: "bg-orange-800",
    groupIds: ["tezcatlipoca-gods", "tezcatlipoca-gods-quetzalcoatl"],
  },
  {
    labelKey: "teogoniaCelticArthurianLegend",
    accent: "bg-teal-800",
    groupIds: ["balor-gods", "balor-gods-lugh", "arthur-gladiators-king"],
  },
  {
    labelKey: "teogoniaMesopotamianMythology",
    accent: "bg-red-900",
    groupIds: ["apsu-anunnakis"],
  },
  {
    labelKey: "teogoniaOriginalDeities",
    accent: "bg-purple-800",
    groupIds: ["garnet-vampire", "bellatrix-gods", "lamech-gods", "hakuryu-gods", "apollo-fallen-angels"],
  },
];
