import { describe, it, expect } from "vitest";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StraightenOutlinedIcon from "@mui/icons-material/StraightenOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import { groupTitle, iconFor } from "@/app/Common/Navbar/megaMenu/menuData";

describe("mega menu helpers", () => {
  it("groupTitle drops the word Rating", () => {
    expect(groupTitle("Pressure Rating")).toBe("By Pressure");
    expect(groupTitle("Size")).toBe("By Size");
  });

  it("iconFor picks gauge, ruler, or box", () => {
    expect(iconFor("Pressure Rating")).toBe(SpeedOutlinedIcon);
    expect(iconFor("Tube Size")).toBe(StraightenOutlinedIcon);
    expect(iconFor("Length")).toBe(StraightenOutlinedIcon);
    expect(iconFor("Material")).toBe(CategoryOutlinedIcon);
  });
});
