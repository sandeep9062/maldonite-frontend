import { getServiceBySlug } from "@/app/actions/services";
import ServiceDetailClient from "./ServiceDetailClient";
import { notFound } from "next/navigation";
import { getServiceImageBySlug } from "./serviceImages";
import { createSeoMetadata, toSeoText } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return createSeoMetadata({
      path: `/service/${slug}`,
      title: "Service Not Found | Maldonite",
      description: "The Maldonite service you requested could not be found.",
      noIndex: true,
    });
  }

  const description = toSeoText(
    service.desc || `${service.title} from Maldonite.`,
    160,
  );
  return createSeoMetadata({
    path: `/service/${service.slug}`,
    title: `${toSeoText(service.title, 45)} | Maldonite`,
    description,
    image: getServiceImageBySlug(slug),
    imageAlt: service.title,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  // 🖼️ Serve the image from the local public folder, chosen by service slug
  const serviceWithLocalImage = {
    ...service,
    serviceImage: getServiceImageBySlug(slug),
  };

  return <ServiceDetailClient initialService={serviceWithLocalImage} />;
}

