import Link from "next/link";
import CameraIcon from "@/components/icons/camera-icon";
import ComputerIcon from "@/components/icons/computer-icon";
import ServerIcon from "@/components/icons/server-icon";
import SparkIcon from "@/components/icons/spark-icon";
import TerminalIcon from "@/components/icons/terminal-icon";
import SplitSection from "@/components/layout/split-section";
import { usesSections } from "./uses-data";

const icons = {
  camera: CameraIcon,
  computer: ComputerIcon,
  server: ServerIcon,
  spark: SparkIcon,
  terminal: TerminalIcon,
};

export default function UsesSections() {
  return usesSections.map((section) => {
    const Icon = icons[section.icon];

    return (
      <SplitSection
        key={section.label}
        className="items-start gap-8 pt-16 md:gap-10 md:pt-20"
      >
        <div className="flex shrink-0 flex-row-reverse items-center gap-2 md:w-50 md:flex-col md:items-stretch md:gap-2.5">
          <h2 className="text-foreground font-mono text-[11px] font-medium tracking-[0.16em] uppercase">
            {section.label}
          </h2>

          <Icon className="text-primary -ml-1.25 size-6.5" />
        </div>

        <div className="border-border w-full border-t pt-6 md:pt-8">
          <ul className="flex max-w-140 flex-col gap-6">
            {section.items.map((item) => (
              <li key={item.label} className="text-body text-base leading-6.5">
                <h3 className="text-foreground mb-0.75 text-[17px] leading-6.25 font-semibold">
                  {item.href ? (
                    <Link
                      href={item.href}
                      rel="noreferrer"
                      target="_blank"
                      className="decoration-primary underline decoration-dotted decoration-1 underline-offset-4 hover:decoration-solid"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    item.label
                  )}
                </h3>

                {item.description && <p>{item.description}</p>}
              </li>
            ))}
          </ul>
        </div>
      </SplitSection>
    );
  });
}
