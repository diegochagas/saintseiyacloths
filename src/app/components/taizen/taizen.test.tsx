import { fireEvent, render } from "@testing-library/react";
import { IntlProvider } from "next-intl";
import { ReactElement } from "react";
import messages from "../../../../messages/en.json";
import ClassSpread from "./class-rail";
import Ficha from "./ficha";
import FightingSkills from "./fighting-skills";

const renderWithIntl = (ui: ReactElement) =>
  render(
    <IntlProvider locale="en" messages={messages}>
      {ui}
    </IntlProvider>,
  );

// Named fake: a full sheet, independent from the live profiles.csv.
const pegasusProfile = {
  character: "379",
  age: "13",
  ageNote: "",
  height: "1.65",
  weight: "53",
  birthday: "12-01",
  blood: "B",
  stats: "5,3,2,2,4",
  source: "taizen:41",
  portrait: "",
  portraitSource: "",
};

describe("Ficha", () => {
  it("shows the values of the sheet", () => {
    const { getByTestId } = renderWithIntl(<Ficha characterId="379" profile={pegasusProfile} />);
    const text = getByTestId("ficha").textContent;
    expect(text).toContain("13 years");
    expect(text).toContain("1.65 m");
    expect(text).toContain("December 1");
    expect(text).toContain("Japan");
  });

  it("shows Unknown on all eight rows when there is no sheet", () => {
    const { getAllByText } = renderWithIntl(<Ficha characterId="no-such-character" />);
    expect(getAllByText("Unknown")).toHaveLength(8);
  });

  it("adds the note to the age of a character who died", () => {
    const { getByTestId } = renderWithIntl(<Ficha characterId="11" profile={{ ...pegasusProfile, age: "14", ageNote: "atDeath" }} />);
    expect(getByTestId("ficha").textContent).toContain("14 years (at death)");
  });
});

describe("FightingSkills", () => {
  it("draws the radar and labels it with every value", () => {
    const { getByRole } = renderWithIntl(<FightingSkills stats={[5, 3, 2, 2, 4]} description="Fast punches." />);
    expect(getByRole("img").getAttribute("aria-label")).toBe(
      "Fighting skills: Punch 5/5, Kick 3/5, Weapon technique 2/5, Psychic blows 2/5, Throw 4/5",
    );
  });

  it("says Unknown and draws no radar without stats", () => {
    const { queryByRole, getByText } = renderWithIntl(<FightingSkills stats={[]} />);
    expect(queryByRole("img")).toBeNull();
    expect(getByText("Unknown")).toBeInTheDocument();
  });
});

describe("ClassSpread", () => {
  it("links every class and marks the active one", () => {
    const { getAllByRole } = renderWithIntl(<ClassSpread activeClass="specters">page</ClassSpread>);
    const active = getAllByRole("link").filter((link) => link.getAttribute("aria-current") === "true");
    expect(active.length).toBeGreaterThan(0);
    active.forEach((link) => expect(link).toHaveAttribute("href", "/classes?q=specters&p=1"));
  });

  it("calls onSelect with the class id when used as in-page tabs", () => {
    const onSelect = jest.fn();
    const { getAllByRole } = renderWithIntl(<ClassSpread activeClass="saints" onSelect={onSelect}>page</ClassSpread>);
    fireEvent.click(getAllByRole("button", { name: "Specters" })[0]);
    expect(onSelect).toHaveBeenCalledWith("specters");
  });
});
