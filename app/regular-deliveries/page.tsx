import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/DeliveryUI";
import { QuoteForm } from "@/components/QuoteForm";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Recurring Commercial Deliveries in Ontario",
  description: "Request regular supplier pickups, store replenishment, multi-stop delivery and dedicated routes from KWC Logistics.",
  alternates: { canonical: "/regular-deliveries" },
};

export default function RegularDeliveries() {
  return (
    <>
      <PageIntro eyebrow="Recurring commercial transportation" title="Business Transportation on a Regular Schedule.">
        <p>Tell us about your route, typical volume, delivery windows and how often you ship. We’ll review equipment, capacity and pricing with you.</p>
      </PageIntro>
      <div className="wrap contact-layout">
        <aside className="contact-aside">
          <h2>Plan Your Regular Route</h2>
          <p>List supplier pickups and store stops, with receiving hours, fixed appointments and a contact or check-in point at each location. Include dock or tailgate access and any returns to collect.</p>
          <p><Link className="text-link" href="/resources#receiving-access">Check Pickup and Receiving Access</Link></p>
          <p><Link className="text-link" href="/customer-registration">Register Your Business</Link></p>
          <a className="text-link" href={`mailto:${contact.email}`}>{contact.email}</a>
        </aside>
        <QuoteForm initialKind="regular" fixedKind />
      </div>
    </>
  );
}
