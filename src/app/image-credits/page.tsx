import type { Metadata } from "next";
import { Box, Container, Typography } from "@mui/material";

// Attribution for the free-licence photos and videos used on the homepage.
// Creative Commons licences require credit; listing them here keeps the
// design clean while meeting that requirement.
export const metadata: Metadata = {
  title: "Image Credits | Hiflux UK",
  description: "Credits and licences for the photographs and video used on the Hiflux UK website.",
  robots: { index: false, follow: true },
};

const W = "https://commons.wikimedia.org/wiki/File:";
const CREDITS: { what: string; author: string; licence: string; url: string }[] = [
  { what: "CNC machining centre", author: "Graibeard", licence: "CC BY-SA 2.0", url: `${W}DeckelMaho-DMU50e-MachiningCenter.jpg` },
  { what: "High-pressure hydrogen tank", author: "Mariordo (Mario Roberto Durán Ortiz)", licence: "CC BY-SA 4.0", url: `${W}Toyota_Mirai_high-pressure_hydrogen_tank_SAO_2016_9036.jpg` },
  { what: "Precision calipers", author: "Gerardolagunes", licence: "CC BY-SA 4.0", url: `${W}Caliper_machinist_tool.jpg` },
  { what: "Hydrogen refuelling station, Ariake", author: "Syced", licence: "CC0", url: `${W}Hydrogen_recharging_station,_by_Iwatani_in_Ariake.jpg` },
  { what: "Coordinate measuring machine", author: "Turbonut", licence: "CC BY-SA 4.0", url: `${W}Example_of_a_Cylindrical_Coordinate_Measuring_Machine.jpg` },
  { what: "Machine shop", author: "NOIRLab/NSF/AURA/T. Slovinský", licence: "CC BY 4.0", url: `${W}NOIRLab_HQ_Machine_Shop_(6V6A0724-CC).jpg` },
  { what: "Laboratory gas cylinder", author: "Hey Paul from Sacramento, CA, USA", licence: "CC BY 2.0", url: `${W}Gas_Chromatography_Laboratory_-_(1).jpg` },
  { what: "Engineer at a milling machine", author: "Shadychiri", licence: "CC BY-SA 4.0", url: `${W}Lathe_machinist.jpg` },
  { what: "Palace of Westminster and Elizabeth Tower (HEA membership page)", author: "Domob", licence: "CC BY-SA 4.0", url: `${W}Palace_of_Westminster_and_Elizabeth_Tower_20250522.jpg` },
  { what: "Kittybrewster hydrogen fuelling station, Aberdeen", author: "Bill Harrison", licence: "CC BY-SA 2.0", url: `${W}Kittybrewster_hydrogen_fuelling_station_-_geograph.org.uk_-_5859415.jpg` },
  { what: "Hydrogen refuelling station, Jyväskylä", author: "Tiia Monto", licence: "CC BY 4.0", url: `${W}Hydrogen_station_in_Jyv%C3%A4skyl%C3%A4.jpg` },
  { what: "Video: CNC lathe", author: "Vandurit inserti", licence: "CC BY 3.0", url: `${W}CNC_lathe.webm` },
  { what: "Video: CNC milling", author: "NASA Scientific Visualization Studio", licence: "Public domain", url: `${W}Machining_NICER%E2%80%99s_Patches_(SVS14610_-_Machine_Shop_B-roll_Part_2_Slow_Motion).webm` },
  { what: "Video: engineers at work", author: "NASA Scientific Visualization Studio", licence: "Public domain", url: `${W}Roman%27s_Primary_Structure_-_B-Roll_Footage_(SVS14344_-_Building_5_PrimaryStructure).webm` },
  { what: "Video: hydrogen vehicle refuelling", author: "U.S. Department of Energy", licence: "Public domain", url: `${W}D.C._Hydrogen_Fuel_Station_Demonstration_Facility.webm` },
  { what: "Customer service", author: "Unsplash / Pexels", licence: "Free licence, no attribution required", url: "https://www.pexels.com/license/" },
];

export default function ImageCreditsPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
      <Typography component="h1" sx={{ fontWeight: 700, fontSize: { xs: "2rem", md: "2.6rem" } }}>
        Image credits
      </Typography>
      <Typography sx={{ mt: 1.5, color: "text.secondary" }}>
        Some photographs and video on this site are used under free licences. Product photography is HIFLUX&apos;s own.
      </Typography>
      <Box component="ul" sx={{ listStyle: "none", p: 0, mt: 4, borderTop: "1px solid rgba(15,40,70,0.1)" }}>
        {CREDITS.map((c) => (
          <Box component="li" key={c.what} sx={{ py: 1.5, borderBottom: "1px solid rgba(15,40,70,0.1)", display: "flex", flexWrap: "wrap", gap: 1, justifyContent: "space-between" }}>
            <Box component="span" sx={{ fontWeight: 600 }}>{c.what}</Box>
            <Box component="a" href={c.url} target="_blank" rel="noopener noreferrer" sx={{ color: "text.secondary" }}>
              {c.author}, {c.licence}
            </Box>
          </Box>
        ))}
      </Box>
    </Container>
  );
}
