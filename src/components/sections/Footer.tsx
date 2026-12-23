import { useSiteData } from "@/context/SiteDataContext";
import { resolve } from "@/utils/dataLoader";
import logoAsset from "@/assets/friends-of-lal-logo-footer.png.asset.json";

const Footer = () => {
  const data = useSiteData();
  const logo = logoAsset.url;

  return (
    <footer className="bg-brand-grey text-white">
      <div className="container-narrow px-6 md:px-8 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="max-w-md">
            <img
              src={logo}
              alt="Lebanese Alternative Learning"
              className="h-10 md:h-12 w-auto mb-5"
            />
            <p className="text-sm md:text-base text-white/85 leading-relaxed">
              {resolve(data, "footer-org", "Friends of Lebanese Alternative Learning")} · {resolve(data, "footer-location", "Washington, D.C.")} · {resolve(data, "footer-legal", "U.S. 501(c)(3) · EIN 99-3511136")}
            </p>
            <p className="mt-3 text-sm md:text-base text-white/85 leading-relaxed">
              FLAL is an independent U.S. nonprofit. It is separate from LAL and retains full discretion and control over all contributions.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:items-end text-sm md:text-base">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-white/75 font-semibold">
                {resolve(data, "footer-email-label", "Contact Us:")}
              </span>
              <a
                href="mailto:hello@friendsoflal.org"
                className="text-white hover:text-brand-blue transition-colors font-semibold"
              >
                {resolve(data, "footer-email", "hello@friendsoflal.org")}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 text-center text-xs text-white/60">
          {resolve(data, "footer-copyright", "© 2025 Friends of Lebanese Alternative Learning")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
