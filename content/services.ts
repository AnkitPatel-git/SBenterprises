import { media, type MediaAsset } from "@/content/media";

export const services = [
  {
    slug: "road-transportation",
    title: "Road Transportation",
    summary: "Commercial goods movement between business locations and destinations across India.",
    details:
      "SB Enterprises supports Pan-India road transportation for business cargo. Each movement starts with the pickup location, destination, cargo details, and preferred schedule so a suitable road transport arrangement can be discussed.",
    image: media.roadTransport,
  },
  {
    slug: "full-truck-load",
    title: "Full Truck Load (FTL)",
    summary: "Dedicated vehicle solutions for shipments requiring the capacity of an entire truck.",
    details:
      "When a consignment needs the capacity of a full vehicle, we discuss a dedicated truck arrangement based on cargo volume, route, and delivery requirements.",
    image: media.fullTruckLoad,
  },
  {
    slug: "part-load-ltl",
    title: "Part Load / LTL",
    summary: "Flexible options for consignments that do not require a full vehicle.",
    details:
      "Part-load movement is available for shipments that do not need an entire truck. Load option, route, and cargo details are reviewed before confirmation.",
    image: media.partLoad,
  },
  {
    slug: "commercial-cargo",
    title: "Commercial Cargo",
    summary: "Coordinated movement of business and commercial goods.",
    details:
      "We coordinate transportation for commercial goods with attention to cargo type, handling needs, and the practical requirements of the shipment.",
    image: media.commercialCargo,
  },
  {
    slug: "dedicated-vehicles",
    title: "Dedicated Vehicles",
    summary: "Vehicle arrangements for customers requiring a dedicated transport solution.",
    details:
      "Customers who need a dedicated vehicle can share the shipment requirement so a suitable dedicated transport option can be discussed.",
    image: media.dedicatedVehicle,
  },
  {
    slug: "pickup-and-delivery",
    title: "Pickup & Delivery",
    summary: "Pickup and delivery planning based on shipment location and preferred schedule.",
    details:
      "Pickup and delivery planning considers the shipment location and preferred schedule. Vehicle availability, route coverage, and transit timelines are confirmed at the time of enquiry.",
    image: media.pickupDelivery,
  },
  {
    slug: "business-logistics",
    title: "Business Logistics",
    summary: "Transport planning and coordination to support business movement and distribution.",
    details:
      "We help businesses plan and coordinate goods movement so transportation is easier to manage as part of day-to-day distribution.",
    image: media.businessLogistics,
  },
  {
    slug: "intercity-long-distance",
    title: "Intercity & Long-Distance",
    summary: "Road transport coordination for shipments between cities and across state boundaries.",
    details:
      "Intercity and long-distance road transport is coordinated for shipments moving between cities and across state boundaries, based on route and cargo requirements.",
    image: media.intercity,
  },
] as const satisfies ReadonlyArray<{
  slug: string;
  title: string;
  summary: string;
  details: string;
  image: MediaAsset;
}>;

export type Service = (typeof services)[number];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
