export const commercialServices = [
  ["freight-handling", "Palletizing and Freight Handling", "Ask about wrapping, palletizing, sorting, labelling and staging before pickup or onward transport.", "Send piece counts, dimensions, packaging condition and readiness date. We confirm who can perform the work, where it can be done and what is included.", "Can I send loose freight for palletizing?", "Tell us what the pieces are and where they are now. We review packaging and handling arrangements before accepting freight."],
  ["storage-cross-docking", "Storage and Cross-Docking", "We are developing commercial facility arrangements for short-term pallet storage, freight receiving and cross-docking. Availability is subject to a confirmed facility and written scope.", "Share pallet count, dwell time, dock and equipment requirements, commodity and inbound and outbound schedules. Contact us before sending any freight.", "Can I book storage or direct inbound freight to KWC now?", "Storage and cross-docking are facility-dependent. An enquiry helps us assess the requirement. Wait for written confirmation of availability, site and receiving instructions before dispatching freight."],

  ["b2b-final-mile", "B2B Final-Mile Delivery", "Move freight from a warehouse or terminal to your customer’s receiving door.", "Send receiving hours, dock access and the handoff instructions for each location.", "Can you deliver to several business locations?", "Yes, share each stop and appointment window so we can plan the route."],
  ["ltl-freight", "LTL Freight and Pallet Shipping", "Ship one pallet or several using shared truck capacity where available.", "Send pallet count, dimensions, total weight, commodity and whether the pallets can be stacked.", "Do I need a full truck?", "No. We assess whether compatible freight can share capacity and quote a dedicated truck when appropriate."],
  ["tailgate-delivery", "Tailgate and Liftgate Delivery", "Arrange pallet delivery to locations without a loading dock using suitable straight-truck equipment.", "Tell us the loaded pallet weight and size, pavement condition and access at both ends.", "Can a pallet be lowered to ground level?", "We confirm the liftgate, pallet jack and receiving surface for your shipment before booking."],
  ["dedicated-transportation", "Dedicated Transportation", "Reserve equipment for a direct shipment or an ongoing commercial route.", "Share shipment volume, equipment needs, stop list, receiving windows and weekly frequency.", "Can I arrange a regular truck?", "We review regular pickup days and equipment needs and agree on capacity and rates before committing."],
  ["expedited-freight", "Expedited Freight", "Request direct or urgent transportation when a shipment has a firm deadline.", "Send the earliest pickup, latest delivery, exact addresses and any after-hours access requirements.", "Can timing be confirmed before I book?", "Yes. We review available capacity and confirm the achievable delivery window with your quote."],
  ["refrigerated-transportation", "Refrigerated Transportation", "Request temperature-controlled transportation, including 53-foot reefers where suitable capacity is available.", "Include required temperature range, commodity, loading instructions and expected door-open time.", "Can you handle different temperature ranges?", "Tell us the product and its required conditions so we can confirm suitable equipment and handling."],
  ["retail-grocery-distribution", "Retail and Grocery Distribution", "Coordinate supplier pickups, store replenishment and multi-stop delivery for retail and grocery businesses.", "Send locations, receiving schedules, expected volume by stop and any refrigerated or return freight.", "Can a store route include returns?", "Yes, describe the returns, pickup points and handling requirements so they can be included in the route quote."],
  ["residential-specialized-delivery", "Residential and Specialized Delivery", "Arrange suitable delivery and additional handling for large shipments going to homes or sites with restricted access.", "Tell us where the receiver can accept the shipment, such as the driveway, garage or another agreed spot. Include the heaviest piece, stairs, narrow doors, steep driveways, street parking restrictions and whether you need inside delivery or a liftgate.", "Is inside delivery available?", "We review the freight and site first, then confirm the agreed handoff and any extra handling."],
  ["canada-usa-freight", "Canada–USA Freight", "Coordinate eligible cross-border road freight through qualified transportation partners.", "Provide the commodity, origin and destination, shipment size and any customs broker or clearance instructions.", "Who handles the customs documents?", "We confirm the documentation responsibilities and any customs partner before booking."],
  ["full-truckload", "Full Truckload Transportation", "Arrange full truckload transportation with 53-foot dry van and reefer options for suitable shipments.", "Send load dimensions, weight, loading method, equipment requirements and shipment dates.", "Can you arrange a full truck outside Ontario?", "We assess Canada-wide and Canada–USA routes through qualified transportation partners."],
  ["supplier-pickups", "First-Mile Supplier Pickups", "Collect orders, pallets or inventory from suppliers and bring them to a consolidation point or receiving location.", "List each supplier, freight-ready time, reference, pallet count and collection instructions.", "Can you collect from several suppliers?", "Share each pickup window and freight size so we can assess a combined route."],
  ["middle-mile-transportation", "Middle-Mile Transportation", "Move inventory between distribution centres, local warehouses and partner handoff points.", "Identify loading and receiving hours, freight volume and who will accept the handoff at each facility.", "Can middle-mile freight connect to final mile?", "Yes, we can assess the handoff and final delivery alongside the regional movement."],
  ["straight-truck-transportation", "Straight-Truck and Dry Freight", "Arrange straight-truck service for dry pallets, retail deliveries and shipments needing tailgate access.", "Share pallet footprint, loaded height, gross weight, dock access and the required delivery window.", "How do I know which truck fits?", "We review dimensions, weight, route and receiving conditions before confirming equipment."],
  ["multi-stop-distribution", "Multi-Stop Commercial Distribution", "Plan a distribution route across several stores, commercial locations or customer receiving sites.", "Send a stop list, counts by stop, appointment windows and any mandatory delivery order.", "Can you set up a repeat route?", "We can review expected volume and frequency and agree on available capacity before booking."],
  ["reverse-logistics", "Reverse Logistics and Returns", "Arrange commercial returns, reusable packaging collections and pickups of eligible returned inventory.", "List pickup sites, return authorizations, packaging condition and the destination for each collection.", "Can returns be picked up on an existing delivery route?", "Share the number of pieces and pickup instructions so we can confirm suitable capacity and handling."],
  ["commercial-delivery-management", "Commercial Delivery Management", "Coordinate supplier collections, recurring deliveries and regional distribution around the way your business operates.", "Share weekly volume, service areas, receiving windows and recurring capacity or handling needs.", "Can KWC help if we do not have our own fleet?", "We can review your requirements and propose a schedule and transportation arrangement for your team to approve."],
] as const;

export const commercialServicePhotos: Record<string, { src: string; alt: string }> = {
  "tailgate-delivery": {
    src: "/images/kwc-toronto-liftgate-delivery.webp",
    alt: "A worker unloads beverage cases from a KWC liftgate truck on a downtown Toronto street",
  },
  "ltl-freight": {
    src: "/images/kwc-service-pallets.webp",
    alt: "Two freight workers check a wrapped pallet at a warehouse receiving bay",
  },
  "refrigerated-transportation": {
    src: "/images/kwc-service-reefer.webp",
    alt: "A refrigerated semi-trailer at a distribution warehouse dock",
  },
  "full-truckload": {
    src: "/images/kwc-service-dry-van.webp",
    alt: "A dry van tractor-trailer at a warehouse",
  },
  "retail-grocery-distribution": {
    src: "/images/kwc-retail-replenishment.webp",
    alt: "A worker moves cartons into a grocery receiving area",
  },
};


// Service photos have checked-in 480px and 800px variants at the same aspect ratio.
export function servicePhotoSrcSet(src: string) {
  const base = src.replace(/\.webp$/, "");
  return `${base}-480.webp 480w, ${base}-800.webp 800w, ${src} 1280w`;
}
