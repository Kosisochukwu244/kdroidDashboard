import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getScoutRecord } from "@/lib/data";
import { locationLabel } from "@/lib/format";
import { PlantDetail } from "@/components/scout/PlantDetail";
import { BackButton } from "@/components/scout/BackButton";

export const metadata: Metadata = {
  title: "Plant detail · Kdroid",
};

export default async function PlantDetailPage({
  params,
}: {
  params: Promise<{ capture_id: string }>;
}) {
  const { capture_id } = await params;
  const record = await getScoutRecord(capture_id);

  if (!record) notFound();

  return (
    <div className="space-y-5">
      <BackButton />
      <div>
        <h1 className="text-3xl font-extrabold capitalize text-base-content sm:text-4xl">
          {record.crop}
        </h1>
        <p className="text-lg text-base-content/70">
          {locationLabel(record.row_number, record.plant_index)}
        </p>
      </div>
      <PlantDetail record={record} />
    </div>
  );
}
