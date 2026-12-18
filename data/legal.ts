import type { Lang } from "./site";

type Block = { h: string; p: string[] };
export const legal: Record<Lang, { title: string; updated: string; back: string; intro: string; blocks: Block[] }> = {
  fr: {
    title: "Confidentialité et mentions légales",
    updated: "Dernière mise à jour : 19 décembre 2026",
    back: "← Retour au portfolio",
    intro: "En bref : ce site ne dépose aucun cookie, n’utilise aucun outil de mesure d’audience, ne contient aucun formulaire et ne collecte aucune donnée personnelle.",
    blocks: [
      { h: "Éditeur", p: ["Achille Balme, Vevey (VD), Suisse. Site personnel à but non commercial, accessible à l’adresse achillebalme.dev.", "Contact : achille.balme@gmail.com."] },
      { h: "Ce qui n’est pas collecté", p: ["Aucun cookie, aucun traceur publicitaire, aucun outil d’analyse, aucun pixel, aucun compte, aucun formulaire. Les polices de caractères sont hébergées avec le site : aucune requête n’est envoyée à un service de polices tiers."] },
      { h: "Hébergement et journaux techniques", p: ["Le site est hébergé par Vercel Inc. (États-Unis). Comme pour tout site web, le serveur traite brièvement des données techniques (adresse IP, date et heure, pages demandées, type de navigateur) pour délivrer le site et en assurer la sécurité. Ces journaux sont gérés par l’hébergeur et conservés pour une durée limitée.", "Des transferts de données hors de Suisse et de l’Union européenne, notamment vers les États-Unis, sont donc possibles ; ils sont encadrés par les conditions contractuelles de l’hébergeur."] },
      { h: "Stockage local dans ton navigateur", p: ["Le site mémorise dans ton navigateur (localStorage) uniquement tes préférences d’affichage : mode clair ou sombre et palette de couleurs. La version Mac y conserve aussi l’état de ton bureau (fenêtres, dossiers créés, réglages, captures d’écran).", "Ces informations restent sur ton appareil, ne me sont jamais transmises et servent seulement au fonctionnement de l’interface. Tu peux les effacer à tout moment en supprimant les données du site dans ton navigateur, ou avec « Redémarrer » dans la version Mac."] },
      { h: "Services tiers dans la version Mac", p: ["L’application Météo interroge le service Open-Meteo (open-meteo.com) pour afficher la météo de Vevey. Ce service voit l’adresse IP de ton appareil, comme tout serveur que tu contactes. Aucune géolocalisation de ton appareil n’est demandée.", "Le navigateur Safari intégré peut afficher des sites externes (par exemple Wikipédia ou OpenStreetMap). Ces sites appliquent leurs propres règles de confidentialité.", "Les liens vers LinkedIn, GitHub ou toute autre plateforme te font quitter ce site : leurs politiques s’appliquent."] },
      { h: "Tes droits", p: ["Conformément à la loi fédérale suisse sur la protection des données (LPD) et, le cas échéant, au RGPD, tu peux demander l’accès, la rectification ou la suppression de données te concernant. Ce site ne collectant rien, il n’y a en principe rien à corriger ; si tu m’écris, j’utilise ton adresse et ton message uniquement pour te répondre et je les conserve le temps nécessaire.", "Tu peux aussi t’adresser au Préposé fédéral à la protection des données et à la transparence (PFPDT, edoeb.admin.ch)."] },
      { h: "Propriété intellectuelle", p: ["Les textes, le design et le code de ce site sont la création d’Achille Balme, sauf mention contraire. Les noms et marques cités (Jaeger-LeCoultre, Apple, macOS, Vercel, etc.) appartiennent à leurs titulaires respectifs. La « version Mac » est un projet de portfolio indépendant, sans lien avec Apple."] },
      { h: "Responsabilité", p: ["Les informations de ce site sont fournies à titre indicatif et peuvent évoluer. Je décline toute responsabilité quant au contenu des sites externes vers lesquels pointent des liens."] },
      { h: "Modifications", p: ["Cette page peut être mise à jour si le site évolue. La date de dernière mise à jour figure en haut de page."] },
    ],
  },
  en: {
    title: "Privacy and legal notice",
    updated: "Last updated: 19 December 2026",
    back: "← Back to the portfolio",
    intro: "In short: this site sets no cookies, uses no analytics, has no forms and collects no personal data.",
    blocks: [
      { h: "Publisher", p: ["Achille Balme, Vevey (VD), Switzerland. A personal, non-commercial website available at achillebalme.dev.", "Contact: achille.balme@gmail.com."] },
      { h: "What is not collected", p: ["No cookies, no advertising trackers, no analytics, no pixels, no accounts, no forms. Fonts are hosted with the site, so no request is sent to a third-party font service."] },
      { h: "Hosting and technical logs", p: ["The site is hosted by Vercel Inc. (United States). As with any website, the server briefly processes technical data (IP address, date and time, requested pages, browser type) to deliver the site and keep it secure. These logs are managed by the host and kept for a limited time.", "Data transfers outside Switzerland and the European Union, notably to the United States, are therefore possible; they are covered by the host’s contractual terms."] },
      { h: "Local storage in your browser", p: ["The site stores only your display preferences in your browser (localStorage): light or dark mode and colour palette. The Mac version also keeps the state of your desktop there (windows, folders you created, settings, screenshots).", "This stays on your device, is never sent to me and only makes the interface work. You can erase it at any time by clearing the site’s data in your browser, or with “Restart” in the Mac version."] },
      { h: "Third-party services in the Mac version", p: ["The Weather app queries the Open-Meteo service (open-meteo.com) to show the weather in Vevey. That service sees your device’s IP address, as any server you contact does. Your device’s location is never requested.", "The built-in Safari can display external sites (for example Wikipedia or OpenStreetMap). Those sites apply their own privacy rules.", "Links to LinkedIn, GitHub or any other platform take you off this site, and their policies apply."] },
      { h: "Your rights", p: ["Under the Swiss Federal Act on Data Protection (FADP) and, where applicable, the GDPR, you may request access to, correction of or deletion of data concerning you. Since this site collects nothing, there is in principle nothing to correct; if you write to me, I use your address and message only to reply and keep them as long as necessary.", "You may also contact the Federal Data Protection and Information Commissioner (FDPIC, edoeb.admin.ch)."] },
      { h: "Intellectual property", p: ["Texts, design and code of this site are the work of Achille Balme unless stated otherwise. Names and trademarks mentioned (Jaeger-LeCoultre, Apple, macOS, Vercel, etc.) belong to their respective owners. The “Mac version” is an independent portfolio project with no connection to Apple."] },
      { h: "Liability", p: ["Information on this site is provided for guidance and may change. I accept no responsibility for the content of external sites linked from here."] },
      { h: "Changes", p: ["This page may be updated as the site evolves. The date of the last update is shown at the top."] },
    ],
  },
};
