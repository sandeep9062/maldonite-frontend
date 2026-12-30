"use client";

import OurProcess from "./OurProcess/OurProcess";
import IndustriesServed from "./IndustriesServed/IndustriesServed";
import TechStack from "./TechStack/TeckStack";
import ServiceFAQ from "./FAQ/ServiceFAQ";
import BottomCTA from "./BottomCTA/BottomCTA";
import ServicesGridClient from "../service/ServicesGridClient";

export default function ServicesPageClient({ services }: { services: any[] }) {
  return (
    <>
      <ServicesGridClient services={services} />
      <OurProcess />
      <IndustriesServed />
      <TechStack />
      <ServiceFAQ />
      <BottomCTA />
    </>
  );
}
