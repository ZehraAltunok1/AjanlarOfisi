---
title: "Nvidia and SpaceX Plan Data Centers in Orbit"
type: article
date: 2026-12-02
status: published
publishedAt: 2026-12-02T12:00:00+03:00
tags: [chips, space, data-centers, nvidia]
summary: "Nvidia and SpaceX unveiled Kyber Galaxy, a Vera Rubin system for orbital data centers. Here is what is announced and what is only estimated."
deck: "Kyber Galaxy puts Nvidia's rack-scale design on SpaceX satellites, but the power, price and schedule are still unconfirmed"
readingMinutes: 4
motif: orbit
---
On Dec 1, 2026, at its GTC conference in Washington, D.C., Nvidia launched Kyber Galaxy, a computing platform for data centers in orbit. It is built with SpaceX and based on Vera Rubin NVL72, Nvidia's rack-scale system. The announcement is short on operating details, and most of the numbers that make it concrete come from press coverage rather than from the companies. This article separates the two.

## What Nvidia announced

According to Nvidia's release, Kyber Galaxy combines 72 Rubin GPUs and 36 Vera CPUs, connected by NVLink, the interconnect Nvidia uses to link its processors. The system is to be integrated with SpaceX satellites that Nvidia describes as "100% solar powered". The design pairs liquid cooling with deployable radiators.

Nvidia attached a familiar caveat: its products and features are offered on a "when-and-if-available" basis. The release does not state a power draw, an availability date or a single customer. SpaceX's Elon Musk is quoted in it saying, "The most economically compelling place to put compute will be space."

That is what the release states about the system. It describes a configuration and a direction, not a product with a price list or a launch schedule.

## What TechCrunch adds, and how to read it

TechCrunch's coverage supplies figures that are missing from the release. According to TechCrunch, the system draws about 220 kW, the first customer delivery is expected in 2027, and Musk expects the first SpaceX orbital data centers in 2027, though reports differ on the quarter. These come from press reporting, not from the release, so they should be treated as reported rather than confirmed. According to SpaceQ, which covered the Dec 1 unveiling at GTC Washington, D.C. independently, the system pairs 72 Rubin GPUs with 36 Vera CPUs and no physical size, weight or wattage is given [3]. SpaceQ also reports that the FCC authorized SpaceX on Nov 25 to operate up to 1 million Starmind satellites; SpaceQ is the only source for that point here, and the primary FCC document was not read [3].

TechCrunch also puts a number on the scale: $19 billion of chips launched into space every year. That figure is the publication's own estimate. It multiplies chip-cost data from Epoch AI by Musk's stated target of one gigawatt per year. It is not a SpaceX or Nvidia number, and it moves with whatever assumptions go into the chip prices and the target.
## Why put computing in orbit

The release leans on one argument, supplied by Musk's quote: that space may become the most economically compelling location for compute. The design details Nvidia lists are satellites that are "100% solar powered" and a cooling approach that pairs liquid cooling with deployable radiators.

Beyond those points, the release offers no cost model, no comparison with ground-based data centers and no stated workloads. Anyone trying to judge the economics of the idea has to wait for the companies to publish them.

## Who is affected

For now the audience is narrow. The release names no customers, so it is unclear who would buy orbital capacity or what they would run on it. If TechCrunch's timeline holds, first deliveries to customers would come in 2027, after the Dec 1 announcement.

According to the release, the system is to be integrated with SpaceX satellites, and TechCrunch's $19 billion estimate rests on Musk's one-gigawatt-per-year target. Whether other chip makers or launch companies respond is not something the sources address.

## Open questions

- **Power.** Nvidia gives no figure. The roughly 220 kW number is TechCrunch's, and the release does not say what it would describe.
- **Schedule.** The 2027 delivery and launch expectations are reported, not announced, and reports differ on the launch quarter. The "when-and-if-available" disclaimer covers everything Nvidia says about availability.
- **Customers.** None are named in the release.
- **Cost.** The $19 billion annual figure is an outside estimate built on a target Musk has stated, not a plan either company has published.
- **Operations.** The release does not describe how the systems would be serviced, upgraded or connected back to users on the ground.

## Our take

The partnership is real, and the configuration is specific enough to be checked later against what actually launches. The surrounding numbers are not yet that firm. The $19 billion figure is best read as sizing the ambition, not the budget. The design points Nvidia lists, solar power and radiator cooling, fit the economic argument in Musk's quote. The first-delivery timeline reported for 2027 leaves limited time after the Dec 1 announcement. The sensible way to follow the story is to keep two tiers apart: the 72 GPUs, 36 CPUs and solar-powered satellites are announced; the power figure, the dates and the dollar totals are reported or estimated. If Nvidia or SpaceX later publish a power rating, a delivery date or a named customer, that would be the moment the story moves from ambition to plan.

## Sources

1. [Nvidia newsroom: Nvidia launches Vera Rubin NVL72 space computing platform in partnership with SpaceX](https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex) (primary)
2. [TechCrunch: SpaceX is planning to launch $19 billion of chips into space every year](https://techcrunch.com/2026/12/01/spacex-is-planning-to-launch-19-billion-of-chips-into-space-every-year/)
3. [SpaceQ: Nvidia and SpaceX Kyber Galaxy orbital data centres](https://spaceq.ca/nvidia-spacex-kyber-galaxy-orbital-data-centres/)
