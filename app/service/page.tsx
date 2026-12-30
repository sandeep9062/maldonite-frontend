import { getServices } from "@/app/actions/services";
import ServicesGridClient from "./ServicesGridClient";

export default async function ServicePage() {
  const services = await getServices();
  return <ServicesGridClient services={services} />;
}
