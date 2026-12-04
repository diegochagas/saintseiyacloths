/**
 * Each class keeps only its main god (and the hosts wearing that god's cloth) in
 * "Deity"; every other god has a category of their own.
 */
import { getClassFacts } from "@/pages/api/classes";
import { pantheons } from "@/app/teogonia/pantheons";
import groups from "@/pages/api/data/groups.json";
import saints from "@/pages/api/data/saints.json";

const saintIds = (group: string) =>
  saints.filter((saint) => saint.group === group).map((saint) => saint.id);
const clothsOf = (group: string) =>
  new Set(saints.filter((saint) => saint.group === group).map((saint) => saint.cloth));

// [deity group, categories split out of it]
const SPLIT: [string, string[]][] = [
  ["eris-gods", ["ares"]],
  ["balor-gods", ["lugh"]],
  ["odin-gods", ["loki", "freyin"]],
  ["chronos-gods", ["kairos"]],
  ["tezcatlipoca-gods", ["quetzalcoatl"]],
  ["ra-egyptian-gods", ["anubis", "apophis"]],
  ["poseidon-gods", ["triton"]],
  ["hades-gods", ["persephone"]],
  ["pontos-primordial-gods", ["gaia", "uranus"]],
  [
    "zeus-gods",
    ["ares", "hestia", "hera", "aphrodite", "hephaestus", "eileithyia", "hebe", "hades", "demeter", "poseidon", "heracles", "dionysus"],
  ],
];

describe("deity categories", () => {
  it("no category is called Gods anymore", () => {
    const old = groups.filter((group) => ["gods", "godGiga", "olympians", "primordialGods"].includes(group.name));
    expect(old.map((group) => group.id)).toEqual([]);
  });

  it.each(SPLIT)("%s is the Deity and its other gods are split out", (deity, others) => {
    expect(groups.find((group) => group.id === deity)?.name).toBe("deity");
    others.forEach((god) => {
      const id = `${deity}-${god}`;
      expect(groups.find((group) => group.id === id)?.name).toBe(god);
      expect(saintIds(id).length).toBeGreaterThan(0);
    });
  });

  it("Dryads keep the three Eris schemes as Deity and move both Ares ones", () => {
    expect(saintIds("eris-gods")).toHaveLength(3);
    expect(clothsOf("eris-gods").size).toBe(1);
    expect(saintIds("eris-gods-ares")).toHaveLength(2);
  });

  it("split-out gods stay in the same Teogonia pantheon", () => {
    SPLIT.forEach(([deity, others]) => {
      const pantheon = pantheons.find((entry) => entry.groupIds.includes(deity));
      if (!pantheon) return;
      expect(pantheon.groupIds).toEqual(expect.arrayContaining(others.map((god) => `${deity}-${god}`)));
    });
  });

  it("the class profile does not count Deity among its groups", () => {
    const all = groups.filter((group) => group.class === "fairies").length;
    expect(getClassFacts({ id: "fairies", god: "492" }).groups).toBe(all - 1);
  });
});
