import Image from "next/image";
import { cn } from "@/lib/utils";
import { Settings } from "@/types/types";
import { generateNameAvatar } from "@/utils/generateRandomAvatar";

export default function Logo({ settings }: { settings: Settings }) {
  return (
    <Image
      src={
        (settings?.logo_setting === "horizontal"
          ? settings?.logo_horizontal_url
          : settings?.logo_url) ||
        process.env.NEXT_PUBLIC_SITE_LOGO ||
        generateNameAvatar(process.env.NEXT_PUBLIC_SITE_NAME || "")
      }
      alt="logo"
      width={50}
      height={50}
      unoptimized
      className={cn(
        `w-[${settings?.logo_setting === "horizontal" ? "60%" : "30%"}] h-full object-cover rounded-md transition-opacity duration-300`,
        "opacity-100"
      )}
      style={{
        width: settings?.logo_setting === "horizontal" ? "60%" : "30%",
      }}
      priority
    />
  );
}
