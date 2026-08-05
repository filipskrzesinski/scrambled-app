import { HeroBanner } from "@/src/components/HeroBanner";
import { IndexRow } from "@/src/components/IndexRow";
import { ServiceStatusStrip } from "@/src/components/ServiceStatusStrip";
import {
  SCRAMBLED_LOGO_URL,
  floorSections,
  guests,
  loyaltyStats,
  promoStats,
  realtimeStats,
} from "@/src/lib/data";

export default function Home() {
  const seated = floorSections.reduce(
    (total, section) => total + section.guestCount,
    0
  );

  const navItems = [
    {
      href: "/realtime",
      label: "Realtime",
      description: "Live floor & tables",
      metric: `${seated} seated`,
    },
    {
      href: "/guests",
      label: "Guests",
      description: "Guest book & profiles",
      metric: `${guests.length.toLocaleString()} profiles`,
    },
    {
      href: "/loyalty",
      label: "Loyalty",
      description: "Points, tiers & rewards",
      metric: `${loyaltyStats.activeMembers.toLocaleString()} active`,
    },
    {
      href: "/promos",
      label: "Promos",
      description: "Create & manage promotions",
      metric: `${promoStats.running} running`,
    },
    {
      href: "/settings",
      label: "Settings",
      description: "Restaurant & account",
      metric: "—",
    },
  ];

  return (
    <div className="flex h-full w-full flex-col items-center gap-2 bg-base-background">
      <img
        className="h-16 flex-none object-cover absolute top-8"
        src={SCRAMBLED_LOGO_URL}
        alt="Scrambled"
      />
      <div className="flex w-full grow shrink-0 basis-0 flex-col items-center gap-12 px-6 pt-40 pb-6">
        <HeroBanner />
        <ServiceStatusStrip
          seated={seated}
          dueSoon={realtimeStats.expectedIn15Min}
          avgDiningTime={realtimeStats.avgDiningTime}
        />
        <div className="flex w-full max-w-[768px] flex-col items-start -mt-6">
          {navItems.map((item, index) => (
            <IndexRow
              key={item.href}
              href={item.href}
              label={item.label}
              description={item.description}
              metric={item.metric}
              isLast={index === navItems.length - 1}
            />
          ))}
        </div>
        <span className="text-caption font-caption text-subtext-color">
          © {new Date().getFullYear()} Scrambled App
        </span>
      </div>
    </div>
  );
}
