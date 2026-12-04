/**
 * Each class keeps only its main god (and the hosts wearing that god's cloth) in
 * "Deity"; every other god has a category of their own.
 */
import { getClassFacts, getSaintsByClass } from "@/pages/api/classes";
import { pantheons } from "@/app/teogonia/pantheons";
import classes from "@/pages/api/data/classes.json";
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

// Apollo was listed as their deity, but the film's fallen angels serve Lucifer.
describe("fallen angels", () => {
  const fallen = classes.find((entry) => entry.id === "fallen-angels")!;

  it("have Lucifer as their deity, alone in the Deity category", () => {
    expect(getClassFacts(fallen)).toMatchObject({ deity: "Lucifer", groups: 4, schemes: 5 });
    expect(groups.find((group) => group.id === "apollo-fallen-angels")?.name).toBe("deity");
    expect(saintIds("apollo-fallen-angels")).toEqual(["283"]);
  });

  it("still list all five schemes, each serving Lucifer", () => {
    const listed = getSaintsByClass(fallen, fallen.id).data.flatMap((group) => group.saints);
    expect(listed).toHaveLength(5);
    expect(new Set(listed.map((saint) => saint.god?.name))).toEqual(new Set(["Lucifer"]));
  });

  it("leave Apollo's own angels with Apollo", () => {
    expect(classes.find((entry) => entry.id === "angels")?.god).toBe("28");
    expect(saints.find((saint) => saint.id === "779")?.god).toBe("28");
  });
});

describe("jewels", () => {
  const jewels = classes.find((entry) => entry.id === "jewels")!;
  const category = (id: string) => groups.find((group) => group.id === id)?.name;
  const rankOf = (id: string) => saints.find((saint) => saint.id === id)?.rank;

  it("have Garnet as Deity, not counted among the groups", () => {
    expect(category("garnet-vampire")).toBe("deity");
    expect(saintIds("garnet-vampire")).toEqual(["158"]);
    expect(rankOf("158")).toBe("9"); // god
    expect(getClassFacts(jewels)).toMatchObject({ deity: "Garnet", groups: 2 });
  });

  it("have Krest as the representative", () => {
    expect(category("garnet-jewels-leader")).toBe("representative");
    expect(saintIds("garnet-jewels-leader")).toEqual(["262"]);
    expect(rankOf("262")).toBe("31"); // representative
  });
});

describe("satellites", () => {
  it("list the Witch of the Moon (Hecate) right after the Captain", () => {
    const order = groups.filter((group) => group.class === "satellites").map((group) => group.id);
    expect(order).toEqual([
      "artemis-gods",
      "artemis-satellite-representative",
      "artemis-satellite-captain",
      "artemis-witch",
      "artemis-satellites",
    ]);
  });
});
