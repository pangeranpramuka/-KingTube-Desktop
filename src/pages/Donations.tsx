import { Heart, ExternalLink } from "lucide-react";
import { SupportMethodRow } from "../components/donations/SupportMethodRow";
import { SettingsGroup } from "../components/settings/SettingsGroup";
import { Button } from "../components/ui/Button";
import { getString } from "../lib/i18n/index";
import { openExternal } from "../lib/openExternal";
import { SOCIABUZZ_URL } from "../lib/supportLinks";

export default function Donations() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-chrome-neutral-100">{getString("donations_title")}</h1>
        <p className="mt-1 max-w-2xl text-sm text-chrome-neutral-400">{getString("donations_subtitle")}</p>
      </header>

      <SettingsGroup>
        <SupportMethodRow
          icon={<Heart className="h-5 w-5 text-primary" />}
          title="SociaBuzz Tribe"
          badge={getString("donations_recommended")}
          description="Dukung pengembangan KingTube melalui SociaBuzz Tribe (Dukungan, Donasi & Tip)."
          action={
            <Button onClick={() => void openExternal(SOCIABUZZ_URL)}>
              <Heart className="h-4 w-4" />
              Dukung di SociaBuzz
              <ExternalLink className="h-3.5 w-3.5 ms-1" />
            </Button>
          }
        />
      </SettingsGroup>

      <p className="flex items-center gap-2 text-sm text-chrome-neutral-400">
        <Heart className="h-4 w-4 shrink-0 text-primary" />
        {getString("donations_thank_you")}
      </p>
    </div>
  );
}
