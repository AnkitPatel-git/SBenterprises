export const media = {
  heroConvoy: {
    src: "/images/hero-convoy.jpg",
    alt: "Freight trucks travelling together on a highway",
    width: 1600,
    height: 1068,
  },
  highwayTruck: {
    src: "/images/highway-truck.jpg",
    alt: "A box truck driving on a mountain highway",
    width: 1600,
    height: 1067,
  },
  roadTransport: {
    src: "/images/road-transport.jpg",
    alt: "A covered freight truck on a mountain road",
    width: 1920,
    height: 1273,
  },
  fullTruckLoad: {
    src: "/images/full-truck-load.jpg",
    alt: "A full-size freight truck travelling on an open road",
    width: 1400,
    height: 933,
  },
  partLoad: {
    src: "/images/part-load.jpg",
    alt: "Workers loading cartons into a cargo van",
    width: 1600,
    height: 1067,
  },
  commercialCargo: {
    src: "/images/commercial-cargo.jpg",
    alt: "Cartons stored on warehouse racks before dispatch",
    width: 1400,
    height: 933,
  },
  dedicatedVehicle: {
    src: "/images/dedicated-vehicle.jpg",
    alt: "A freight truck parked on an open lot at dusk",
    width: 1400,
    height: 727,
  },
  pickupDelivery: {
    src: "/images/pickup-delivery.jpg",
    alt: "A delivery van parked beside stacked cartons",
    width: 1600,
    height: 1067,
  },
  businessLogistics: {
    src: "/images/business-logistics.jpg",
    alt: "Warehouse aisle with pallet racking and stored goods",
    width: 1600,
    height: 1067,
  },
  intercity: {
    src: "/images/intercity.jpg",
    alt: "A long-haul truck moving across an open highway",
    width: 1400,
    height: 1029,
  },
  aboutTrailer: {
    src: "/images/about-trailer.jpg",
    alt: "A freight trailer on the road at dusk",
    width: 1400,
    height: 2099,
  },
  loadingDock: {
    src: "/images/loading-dock.jpg",
    alt: "Trailers lined up at a warehouse loading dock",
    width: 1400,
    height: 933,
  },
} as const;

export type MediaAsset = (typeof media)[keyof typeof media];

export const heroSlides = [
  media.heroConvoy,
  media.highwayTruck,
  media.roadTransport,
  media.fullTruckLoad,
  media.intercity,
] as const;
