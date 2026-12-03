import type { BlogData } from "../../components/BlogPost";

// Rewritten 30 Nov 2026 from "HiFlux_Chemical_Process_Filter_Specification_Guide.docx"
// (problem-led version). Same URL as the 3 Nov original. The doc's product examples
// (Micro-line 1050 SS, TP/TWP bag filters) belong to HiFlux Filtration A/S, a separate
// Danish company whose filters this site does not sell, so those examples and the
// "where HiFlux filters come from" section were left out. The five problems are
// illustrative scenarios, not customer case studies.
const IMG = "https://pblol2.blob.core.windows.net/hiflux/Blogs";
const W = 1600;
const H = 900;

export const post: BlogData = {
  slug: "how-to-specify-chemical-process-filtration",
  title:
    "How to Specify Filters for Chemical Process Duty: Materials, Seals, Safety and Documentation",
  seoTitle: "Chemical Process Filters: Specification, Materials, Safety | Hiflux",
  metaDescription:
    "How to specify chemical process filters: five common problems with materials, seals, differential pressure, ferrous fines and ATEX paperwork, and how to solve them.",
  date: "November 30, 2026",
  category: "Filtration",
  heroImage: "https://pblol2.blob.core.windows.net/hiflux/News/covers/how-to-specify-chemical-process-filtration.jpg",
  excerpt:
    "Specifying a chemical process filter is a risk decision, not a connection-size decision. A filter that is compatible on paper can still fail in service if one seal, bag or instrument was never checked against the real chemistry, the real transients or the real hazardous-area rules.",
  tags: [
    "Chemical Process Filter",
    "Filter Specification",
    "Bag Filter Differential Pressure",
    "Magnetic Filter",
    "ATEX",
    "SIL",
    "Elastomer Compatibility",
  ],
  sections: [
    {
      heading: null,
      body: `This guide works through five problems that process, mechanical and E&I engineers meet when specifying filters. For each it explains why the problem happens and what to specify. It ends with a sealing guide, a filter-type guide, an evidence-pack checklist and a FAQ.`,
    },
    {
      heading: "Key takeaways",
      body: `• Compatibility is a whole-assembly question. Check the housing, element, bag, seals and instruments, each against the fluid and the temperature, not just the housing alloy.
• Bag filters tolerate only low differential pressure, often in the region of 1 bar. Use the maker's stated limit and set service points well below it.
• Specify for transients, not only steady state: pump trips, valve closures, thermal shocks and cleaning cycles.
• A magnetic stage captures only magnetic particles. It supplements the filter, and it can take a lot of the load off the main element when ferrous fines are present.
• State the ATEX zone, gas or dust group and temperature class at specification, and gather SIL evidence early if instruments sit in a safety function.
• Ask for the evidence pack at purchase order, not at handover.`,
    },
    {
      heading: "What makes chemical process filtration a risk decision?",
      body: `In chemical duty the filter is part of the pressure boundary and the wetted path. If a seal swells, a bag softens, an element collapses, or a certificate doesn't match the installed equipment, the consequences range from nuisance trips and leaks to corrosion failures and compliance problems.
Getting the specification right means answering five questions in order: what touches the fluid, what the pressure and temperature really do, what must be removed, what safety rules apply, and what evidence you will need.`,
    },
    {
      heading: "Problem 1: the housing is compatible, but a bag or seal fails within weeks",
      body: `The scenario (illustrative). A filter housing in stainless steel passes the compatibility check against a process fluid. Weeks later a bag has softened, or a seal has swollen, and the filter leaks or bypasses.
Why it happens. Chemical compatibility is a property of the whole assembly. The headline alloy is only one wetted part. Each bag medium, seal and element has its own chemical resistance and its own temperature limit, and excursions, cleaning-in-place chemicals and additives can attack parts that the normal duty doesn't.
What to specify. Ask for the wetted-parts list, and check every part against the fluid, its concentration and the full temperature range, including start-up and cleaning. For the metals and seals, the list below gives general starting points. Confirm every choice against chemical resistance data for your own conditions.
• 316 stainless steel — the default for many duties. Check chloride content, acid concentration and temperature.
• 904L stainless steel — improves resistance in chloride-rich and acid environments. Check concentration, temperature and pressure.
• Hastelloy nickel alloys — typically chosen for aggressive, mixed or oxidising chemistries where pitting and crevice corrosion risk is high. Check concentration, temperature and pressure.
• NBR — suits general oils and hydrocarbons. Check temperature and additives.
• EPDM — suits water-based services, steam and selected chemicals, but generally not hydrocarbons. Check for any oils or solvents in the stream.
• FKM — broad chemical resistance, with temperature performance that depends on the compound. Check the exact compound against the chemistry.
• PTFE and PTFE-based seals — wide chemical compatibility and low swell. Check cold flow and compression.
A good datasheet lists a material and a temperature limit for every wetted part, not just the housing. That is what a whole-assembly check needs, so ask for it for any filter you specify.`,
      image: {
        src: `${IMG}/whole-assembly-compatibility.jpg`,
        alt: "Wetted parts of a process filter, each checked against fluid and temperature",
        width: W,
        height: H,
      },
    },
    {
      heading: "Problem 2: a bag filter bypasses or collapses after a pump trip",
      body: `The scenario (illustrative). A bag filter runs well for months. After a pump trip and restart, the differential pressure spikes, and the bag bypasses or collapses.
Why it happens. Bags have a low differential pressure limit. Transients such as pump trips, valve slams and thermal shocks change both the pressure across the element and the compression on the seals, so a design that suits steady state can fail on an event. The same applies to housings, closures and instruments.
What to specify. Define the pressure and temperature envelope early:
• Pressures: normal operating, maximum allowable working pressure, differential pressure across the element clean and loaded, and transient spikes.
• Temperatures: normal operating, start-up, cleaning cycles, and the rate of thermal cycling.
• Instruments: fit differential pressure instrumentation with a clean reference and an alarm set well below the element's limit, so changeout is planned.
• Evidence: ask for the test standard, method, pressure, duration, acceptance criteria and scope of parts tested, and ask to see the records.
In most bag filters a stainless support basket carries the bag and gives it its mechanical strength against differential pressure. The bag's stated limit is a design input: set the service point and the alarm well below it, and check that the limit still holds at your highest process and cleaning temperatures.`,
      image: {
        src: `${IMG}/pump-trip-differential-pressure.jpg`,
        alt: "Differential pressure spike during a pump trip compared with a bag filter limit",
        width: W,
        height: H,
      },
    },
    {
      heading: "Problem 3: particles pass through, or the element blinds quickly",
      body: `The scenario (illustrative). A filter is specified to a micron rating, but fines pass through, or the element blinds in days.
Why it happens. A nominal label doesn't describe what the element actually removes, and loading depends on more than size.
• Size and distribution: define the D90 and the tail. Absolute and nominal ratings are not interchangeable, so ask for the test method and the efficiency at the target size.
• Shape and hardness: flakes, fibres and angular shards load and blind elements differently from rounded beads.
• Concentration and loading: start-up slugs, batch carry-over or a steady stream of fines decide the element area and dirt-holding capacity you need.
• Ferrous content: if fines are magnetic, add a magnetic stage upstream (see problem 4).
What to specify. Stage the filtration, with a coarse stage first and a finer stage second, rather than one tight stage. A strainer element in the 25 to 1000 micron range ahead of a fine bag or cartridge stage is a common arrangement. Size for the particulate load, not just the flow. Our guide to [filtration for high-viscosity fluids](/news/industrial-filtration-high-viscosity-fluids) explains staging in more detail.`,
    },
    {
      heading: "Problem 4: ferrous fines load the filter and wear pumps and valves",
      body: `The scenario (illustrative). A process stream carries wear debris and iron fines. The main element loads quickly, differential pressure climbs, and downstream pumps and valves wear.
Why it happens. Ferrous particles from pipework, pumps and equipment wear arrive continuously, and they are often fine enough to blind an element. A magnetic stage captures them before they reach it.
What to specify. Use magnetic capture to supplement the filter, never to replace it. It captures only magnetic particles. Place it upstream of the primary element, size it for the line and the flow, and plan access for cleaning before it saturates. Magnets have a maximum operating temperature, so check it against your process temperature.
Magnetic capture is available both as a separate stage and as a magnetic insert inside a strainer or bag filter housing. Either way, measure differential pressure across each stage so you can see which one is loading.`,
      image: {
        src: `${IMG}/staged-filtration-magnetic-stage.jpg`,
        alt: "Magnetic stage ahead of a strainer and bag filter",
        width: W,
        height: H,
      },
    },
    {
      heading: "Problem 5: ATEX, SIL and documentation requirements arrive too late",
      body: `The scenario (illustrative). A filter is installed in a hazardous area, and at factory acceptance the certificates don't match the installed configuration, or the safety-system evidence for the pressure transmitters is missing.
Why it happens. Hazardous-area and functional-safety requirements are easy to treat as paperwork to collect at handover. They have to be designed in.
• ATEX: define the zone, the gas or dust group and the temperature class at specification. Evaluate ignition sources, including static charging and hot surfaces. Make sure the certification matches the actual equipment and the location category.
• SIL: SIL, under IEC 61508 and IEC 61511, applies to safety instrumented functions. If pressure or differential pressure transmitters on the filter provide trips or interlocks, gather their reliability data, proof test intervals and verification evidence early.
• Documentation: build the evidence pack into the purchase order.
The evidence pack to request:
• Datasheets with rated pressure and temperature — confirms the design envelope.
• Material certificates for all wetted parts — supports compatibility and audit.
• Seal compound identification and compatibility notes — shows the seals were checked against the chemistry.
• Pressure test records, with method and acceptance criteria — shows tested at rating, not assumed.
• ATEX certificates and installation conditions, where applicable — matches certification to the installed equipment.
• SIL data and verification support, if instruments are in a safety function — supports the claimed safety performance.
• Inspection and test records, and installation, operation and maintenance instructions — supports commissioning and maintenance.
• Serialised traceability — supports future audits.
Where your duty needs ATEX equipment, ask for the marking and the certificate for the exact filter and configuration, and check them against your zone, gas or dust group and temperature class. A general statement that a product range is CE or ATEX marked "where relevant" is not enough on its own.`,
      image: {
        src: `${IMG}/evidence-pack-checklist.jpg`,
        alt: "Documents to request for a chemical process filter",
        width: W,
        height: H,
      },
    },
    {
      heading: "Which sealing approach suits your duty?",
      body: `• Static seals and gaskets — suit flanged covers where access is infrequent. Check compression, surface finish and closure torque.
• O-ring sealing — suits repeatable assembly and fast element changes. Check the compound against the chemistry and temperature.
• PTFE-based sealing — suits services that need broad compatibility and low swell. Check compression and creep.
• Metal-to-metal sealing — suits high-temperature or solvent-heavy services where elastomers struggle. Check surface finish and the leak-tightness class you need.
Correct compression, surface finish and closure torque matter as much as the material.`,
    },
    {
      heading: "Which filter types suit which jobs?",
      body: `• Cartridge and bag filters — fine particulate control with predictable micron ratings and planned changeout.
• Basket filters and inline basket strainers — high-viscosity and polymer lines, where dirt-holding capacity and stable differential pressure matter.
• Y and cone strainers — coarse protection and start-up debris capture.
• Automatic self-cleaning and backwashing filters — continuous service with little operator input.
• Coalescing filters — removing aerosols and fine mists from control air and gas streams.
• Magnetic filters — capturing ferrous fines ahead of the primary element.`,
    },
    {
      heading: "Getting a filter specification reviewed",
      body: `To check a filter against your own duty, gather the fluid and concentration, temperature range, pressure and flow, viscosity, solids size and load, hazardous-area details, cleaning chemicals and the documents you need. With those, the materials, bag media, elements and magnetic options can be matched to the duty.
The Hiflux team can help with the high-pressure valves, fittings and tubing around your filtration system. [Contact us](/contact) with your duty details.`,
    },
  ],
  faq: [
    {
      q: "What is filtration in chemical engineering?",
      a: "Filtration in chemical engineering is the removal of solids from a process fluid using equipment chosen to withstand the medium, pressure and temperature. Specifying it well means checking wetted materials and seals, the operating envelope, the particulate profile, hazardous-area requirements and the documentation you will need.",
    },
    {
      q: "What is the difference between surface and depth filtration?",
      a: "Surface filtration captures particles on the face of the medium, as a mesh or wedge-wire strainer does, and the element can usually be cleaned. Depth filtration captures particles through the thickness of a cartridge or bag, so it holds more fine material, but the element is generally replaced.",
    },
    {
      q: "How do you choose a filter bag material?",
      a: "Match the bag material to the chemistry and the temperature. Polypropylene bags are commonly used at lower temperatures and polyamide or other media where higher temperatures are needed, but each maker states its own micron range and temperature limit. Temperature limits alone don't confirm chemical compatibility, so check the bag medium against the fluid and any cleaning chemicals.",
    },
    {
      q: "What differential pressure can a bag filter take?",
      a: "Bag filters tolerate only low differential pressure, often in the region of 1 bar, with the support basket giving the bag its strength. Use the maker's stated limit, set your service point well below it and fit differential pressure instrumentation, so the bag is changed before it nears that limit.",
    },
    {
      q: "What is the difference between absolute and nominal micron ratings?",
      a: "An absolute rating states a defined, high removal efficiency at the stated particle size under a defined test. A nominal rating is looser, and different makers define it differently. Ask for the test method and the efficiency at your target size before comparing filters.",
    },
    {
      q: "Do magnetic filters replace particulate filters?",
      a: "No. A magnetic filter captures only magnetic, usually ferrous, particles, so it supplements a strainer or filter and doesn't replace it. Placed upstream, it removes ferrous fines before they load the primary element and wear pumps and valves.",
    },
    {
      q: "How do you choose an elastomer seal for chemical service?",
      a: "Check every candidate against the actual fluid, concentration, temperature and any cleaning chemicals or additives. As general guidance, NBR suits oils and hydrocarbons, EPDM suits water-based services and steam but generally not hydrocarbons, FKM has broad resistance, and PTFE-based seals have wide compatibility and low swell.",
    },
    {
      q: "What does ATEX mean for a process filter?",
      a: "ATEX covers equipment used in potentially explosive atmospheres. For a filter, state the zone, the gas or dust group and the temperature class at specification, and assess ignition sources such as static charging and hot surfaces. The certification must match the actual equipment and location category.",
    },
    {
      q: "Is a filter a SIL-rated device?",
      a: "SIL, under IEC 61508 and IEC 61511, applies to safety instrumented functions rather than to a filter body. If differential pressure or pressure transmitters on the filter provide trips or interlocks, you need their reliability data, proof test intervals and verification evidence.",
    },
    {
      q: "What documents should you request for a chemical process filter?",
      a: "Ask for datasheets with rated pressure and temperature, material certificates for wetted parts, seal compound identification, pressure test records with method and acceptance criteria, ATEX certificates where applicable, SIL data if instruments are in a safety function, and serialised traceability.",
    },
    {
      q: "Why specify for transients, not just normal pressure?",
      a: "Pump trips, valve closures and thermal shocks create pressure and temperature transients, and cleaning cycles can exceed normal temperature. Housings, closures, seals and instruments must be specified for those events, not only steady state, and the test evidence should cover the rating you need.",
    },
    {
      q: "What should I send to get a filter specification reviewed?",
      a: "Send the fluid and concentration, temperature range, pressure and flow, viscosity, solids size and load, hazardous-area details, cleaning chemicals, and the documents you require. With those, the filter, seal and material choices can be checked against your actual duty.",
    },
  ],
  cta: {
    heading: "Specifying a filtration system for chemical duty?",
    body: "Send us the fluid, pressure and temperature envelope and hazardous-area details. We'll help with the high-pressure valves, fittings and tubing around it.",
    email: "sales@hiflux.uk.com",
    phone: "+44 7369 243459",
  },
};
