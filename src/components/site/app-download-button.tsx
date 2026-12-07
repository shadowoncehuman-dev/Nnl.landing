import { Download, Smartphone } from "lucide-react";

import { appConfig } from "@/lib/site";
import { ctaClasses, type CtaSize, type CtaVariant } from "@/components/site/cta";
import { cn } from "@/lib/utils";

export function AppDownloadButton({
  variant = "accent",
  size = "lg",
  className,
  label = "Download Android App",
  showMeta = false,
}: {
  variant?: CtaVariant;
  size?: CtaSize;
  className?: string;
  label?: string;
  showMeta?: boolean;
}) {
  const classes = ctaClasses(variant, size, className);

  if (!appConfig.apkUrl) {
    return (
      <div className="inline-flex flex-col gap-2">
        <a href="/download" className={classes}>
          <Smartphone className="size-4" aria-hidden="true" />
          {label}
        </a>
        {showMeta && (
          <p className="text-[10.5px] text-paper/45">
            APK link is being verified — see the download page.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col gap-2">
      <a
        href={appConfig.apkUrl}
        download
        rel="noopener noreferrer"
        className={cn(classes)}
      >
        <Download className="size-4" aria-hidden="true" />
        {label}
      </a>
      {showMeta && (
        <p className="text-[10.5px] text-paper/45">
          Direct APK
          {appConfig.version ? ` · v${appConfig.version}` : ""}
          {appConfig.size ? ` · ${appConfig.size}` : ""}
          {" · "}
          {appConfig.minAndroid}
        </p>
      )}
    </div>
  );
}
