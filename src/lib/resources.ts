/** Outside material listed on the Resources tab. Fietswijs is not affiliated with any of it. */
export type Resource = {
  /** stable key for the translated text */
  id: string;
  title: string;
  /** the original title, when the material is Dutch */
  dutch?: string;
  description: string;
  /** who made the material */
  publisher: string;
  /** whose website serves the link, when that is not the publisher */
  host?: string;
  /** e.g. "PDF, 52 pages, about 10 MB" */
  format: string;
  /** the link's words, e.g. "Open the brochure" */
  action: string;
  url: string;
};

export const resources: Resource[] = [
  {
    id: "fietsfriend",
    title: "FietsFriend: cycling with confidence",
    description:
      "IWCN’s FietsFriend initiative helps people learn to cycle, understand Dutch road rules and discover the city by bike. Visit their page for FietsFriend Festival information and how to ask about one-on-one biking lessons.",
    publisher: "International Welcome Center North (IWCN)",
    format: "Cycling initiative and lessons",
    action: "Explore FietsFriend",
    url: "https://iwcn.nl/about-us/our-integration-programs/fietsfriend/",
  },
  {
    id: "traffic-in-the-netherlands",
    title: "Traffic in the Netherlands: safe walking and cycling",
    dutch: "Verkeer in Nederland: veilig lopen en fietsen",
    description:
      "An illustrated brochure for people who have recently arrived in the Netherlands. It explains the most important rules for taking part in traffic on foot and by bike, with the text in Dutch, Arabic, English, French and Tigrinya.",
    publisher: "Verkeerswijzer Groningen",
    host: "University of Twente",
    format: "PDF, 52 pages, about 10 MB",
    action: "Open the brochure",
    // the download address that the University of Twente serves; it has no shorter form
    url: "https://www.utwente.nl/.utwente_base/ws2016/download.shtml?f=ppY4ANV-5rmkrNvp0n6VQoWFtdrwhhRHt27sWS9c-NvhdH_llj0Q9GaW9-HJ6pdN8FvzUmhRT1_qyQ4GixG-r81dWXO6O5FPgEtE7TGE1tJ4W-LpWS-z_qzPMzuL_dG71L7kMxQEuQnKJyF-wLNDK3eIzUXCbvCdJ86PLpl0ADgGDLcNMtZ6NgfaSjkILEsAz4AloaAona_OdX_UGKXt19VWetyZzOtcymBKpkUDKtkWAduhWqovD2cZE5OGJVf2vRIVyWpz2Nh5ghhGzTnC.AB2sd-5d6Q4yZtyb.jtakZpkhEsGPFH3rqyyQfw",
  },
];
