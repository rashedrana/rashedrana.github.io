/* i18n.js — EN/DE language switcher for rashedrana.github.io
   Hand-written German translations (no machine translation).
   Default: English. Click 🇩🇪 for German, 🇬🇧 for English.
   The choice is stored in localStorage ("site-lang") and applies site-wide.
   How it works: a dictionary maps exact English text-node strings to German.
   A TreeWalker replaces matching text nodes (surrounding whitespace is kept),
   and a MutationObserver translates text that dashboards render later.
   Skipped: SCRIPT/STYLE/CODE/PRE/NOSCRIPT/TEXTAREA, [translate="no"], and
   anything inside a <select>. Strings composed dynamically with changing
   numbers simply stay English (graceful fallback). */
(function () {
  "use strict";

  var DICT = {
 "$bn (constant 2015 US$)": "Mrd. $ (konstante 2015 US$)",
 "% change vs previous year": "% Veränderung ggü. Vorjahr",
 "% of GDP": "% des BIP",
 "% of electricity": "% des Stroms",
 "% of employment": "% der Beschäftigung",
 "% of manufactured exports": "% der Fertigungsexporte",
 "% of new cars": "% der Neuwagen",
 "% of new cars electric, 2025": "% der Neuwagen elektrisch, 2025",
 "(Kaggle), licence": "(Kaggle), Lizenz",
 "(Kaggle, CC BY-NC-SA 4.0), downloaded from a public GitHub mirror and verified table by table\n    (99,441 orders · 112,650 order items · 103,886 payments · 99,224 reviews).": "(Kaggle, CC BY-NC-SA 4.0), heruntergeladen von einem öffentlichen GitHub-Spiegel und Tabelle für Tabelle verifiziert\n    (99,441 Bestellungen · 112,650 Bestellpositionen · 103,886 Zahlungen · 99,224 Bewertungen).",
 "(OWID energy dataset, built on Ember & EI data)": "(OWID-Energiedatensatz, basierend auf Ember- & EI-Daten)",
 "(arrived) 5,396 — and comments mentioning": "(angekommen) 5,396 — und Kommentare, die",
 "(country × year × source) in the Power BI model": "(Land × Jahr × Quelle) im Power-BI-Modell",
 "(deadline) 8,262 mentions,": "(Frist) 8,262 Erwähnungen,",
 "(deadline) 8,262,": "(Frist) 8,262,",
 "(delivery) 6,206 — and comments mentioning": "(Lieferung) 6,206 — und Kommentare, die",
 "(early) 5,592,": "(früh) 5,592,",
 "(early) average 4.69 stars, against 3.60 for": "(früh) im Schnitt 4.69 Sterne erwähnen, gegenüber 3.60 für",
 "(product) 17,237 mentions,": "(Produkt) 17,237 Erwähnungen,",
 "(same extract, cross-checked).": "(gleicher Auszug, gegengecheckt).",
 "). Data: Our World in Data (based on IEA Global EV Outlook) — electric cars are\n    battery-electric and plug-in hybrid cars combined; the source data has no BEV/PHEV split. Total market and fleet\n    figures are derived (sales ÷ share; cumulative sales) exactly as documented in the paper.": "). Daten: Our World in Data (basierend auf dem IEA Global EV Outlook) — Elektroautos sind\n    batterieelektrische und Plug-in-Hybrid-Autos zusammen; die Quelldaten haben keine BEV/PHEV-Aufteilung. Gesamtmarkt- und Flotten-\n    zahlen werden abgeleitet (Verkäufe ÷ Anteil; kumulierte Verkäufe), exakt wie in der Arbeit dokumentiert.",
 "). Data: Our World in Data energy & CO₂ datasets, accessed 2026.": "). Daten: Our World in Data Energie- & CO₂-Datensätze, abgerufen 2026.",
 "). Data: World Bank World Development Indicators, accessed 2026.\n    Industrial employment and value added per worker are derived as documented in the paper (labour force × employment rate × industry share).": "). Daten: World Bank World Development Indicators, abgerufen 2026.\n    Industriebeschäftigung und Wertschöpfung pro Arbeitskraft werden wie in der Arbeit dokumentiert abgeleitet (Erwerbspersonen × Erwerbsquote × Industrieanteil).",
 "). Known WDI gaps (China from 2004, US share to 2021) are shown as gaps, never filled.": "). Bekannte WDI-Lücken (China ab 2004, US-Anteil bis 2021) werden als Lücken gezeigt, nie gefüllt.",
 "); 20 business questions, each answered with a\n    different Power BI visual type, are in": "); 20 Geschäftsfragen, jede mit einem\n    anderen Power-BI-Visual-Typ beantwortet, stehen in",
 "+6.7 pp above": "+6.7 pp über",
 ", number for number.": ", Zahl für Zahl.",
 ", so no chart here invents one. Cumulative sales (fleet proxy) and the implied total market (sales ÷ share) are derived exactly as documented in the paper.": ", also erfindet kein Diagramm hier eine. Kumulierte Verkäufe (Flotten-Näherung) und der implizierte Gesamtmarkt (Verkäufe ÷ Anteil) werden exakt wie in der Arbeit dokumentiert abgeleitet.",
 ", with FactGeneration_Full carrying": ", mit FactGeneration_Full und ihren",
 ".\n    This web edition mirrors the Power BI report (star-schema model, DAX measures and page layout in the repo under": ".\n    Diese Web-Ausgabe spiegelt den Power-BI-Bericht (Sternschema-Modell, DAX-Measures und Seitenlayout im Repo unter",
 ". Built by": ". Erstellt von",
 "0–5 d": "0–5 T",
 "1,699 rows · all entities": "1,699 Zeilen · alle Entitäten",
 "10 countries · 1991–2024 · manufacturing share, output and jobs — country buttons, year slider, live.": "10 Länder · 1991–2024 · Fertigungsanteil, Produktion und Arbeitsplätze — Länder-Buttons, Jahres-Slider, live.",
 "10 rows · panel": "10 Zeilen · Panel",
 "10 rows · peer panel": "10 Zeilen · Vergleichspanel",
 "10,732 fact rows": "10,732 Fakt-Zeilen",
 "10-country panel (Germany + 9 comparison countries/aggregates), 1991–2024 · 183-country cross-section for 2023 ·": "10-Länder-Panel (Deutschland + 9 Vergleichsländer/-aggregate), 1991–2024 · 183-Länder-Querschnitt für 2023 ·",
 "100 rows · country × year": "100 Zeilen · Land × Jahr",
 "100% of new cars electric": "100% der Neuwagen elektrisch",
 "100% renewable": "100% erneuerbar",
 "103,886 rows · order × payment": "103,886 Zeilen · Bestellung × Zahlung",
 "112,650 rows · order × item": "112,650 Zeilen · Bestellung × Artikel",
 "11–15 d": "11–15 T",
 "159 rows · country × year": "159 Zeilen · Land × Jahr",
 "16 rows · 2010–2025": "16 Zeilen · 2010–2025",
 "16–20 d": "16–20 T",
 "17 rows · incl. 3 derived": "17 Zeilen · inkl. 3 abgeleitete",
 "183 rows · 2023 cross-section": "183 Zeilen · Querschnitt 2023",
 "2 fact tables": "2 Fakttabellen",
 "2,999 fact rows": "2,999 Fakt-Zeilen",
 "20 of 195 countries ran on ≥ 90% renewable electricity in 2024; seven (Albania, Bhutan, DR Congo, Ethiopia, Iceland, Nepal, Paraguay) reached 100%.": "20 von 195 Ländern liefen 2024 mit ≥ 90% erneuerbarem Strom; sieben (Albanien, Bhutan, DR Kongo, Äthiopien, Island, Nepal, Paraguay) erreichten 100%.",
 "2000 total": "Gesamt 2000",
 "2018 vs 2017": "2018 vs. 2017",
 "2024 total": "Gesamt 2024",
 "213 countries": "213 Länder",
 "213 countries · 36,897 rows · country buttons, year slider and metric switching, all live.": "213 Länder · 36,897 Zeilen · Länder-Buttons, Jahres-Slider und Metrikwechsel, alles live.",
 "213 countries · focus period 2000–2024 ·": "213 Länder · Fokuszeitraum 2000–2024 ·",
 "21–30 d": "21–30 T",
 "25 rows · 2000–2024": "25 Zeilen · 2000–2024",
 "261 rows · all WDI": "261 Zeilen · alle WDI",
 "27 rows · 5 regions": "27 Zeilen · 5 Regionen",
 "3 dimensions": "3 Dimensionen",
 "3 fact tables": "3 Fakttabellen",
 "3 rows": "3 Zeilen",
 "3,095 rows": "3,095 Zeilen",
 "31+ d": "31+ T",
 "315,977 fact rows": "315,977 Fakt-Zeilen",
 "318 rows · × indicator": "318 Zeilen · × Indikator",
 "32,951 rows · 74 categories": "32,951 Zeilen · 74 Kategorien",
 "34 rows · 1991–2024": "34 Zeilen · 1991–2024",
 "340 rows · country × year": "340 Zeilen · Land × Jahr",
 "36,897 fact rows": "36,897 Fakt-Zeilen",
 "36,897 rows": "36,897 Zeilen",
 "4 dimensions": "4 Dimensionen",
 "4 fact tables": "4 Fakttabellen",
 "4 rows · paper panel": "4 Zeilen · Panel der Arbeit",
 "4,870 rows · × indicator": "4,870 Zeilen · × Indikator",
 "5 dimensions": "5 Dimensionen",
 "5,339 rows · all countries": "5,339 Zeilen · alle Länder",
 "64 countries · 2010–2025 · EV sales, market share and the subsidy shock — country buttons, year slider, live.": "64 Länder · 2010–2025 · E-Auto-Verkäufe, Marktanteil und der Förder-Schock — Länder-Buttons, Jahres-Slider, live.",
 "64 countries/aggregates, 2010–2025 — 2,999 fact rows": "64 Länder/Aggregate, 2010–2025 — 2,999 Fakt-Zeilen",
 "64 rows · all entities": "64 Zeilen · alle Entitäten",
 "6–10 d": "6–10 T",
 "7 rows · incl. IsRenewable": "7 Zeilen · inkl. IsRenewable",
 "700 rows · country × year × source": "700 Zeilen · Land × Jahr × Quelle",
 "774 rows · day grain": "774 Zeilen · Tages-Granularität",
 "823 rows · all 64 entities": "823 Zeilen · alle 64 Entitäten",
 "99,441 orders · 112,650 order items · 103,886 payment rows · 99,224 reviews · 32,951 products · 3,095 sellers. Orders placed 4 Sep 2016 – 17 Oct 2018; customers in all 27 Brazilian states.": "99,441 Bestellungen · 112,650 Bestellpositionen · 103,886 Zahlungszeilen · 99,224 Bewertungen · 32,951 Produkte · 3,095 Verkäufer. Bestellungen aufgegeben 4. Sep 2016 – 17. Okt 2018; Kunden in allen 27 brasilianischen Bundesstaaten.",
 "99,441 rows": "99,441 Zeilen",
 "99,441 rows · one per order": "99,441 Zeilen · eine pro Bestellung",
 "A Master's in Artificial Intelligence for Industrial Applications, aimed at one thing: analysis that factory and operations teams can actually use.": "Ein Master in Artificial Intelligence for Industrial Applications mit einem Ziel: Analysen, die Fabrik- und Betriebsteams tatsächlich nutzen können.",
 "A decade of catch-up — EV share 2015 vs 2025 (slope chart)": "Ein Jahrzehnt Aufholjagd — E-Auto-Anteil 2015 vs. 2025 (Steigungsdiagramm)",
 "A fully structured annual panel: two source series — EV sales and EV share of new cars — from Our World in Data (based on the IEA Global EV Outlook), keyed by country and year, plus the paper’s 2022 income cross-section. Wide and long shapes of the same data are kept side by side, as in Projects 1 and 2.": "Ein vollständig strukturiertes Jahrespanel: zwei Quellreihen — E-Auto-Verkäufe und E-Auto-Anteil an Neuwagen — von Our World in Data (basierend auf dem IEA Global EV Outlook), geschlüsselt nach Land und Jahr, plus der Einkommens-Querschnitt 2022 der Arbeit. Breite und lange Formen derselben Daten stehen nebeneinander, wie in Projekt 1 und 2.",
 "A known source gap is kept as-is: November 2016 is near-empty and 2016 is a stub year (Sep–Dec, 267 delivered orders).": "Eine bekannte Quellenlücke bleibt wie sie ist: November 2016 ist fast leer und 2016 ist ein Rumpfjahr (Sep–Dez, 267 gelieferte Bestellungen).",
 "About": "Über mich",
 "Across the full dataset, late orders average 2.57 stars vs 4.29 for on-time orders.": "Im gesamten Datensatz liegen späte Bestellungen im Schnitt bei 2.57 Sternen gegenüber 4.29 für pünktliche Bestellungen.",
 "Actual fleet (cumulative sales)": "Tatsächliche Flotte (kumulierte Verkäufe)",
 "All": "Alle",
 "All months in the selected period combined. November towers over the year (Black Friday); December stays strong, January is the hangover.": "Alle Monate des gewählten Zeitraums zusammen. Der November ragt über das Jahr (Black Friday); der Dezember bleibt stark, der Januar ist der Kater.",
 "All other categories": "Alle anderen Kategorien",
 "Ask Rash": "Rash fragen",
 "Ask about Rashed…": "Frag zu Rashed …",
 "Available": "Verfügbar",
 "Average order value per month": "Durchschnittlicher Bestellwert pro Monat",
 "Avg order value": "Durchschn. Bestellwert",
 "BI & Reporting": "BI & Berichtswesen",
 "Back to the dashboard": "Zurück zum Dashboard",
 "Bengali · English · German (B1)": "Bengalisch · Englisch · Deutsch (B1)",
 "Big, real datasets — each dashboard answers a bank of business questions, one visual per question. Live dashboards open inside this site.": "Große, echte Datensätze — jedes Dashboard beantwortet eine Reihe von Geschäftsfragen, eine Visualisierung pro Frage. Live-Dashboards öffnen sich direkt auf dieser Seite.",
 "Boundaries & model:": "Grenzen & Modell:",
 "Bubble size = orders in the delivery-time band. Reviews fall steadily as delivery slows — and orders delivered late (after the promised date) average 2.57 stars vs 4.29 for on-time orders across the full dataset.": "Blasengröße = Bestellungen im Lieferzeit-Band. Bewertungen fallen stetig, je langsamer die Lieferung wird — und zu spät gelieferte Bestellungen (nach dem versprochenen Datum) liegen im Schnitt bei 2.57 Sternen gegenüber 4.29 für pünktliche Bestellungen im gesamten Datensatz.",
 "Built by": "Erstellt von",
 "CO₂ emissions per capita (tonnes)": "CO₂-Emissionen pro Kopf (Tonnen)",
 "CO₂ per capita": "CO₂ pro Kopf",
 "Carbon intensity": "CO₂-Intensität",
 "Carbon intensity (gCO₂/kWh)": "CO₂-Intensität (gCO₂/kWh)",
 "Carbon intensity of electricity (gCO₂/kWh)": "CO₂-Intensität des Stroms (gCO₂/kWh)",
 "Carbon intensity vs renewable share — Germany": "CO₂-Intensität vs. Anteil Erneuerbarer — Deutschland",
 "Category names were translated from Portuguese to English using the source’s translation table; 610 products have no category in the source and are labelled": "Kategorienamen wurden mit der Übersetzungstabelle der Quelle vom Portugiesischen ins Englische übersetzt; 610 Produkte haben keine Kategorie in der Quelle und sind gekennzeichnet als",
 "Change in manufacturing share (percentage points)": "Veränderung des Fertigungsanteils (Prozentpunkte)",
 "China is the darkest row throughout (peak 32.0% in 2006; still the panel's highest at 24.8% in 2024). The 2009 crisis column pales visibly for the European rows — Germany 17.3%, Italy 13.7%, EU 13.8%, each at or near its row minimum.": "China ist durchgehend die dunkelste Zeile (Spitze 32.0% im Jahr 2006; 2024 mit 24.8% immer noch der höchste Wert des Panels). Die Krisenspalte 2009 verblasst sichtbar bei den europäischen Zeilen — Deutschland 17.3%, Italien 13.7%, EU 13.8%, jede an oder nahe ihrem Zeilenminimum.",
 "Choropleth — revenue by state": "Choropleth — Umsatz nach Bundesstaat",
 "Classification · Evaluation": "Klassifikation · Evaluierung",
 "Click a bar to make that country the main view.": "Klicke auf einen Balken, um dieses Land zur Hauptansicht zu machen.",
 "Click a bar to make that country the main view. Countries without data for the focus year are hidden.": "Klicke auf einen Balken, um dieses Land zur Hauptansicht zu machen. Länder ohne Daten für das Fokusjahr sind ausgeblendet.",
 "Click a bar to make that state the main view. São Paulo alone is 38.3% of all revenue; the top 3 states hold 63.4%.": "Klicke auf einen Balken, um diesen Bundesstaat zur Hauptansicht zu machen. São Paulo allein steht für 38.3% des gesamten Umsatzes; die Top 3 Bundesstaaten halten 63.4%.",
 "Click a bar to slice the whole dashboard to that category. Health & beauty leads on revenue (R$1.23M, 9.3%); bed, bath & table leads on orders (9,272). The top 10 of 74 categories take 62.4% of revenue.": "Klicke auf einen Balken, um das ganze Dashboard auf diese Kategorie zu schneiden. Gesundheit & Schönheit führt beim Umsatz (R$1.23M, 9.3%); Bett, Bad & Tisch führt bei den Bestellungen (9,272). Die Top 10 von 74 Kategorien nehmen 62.4% des Umsatzes.",
 "Coal share": "Kohleanteil",
 "Colour = item revenue in the selected period and category (square-root scale, so small states stay visible). São Paulo alone (R$5.07M) outsells the bottom 24 states combined (R$4.84M), and 13 states each hold under 1% of revenue — yet basket size flips the map: average order value is highest in Paraíba (R$218) and lowest in São Paulo (R$125), because freight makes small baskets uneconomic far from the Southeast. Click a state to slice the dashboard to it. Boundaries: IBGE.": "Farbe = Artikelumsatz im gewählten Zeitraum und in der gewählten Kategorie (Wurzel-Skala, damit kleine Bundesstaaten sichtbar bleiben). São Paulo allein (R$5.07M) verkauft mehr als die untersten 24 Bundesstaaten zusammen (R$4.84M), und 13 Bundesstaaten halten je unter 1% des Umsatzes — doch die Warenkorbgröße dreht die Karte um: Der durchschnittliche Bestellwert ist in Paraíba am höchsten (R$218) und in São Paulo am niedrigsten (R$125), weil Fracht kleine Warenkörbe fern vom Südosten unwirtschaftlich macht. Klicke auf einen Bundesstaat, um das Dashboard darauf zu schneiden. Grenzen: IBGE.",
 "Consistency": "Konsistenz",
 "Constant-price manufacturing VA for the US, China and the world exists for 2015 only in this WDI vintage — kept as published, not interpolated.": "Die Fertigungs-Wertschöpfung zu konstanten Preisen existiert für die USA, China und die Welt in dieser WDI-Version nur für 2015 — wie veröffentlicht belassen, nicht interpoliert.",
 "Contact him": "Kontakt zu ihm",
 "Countries (2022)": "Länder (2022)",
 "Countries (2023)": "Länder (2023)",
 "Countries analysed": "Analysierte Länder",
 "Country (main view)": "Land (Hauptansicht)",
 "Coverage": "Abdeckung",
 "Coverage gaps are real WDI gaps, kept as missing rows rather than filled: Poland’s manufacturing share starts 1995, Japan’s 1994, the US’s 1997, China’s 2004; high-technology exports start 2007.": "Abdeckungslücken sind echte WDI-Lücken, die als fehlende Zeilen belassen statt gefüllt werden: Polens Fertigungsanteil beginnt 1995, Japans 1994, der der USA 1997, Chinas 2004; Hightech-Exporte beginnen 2007.",
 "Coverage gaps are real source gaps, kept as missing rows: a few small markets enter the OWID panel after 2010, and 6 entity-years carry sales without a published share, so no implied market is computed for them.": "Abdeckungslücken sind echte Quelllücken, die als fehlende Zeilen belassen werden: Einige kleine Märkte treten erst nach 2010 in das OWID-Panel ein, und 6 Entitäts-Jahre tragen Verkäufe ohne veröffentlichten Anteil, sodass für sie kein implizierter Markt berechnet wird.",
 "Coverage:": "Abdeckung:",
 "Credit card": "Kreditkarte",
 "Cumulative EV sales (fleet proxy)": "Kumulierte E-Auto-Verkäufe (Flotten-Näherung)",
 "Cumulative electric cars sold": "Kumulierte verkaufte Elektroautos",
 "Cumulative item revenue": "Kumulierter Artikelumsatz",
 "Cumulative sales": "Kumulierte Verkäufe",
 "Customer state": "Bundesstaat des Kunden",
 "Darker = higher share · hover a cell for the exact value · hatched = no data": "Dunkler = höherer Anteil · Zelle hovern für den exakten Wert · schraffiert = keine Daten",
 "Dashboards · Slicers · Bookmarks": "Dashboards · Datenschnitte · Lesezeichen",
 "Data & Code": "Daten & Code",
 "Data Analyst · Erlangen, Germany": "Data Analyst · Erlangen, Deutschland",
 "Data Model": "Datenmodell",
 "Data Modelling": "Datenmodellierung",
 "Data source": "Datenquelle",
 "Data, turned into": "Aus Daten werden",
 "Dataset": "Datensatz",
 "Dataset (Kaggle)": "Datensatz (Kaggle)",
 "Dataset:": "Datensatz:",
 "Debit card": "Debitkarte",
 "Delivered orders in the selected state (the period and category slicers do not apply — this panel is the 2017 → 2018 category bridge, and 2018 covers Jan–Aug purchases against the full 2017). The top 5 gaining and top 3 shrinking categories are shown individually; the other 66 categories are netted into one bar.": "Gelieferte Bestellungen im gewählten Bundesstaat (die Zeitraum- und Kategorie-Slicer gelten nicht — dieses Panel ist die Kategorie-Brücke 2017 → 2018, und 2018 deckt Käufe von Jan–Aug gegenüber dem vollen 2017 ab). Die Top 5 wachsenden und Top 3 schrumpfenden Kategorien werden einzeln gezeigt; die anderen 66 Kategorien sind in einem Balken saldiert.",
 "Delivered orders per month": "Gelieferte Bestellungen pro Monat",
 "Delivery speed vs review score": "Liefergeschwindigkeit vs. Bewertungsnote",
 "Denmark climbed steepest (+73.7 pp); France gained least (+14.4 pp). Poland started last of the four but overtook France by 2024 — the only rank swap.": "Dänemark stieg am steilsten (+73.7 pp); Frankreich gewann am wenigsten (+14.4 pp). Polen startete als Letztes der vier, überholte Frankreich aber bis 2024 — der einzige Rangtausch.",
 "Denmark, not Germany, is the fastest mover of the four.": "Dänemark, nicht Deutschland, ist der schnellste Aufsteiger der vier.",
 "Derived columns are computed in data prep exactly as in the paper, and labelled derivations, not source data: cumulative sales (running sum — the fleet proxy behind the 15-million target), implied total market (EV sales ÷ EV share) and YoY growth.": "Abgeleitete Spalten werden bei der Datenvorbereitung exakt wie in der Arbeit berechnet und als Ableitungen gekennzeichnet, nicht als Quelldaten: kumulierte Verkäufe (laufende Summe — die Flotten-Näherung hinter dem 15-Millionen-Ziel), implizierter Gesamtmarkt (E-Auto-Verkäufe ÷ E-Auto-Anteil) und Wachstum im Jahresvergleich.",
 "Derived in prep: DeliveryDays (delivered date − purchase timestamp), EstimatedDays, the IsLate flag, and per-order ItemCount, ItemRevenue, FreightTotal and PaymentTotal; surrogate keys were assigned to customers, sellers and products.": "Bei der Vorbereitung abgeleitet: DeliveryDays (Lieferdatum − Kauf-Zeitstempel), EstimatedDays, das IsLate-Flag sowie pro Bestellung ItemCount, ItemRevenue, FreightTotal und PaymentTotal; Surrogat-Schlüssel wurden Kunden, Verkäufern und Produkten zugewiesen.",
 "Does being rich mean de-industrialising? Manufacturing share vs income, 183 countries (2023)": "Bedeutet Reichtum Deindustrialisierung? Fertigungsanteil vs. Einkommen, 183 Länder (2023)",
 "Does income explain EV adoption? EV share vs GDP per capita, 59 countries (2022)": "Erklärt Einkommen die E-Auto-Verbreitung? E-Auto-Anteil vs. BIP pro Kopf, 59 Länder (2022)",
 "EV sales": "E-Auto-Verkäufe",
 "EV sales (822 rows) + EV share (816) + the 2022 GDP-per-capita cross-section (59)": "E-Auto-Verkäufe (822 Zeilen) + E-Auto-Anteil (816) + der BIP-pro-Kopf-Querschnitt 2022 (59)",
 "EV share": "E-Auto-Anteil",
 "EV share league table — top 12 countries, 2025": "Liga-Tabelle des E-Auto-Anteils — Top 12 Länder, 2025",
 "EV share of new cars (%)": "E-Auto-Anteil an Neuwagen (%)",
 "EV share of new cars by country — 2025": "E-Auto-Anteil an Neuwagen nach Land — 2025",
 "Each dot is a country (2022, the paper's regression sample). Richer countries adopt more (slope +10.6 pp per log unit of GDP per capita), but income explains only 19% of the variation (R² = 0.189) — and Germany (purple) sits 11.2 pp above its income-predicted share.": "Jeder Punkt ist ein Land (2022, die Regressionsstichprobe der Arbeit). Reichere Länder adoptieren mehr (Steigung +10.6 pp pro Log-Einheit des BIP pro Kopf), aber das Einkommen erklärt nur 19% der Variation (R² = 0.189) — und Deutschland (lila) liegt 11.2 pp über seinem einkommensbasiert prognostizierten Anteil.",
 "Each square is one car in 100. In 2015 the same grid would have shown fewer than one filled square (0.7%); even the 2022 peak year filled only 31.": "Jedes Quadrat ist ein Auto von 100. 2015 hätte dasselbe Raster weniger als ein gefülltes Quadrat gezeigt (0.7%); selbst das Spitzenjahr 2022 füllte nur 31.",
 "Each step is one year of sales added to the fleet. The actual staircase reaches 4,341,480 by end-2025 — 28.9% of the target. The required straight-line path (2,131,704 added every year) would need the fleet to almost double by 2027 (8,604,888).": "Jede Stufe ist ein Jahr an Verkäufen, das zur Flotte hinzukommt. Die tatsächliche Treppe erreicht bis Ende 2025 4,341,480 — 28.9% des Ziels. Der erforderliche geradlinige Pfad (2,131,704 zusätzlich jedes Jahr) würde erfordern, dass sich die Flotte bis 2027 fast verdoppelt (8,604,888).",
 "Electric (BEV + PHEV)": "Elektrisch (BEV + PHEV)",
 "Electric cars are battery-electric (BEV) and plug-in hybrid (PHEV) cars combined —": "Elektroautos sind batterieelektrische (BEV) und Plug-in-Hybrid-Autos (PHEV) zusammen —",
 "Electric cars sold per year": "Verkaufte Elektroautos pro Jahr",
 "Electricity mix — Germany (TWh, stacked)": "Strommix — Deutschland (TWh, gestapelt)",
 "Employment mix — Germany (% of jobs, stacked)": "Beschäftigungsmix — Deutschland (% der Arbeitsplätze, gestapelt)",
 "Energy": "Energie",
 "Erlangen, Germany": "Erlangen, Deutschland",
 "Europe 2025 — EV share by country (tile map)": "Europa 2025 — E-Auto-Anteil nach Land (Kachelkarte)",
 "Every figure on this page matches the companion scientific paper": "Jede Zahl auf dieser Seite stimmt mit der begleitenden wissenschaftlichen Arbeit überein",
 "Every figure on this page matches the linked scientific paper": "Jede Zahl auf dieser Seite stimmt mit der verlinkten wissenschaftlichen Arbeit überein",
 "Every order ever placed — this panel ignores the slicers by design, because the delivered-order scope would hide the leaks. 97.0% of orders end up delivered; the shipped → delivered gap is mostly orders still in transit at the October 2018 snapshot (1,107 with status “shipped”). Another 2,338 orders (2.4%) were neither delivered nor canceled at the snapshot — processing, invoiced, in transit or unavailable.": "Jede je aufgegebene Bestellung — dieses Panel ignoriert die Slicer by design, weil der Umfang gelieferter Bestellungen die Lecks verbergen würde. 97.0% der Bestellungen enden geliefert; die Lücke versandt → geliefert sind meist Bestellungen, die zum Snapshot im Oktober 2018 noch unterwegs waren (1,107 mit Status „shipped“). Weitere 2,338 Bestellungen (2.4%) waren zum Snapshot weder geliefert noch storniert — in Bearbeitung, fakturiert, unterwegs oder nicht verfügbar.",
 "Fact": "Fakt",
 "Falling carbon intensity tracks the renewable build-out.": "Die fallende CO₂-Intensität folgt dem Ausbau der Erneuerbaren.",
 "Fastest climber of the four — 89.2% renewable by 2024.": "Schnellster Aufsteiger der vier — 89.2% erneuerbar bis 2024.",
 "Finance": "Finanzen",
 "Merged PRs: Matplotlib": "Übernommene PRs: Matplotlib",
 ", and active reviews in pandas (": ", und aktive Reviews in pandas (",
 "Fixed comparison — ignores slicers by design": "Fester Vergleich — ignoriert Slicer bewusst",
 "Flat 2025 pace (860,000 / yr)": "Flaches Tempo 2025 (860,000 / Jahr)",
 "Fleet proxied by cumulative sales (the paper's method). Hitting 15m by 2030 needs 2,131,704 sales a year — 2.48× the 2025 pace. At the flat 2025 pace Germany reaches only ~8.6m.": "Flotte angenähert über kumulierte Verkäufe (Methode der Arbeit). 15 Mio. bis 2030 erfordern 2,131,704 Verkäufe pro Jahr — das 2.48-Fache des Tempos von 2025. Beim flachen Tempo von 2025 erreicht Deutschland nur ~8.6 Mio.",
 "Focus": "Schwerpunkt",
 "Focus year": "Fokusjahr",
 "Follows the period and state filters. Credit cards carry 78.5% of all money paid; the average credit-card order is split into 3.5 installments, and 67% of card orders use more than one.": "Folgt den Zeitraum- und Bundesstaat-Filtern. Kreditkarten tragen 78.5% des gesamten bezahlten Geldes; die durchschnittliche Kreditkarten-Bestellung ist in 3.5 Raten aufgeteilt, und 67% der Karten-Bestellungen nutzen mehr als eine.",
 "Four completed studies, all on real published data — code and data on GitHub, preprints published on Zenodo.": "Vier abgeschlossene Studien, alle auf echten veröffentlichten Daten — Code und Daten auf GitHub, Preprints auf Zenodo veröffentlicht.",
 "Free-text review comments in Portuguese, inside the reviews table: 39,073 of the delivered orders carry a written comment, with 14,162 distinct words after cleaning. For the word cloud, comments were lowercased, tokenised (words of 3+ letters) and stripped of Portuguese stopwords. The vocabulary is logistics, not products —": "Freitext-Bewertungskommentare auf Portugiesisch, innerhalb der Bewertungs-Tabelle: 39,073 der gelieferten Bestellungen tragen einen geschriebenen Kommentar, mit 14,162 verschiedenen Wörtern nach der Bereinigung. Für die Wortwolke wurden Kommentare kleingeschrieben, tokenisiert (Wörter mit 3+ Buchstaben) und von portugiesischen Stoppwörtern befreit. Das Vokabular ist Logistik, nicht Produkte —",
 "From 140 cars to 860,000: electric-car sales, market share, the subsidy shock and the road to 15 million by 2030 · 2010–2025 · Germany with France, the UK, the Netherlands, Denmark, Norway, Sweden, China, the US & the EU · Data: Our World in Data / IEA": "Von 140 Autos auf 860,000: Elektroauto-Verkäufe, Marktanteil, der Förder-Schock und der Weg zu 15 Millionen bis 2030 · 2010–2025 · Deutschland mit Frankreich, dem Vereinigten Königreich, den Niederlanden, Dänemark, Norwegen, Schweden, China, den USA & der EU · Daten: Our World in Data / IEA",
 "Full 1991–2024 series by design — the year slider sets the focus year for the KPI cards and single-year panels, not this axis.": "Vollständige Reihe 1991–2024, bewusst so angelegt — der Jahres-Slider setzt das Fokusjahr für die KPI-Karten und Ein-Jahres-Panels, nicht diese Achse.",
 "Full 2000–2024 series — the year slider sets the focus year for the KPI cards and single-year panels, not this axis.": "Vollständige Reihe 2000–2024 — der Jahres-Slider setzt das Fokusjahr für die KPI-Karten und Ein-Jahres-Panels, nicht diese Achse.",
 "Full OWID extract — all 213 countries, same grain and columns as FactCountryYear": "Vollständiger OWID-Auszug — alle 213 Länder, gleiche Granularität und Spalten wie FactCountryYear",
 "Full OWID extract — all 213 countries, same grain and columns as FactGeneration": "Vollständiger OWID-Auszug — alle 213 Länder, gleiche Granularität und Spalten wie FactGeneration",
 "Fully structured source — no free text. The OWID datasets contain no comments, documents or other unstructured content, so no text processing was needed; every value in the model is a published numeric statistic.": "Vollständig strukturierte Quelle — kein Freitext. Die OWID-Datensätze enthalten keine Kommentare, Dokumente oder andere unstrukturierte Inhalte, sodass keine Textverarbeitung nötig war; jeder Wert im Modell ist eine veröffentlichte numerische Statistik.",
 "Fully structured source — no free text. The OWID/IEA panel carries numeric series only; there is no unstructured content to process.": "Vollständig strukturierte Quelle — kein Freitext. Das OWID/IEA-Panel trägt nur numerische Reihen; es gibt keine unstrukturierten Inhalte zu verarbeiten.",
 "Fully structured source — no free text. WDI publishes numeric indicators only; there are no comments, documents or other unstructured content to process.": "Vollständig strukturierte Quelle — kein Freitext. WDI veröffentlicht nur numerische Indikatoren; es gibt keine Kommentare, Dokumente oder andere unstrukturierte Inhalte zu verarbeiten.",
 "Funnel — the order pipeline, all orders": "Trichter — die Bestell-Pipeline, alle Bestellungen",
 "GDP per capita (2011 intl-$, log scale)": "BIP pro Kopf (2011 intl-$, Log-Skala)",
 "GDP per capita, PPP (constant 2021 intl $, log scale)": "BIP pro Kopf, PPP (konstante 2021 intl $, Log-Skala)",
 "GDP per person employed (PPP $)": "BIP pro Erwerbstätigem (PPP $)",
 "GDP per person employed (constant 2017 PPP $)": "BIP pro Erwerbstätigem (konstante 2017 PPP $)",
 "GDP per worker": "BIP pro Arbeitskraft",
 "GDP per worker (PPP)": "BIP pro Arbeitskraft (PPP)",
 "Gained least of the four (+14.4 pp) — nuclear, not renewables, does the heavy lifting.": "Geringster Zuwachs der vier (+14.4 pp) — Kernenergie, nicht Erneuerbare, leistet die Hauptarbeit.",
 "Generation by source — Germany, 2024 (TWh)": "Erzeugung nach Quelle — Deutschland, 2024 (TWh)",
 "Germany EV Adoption Dashboard — From 140 Cars to 860,000, 2010–2025": "Elektroauto-Verbreitung in Deutschland — Dashboard: Von 140 auf 860,000 Autos, 2010–2025",
 "Germany Electric Vehicle Adoption": "Verbreitung von Elektroautos in Deutschland",
 "Germany Energy Transition": "Energiewende in Deutschland",
 "Germany Energy Transition Dashboard — Energiewende 2000–2024": "Energiewende in Deutschland — Dashboard, 2000–2024",
 "Germany Energy Transition — Data Model · Rashed Rana": "Energiewende in Deutschland — Datenmodell · Rashed Rana",
 "Germany Industrial Transition Dashboard — Still the Workshop of Europe? 1991–2024": "Deutschlands industrieller Wandel — Dashboard: Immer noch die Werkstatt Europas? 1991–2024",
 "Germany improved most of the twelve: 6.2% → 58.6% (+52.4 pp, 2000→2024). Brazil stays greenest (87.3%), Saudi Arabia lowest (2.2%).": "Deutschland verbesserte sich von den zwölf am meisten: 6.2% → 58.6% (+52.4 pp, 2000→2024). Brasilien bleibt am grünsten (87.3%), Saudi-Arabien am niedrigsten (2.2%).",
 "Germany's 30.0% ranks only #19 of 59 countries — but its 860,000 cars rank #3 in the world by volume.": "Deutschlands 30.0% liegen nur auf #19 von 59 Ländern — aber seine 860,000 Autos liegen weltweit auf #3 nach Volumen.",
 "Germany's EV Adoption": "Elektroauto-Verbreitung in Deutschland",
 "Germany's Industrial Transition": "Deutschlands industrieller Wandel",
 "Germany’s EV Adoption": "Elektroauto-Verbreitung in Deutschland",
 "Germany’s EV Adoption — Data Model · Rashed Rana": "Elektroauto-Verbreitung in Deutschland — Datenmodell · Rashed Rana",
 "Germany’s Industrial Transition": "Deutschlands industrieller Wandel",
 "Germany’s Industrial Transition — Data Model · Rashed Rana": "Deutschlands industrieller Wandel — Datenmodell · Rashed Rana",
 "GitHub Project": "GitHub-Projekt",
 "GitHub project": "GitHub-Projekt",
 "Grain": "Granularität",
 "Grey = no data (Denmark before 2011)": "Grau = keine Daten (Dänemark vor 2011)",
 "He has completed four data-analysis research papers: Germany's renewable energy transition (2000–2024), German EV adoption, Deutsche Bahn performance (2010–2024), and Germany's industrial transition (1991–2024). All use real published data — see the Papers section above.": "Er hat vier Datenanalyse-Forschungsarbeiten abgeschlossen: Deutschlands Übergang zu erneuerbaren Energien (2000–2024), die Verbreitung von Elektroautos in Deutschland, die Performance der Deutschen Bahn (2010–2024) und Deutschlands industriellen Wandel (1991–2024). Alle nutzen echte veröffentlichte Daten — siehe den Abschnitt Arbeiten oben.",
 "He is a merged contributor to PyTorch (PR #204538) and has active pull requests in pandas and PyTorch. His GitHub: github.com/rashedrana": "Er ist Beitragender zu PyTorch mit übernommener Pull Request (PR #204538) und hat aktive Pull Requests in pandas und PyTorch. Sein GitHub: github.com/rashedrana",
 "He is based in Erlangen, Germany.": "Er lebt in Erlangen, Deutschland.",
 "He is studying for a Master's in Artificial Intelligence for Industrial Applications at OTH Amberg-Weiden, Germany. His bachelor's background is in Computer Science (AIUB).": "Er studiert im Master Artificial Intelligence for Industrial Applications an der OTH Amberg-Weiden, Deutschland. Sein Bachelor-Hintergrund ist Informatik (AIUB).",
 "He speaks Bengali (native), English (fluent) and German (B1, improving).": "Er spricht Bengalisch (Muttersprache), Englisch (fließend) und Deutsch (B1, im Ausbau).",
 "Headcount, attrition and hiring funnel.": "Mitarbeiterzahl, Fluktuation und Recruiting-Funnel.",
 "Heatmap — orders by weekday × hour of day": "Heatmap — Bestellungen nach Wochentag × Stunde des Tages",
 "Heatmap — renewable share (%) of the 12 largest producers": "Heatmap — Anteil Erneuerbarer (%) der 12 größten Produzenten",
 "Hello! I'm Rash, Rashed's assistant. Ask me about his dashboards, skills, research papers or how to contact him.": "Hallo! Ich bin Rash, Rasheds Assistent. Frag mich zu seinen Dashboards, Fähigkeiten, Forschungsarbeiten oder wie du ihn kontaktieren kannst.",
 "Hi! I'm Rash, Rashed's assistant. Ask me about his dashboards, skills or research papers.": "Hi! Ich bin Rash, Rasheds Assistent. Frag mich zu seinen Dashboards, Fähigkeiten oder Forschungsarbeiten.",
 "High-tech export share": "Hightech-Exportanteil",
 "High-tech exports — share of manufactured exports, 2024": "Hightech-Exporte — Anteil an den Fertigungsexporten, 2024",
 "His core stack: Power BI and DAX for dashboards, SQL for data work, Python (pandas, scikit-learn) for analysis and machine learning, and Excel. His specialty is industrial data — turning raw operational data into clear dashboards and decisions.": "Sein Kern-Stack: Power BI und DAX für Dashboards, SQL für Datenarbeit, Python (pandas, scikit-learn) für Analyse und maschinelles Lernen sowie Excel. Seine Spezialität sind Industriedaten — aus rohen Betriebsdaten klare Dashboards und Entscheidungen zu machen.",
 "His dashboard gallery is right on this page. Four dashboards are LIVE: the Germany Energy Transition dashboard (213 countries, 36,897 data rows), Industry Insights on Germany's industrial transition 1991–2024 (10-country panel), EV Adoption — Germany 2010–2025 (64 countries), and Sales Performance on the Olist e-commerce dataset (112,650 order items) — all with slicers and year selectors. HR and Finance dashboards are in build. He also built an IMDb sentiment model with 89.9% accuracy.": "Seine Dashboard-Galerie ist direkt auf dieser Seite. Vier Dashboards sind LIVE: das Dashboard zur Energiewende in Deutschland (213 Länder, 36,897 Datenzeilen), Industry Insights zum industriellen Wandel Deutschlands 1991–2024 (10-Länder-Panel), EV Adoption — Deutschland 2010–2025 (64 Länder) und Sales Performance zum Olist-E-Commerce-Datensatz (112,650 Bestellpositionen) — alle mit Slicern und Jahresauswahl. Die Dashboards HR und Finance sind im Aufbau. Außerdem hat er ein IMDb-Stimmungsmodell mit 89.9% Genauigkeit gebaut.",
 "His skills?": "Seine Fähigkeiten?",
 "Hour of day": "Stunde des Tages",
 "How the dashboard’s Power BI model is structured, and how the data was prepared · Data: Olist Brazilian E-Commerce Public Dataset (Kaggle, CC BY-NC-SA 4.0)": "Wie das Power-BI-Modell des Dashboards aufgebaut ist und wie die Daten vorbereitet wurden · Daten: Olist Brazilian E-Commerce Public Dataset (Kaggle, CC BY-NC-SA 4.0)",
 "How the dashboard’s Power BI model is structured, and how the data was prepared · Data: Our World in Data": "Wie das Power-BI-Modell des Dashboards aufgebaut ist und wie die Daten vorbereitet wurden · Daten: Our World in Data",
 "How the dashboard’s Power BI model is structured, and how the data was prepared · Data: Our World in Data / IEA": "Wie das Power-BI-Modell des Dashboards aufgebaut ist und wie die Daten vorbereitet wurden · Daten: Our World in Data / IEA",
 "How the dashboard’s Power BI model is structured, and how the data was prepared · Data: World Bank WDI": "Wie das Power-BI-Modell des Dashboards aufgebaut ist und wie die Daten vorbereitet wurden · Daten: Weltbank WDI",
 "How the data was cleaned": "Wie die Daten bereinigt wurden",
 "I don't know that one yet — I'm still learning about Rashed. Try asking about his skills, dashboards or research papers, or reach him directly via GitHub: github.com/rashedrana": "Das weiß ich noch nicht — ich lerne noch über Rashed. Frag mich zu seinen Fähigkeiten, Dashboards oder Forschungsarbeiten, oder erreiche ihn direkt über GitHub: github.com/rashedrana",
 "I'm Rashed Rana, a data analyst in Erlangen. I build interactive Power BI dashboards and data research that turn raw operational data into clear next steps.": "Ich bin Rashed Rana, Datenanalyst in Erlangen. Ich erstelle interaktive Power-BI-Dashboards und Datenanalysen, die aus Rohdaten klare nächste Schritte machen.",
 "IMDb model accuracy": "IMDb-Modellgenauigkeit",
 "In 2015 only Norway (22.0%) was past take-off — every other peer sat at or below 3.5%. Norway also gained the most (+75.0 pp), ahead of Denmark (+68.7 pp) and Sweden (+58.6 pp). Germany gained +29.3 pp; the United States the least (+9.3 pp).": "2015 war nur Norwegen (22.0%) über den Take-off hinaus — jeder andere Vergleichswert lag bei oder unter 3.5%. Norwegen gewann auch am meisten (+75.0 pp), vor Dänemark (+68.7 pp) und Schweden (+58.6 pp). Deutschland gewann +29.3 pp; die Vereinigten Staaten am wenigsten (+9.3 pp).",
 "In build": "Im Aufbau",
 "In the full view, cumulative revenue crosses R$10M in May 2018 — 20 months after the first orders — and ends at R$13.2M.": "In der Vollansicht überschreitet der kumulierte Umsatz im Mai 2018 R$10M — 20 Monate nach den ersten Bestellungen — und endet bei R$13.2M.",
 "Industrial data analysis": "Industrielle Datenanalyse",
 "Industrial data is the home turf": "Industriedaten sind mein Heimspiel",
 "Industrial employment": "Industriebeschäftigung",
 "Industrial employment (millions)": "Industriebeschäftigung (Millionen)",
 "Industry": "Industrie",
 "Industry share of GDP": "Industrieanteil am BIP",
 "Item revenue per month": "Artikelumsatz pro Monat",
 "Joins · Window functions": "Joins · Fensterfunktionen",
 "Key columns & contents": "Schlüsselspalten & Inhalte",
 "Key series: manufacturing value added (% of GDP, NV.IND.MANF.ZS) and in constant 2015 US$ (NV.IND.MANF.KD), industry employment shares (SL.IND.EMPL.ZS), GDP per person employed (SL.GDP.PCAP.EM.KD) and high-tech exports (TX.VAL.TECH.MF.ZS).": "Schlüsselreihen: Wertschöpfung der Fertigung (% des BIP, NV.IND.MANF.ZS) und in konstanten 2015 US$ (NV.IND.MANF.KD), Beschäftigungsanteile der Industrie (SL.IND.EMPL.ZS), BIP pro Erwerbstätigem (SL.GDP.PCAP.EM.KD) und Hightech-Exporte (TX.VAL.TECH.MF.ZS).",
 "Languages": "Sprachen",
 "Largest dataset": "Größter Datensatz",
 "Light on code where AI tools help, heavy on the parts that make analysis trustworthy: modelling, measures and a clear story.": "Wenig Code, wo KI-Werkzeuge helfen — viel Gewicht auf dem, was Analysen vertrauenswürdig macht: Modellierung, Kennzahlen und eine klare Geschichte.",
 "Location": "Standort",
 "Long table for all 261 dimension countries: the panel series + the 2023 cross-section indicators": "Lange Tabelle für alle 261 Dimensionsländer: die Panel-Reihen + die Querschnitts-Indikatoren 2023",
 "Long-distance punctuality fell to 62.5% in 2024 even as investment hit a record €18.2 bn.": "Die Pünktlichkeit im Fernverkehr fiel 2024 auf 62.5%, obwohl mit €18.2 bn ein Investitionsrekord erreicht wurde.",
 "Manufacturing VA per industrial worker ($)": "Fertigungs-Wertschöpfung pro Industriearbeitskraft ($)",
 "Manufacturing output": "Fertigungsproduktion",
 "Manufacturing output ($bn, real)": "Fertigungsproduktion (Mrd. $, real)",
 "Manufacturing output (real)": "Fertigungsproduktion (real)",
 "Manufacturing share": "Fertigungsanteil",
 "Manufacturing share by country — 2024": "Fertigungsanteil nach Land — 2024",
 "Manufacturing share of GDP": "Fertigungsanteil am BIP",
 "Manufacturing share of GDP (%)": "Fertigungsanteil am BIP (%)",
 "Manufacturing value added (% of GDP)": "Wertschöpfung der Fertigung (% des BIP)",
 "Manufacturing value added (constant 2015 US$, billions)": "Wertschöpfung der Fertigung (konstante 2015 US$, Milliarden)",
 "Manufacturing's GDP share fell 24.6% → 18.0% (1991–2024) while real output grew — until a post-2018 decline.": "Der BIP-Anteil der Fertigung fiel von 24.6% auf 18.0% (1991–2024), während die reale Produktion wuchs — bis zu einem Rückgang nach 2018.",
 "Master's student in Artificial Intelligence for Industrial Applications at OTH Amberg-Weiden, with a BSc background in Computer Science (AIUB). My focus is data analysis for industry: Power BI dashboards, SQL and Python, with the machine-learning layer my degree adds on top.": "Masterstudent in Artificial Intelligence for Industrial Applications an der OTH Amberg-Weiden, mit BSc-Hintergrund in Informatik (AIUB). Mein Schwerpunkt ist die Datenanalyse für die Industrie: Power-BI-Dashboards, SQL und Python, ergänzt um die Machine-Learning-Ebene, die mein Studium hinzufügt.",
 "Master's student — Artificial Intelligence for Industrial Applications, OTH Amberg-Weiden": "Masterstudent — Artificial Intelligence for Industrial Applications, OTH Amberg-Weiden",
 "Measures · Time intelligence": "Measures · Zeitintelligenz",
 "Merged contributor to PyTorch, Matplotlib, with active pull requests in pandas.": "Beitragender zu PyTorch, Matplotlib mit übernommener Pull Request und aktiven Pull Requests in pandas.",
 "Model documentation for the Power BI edition of this dashboard — the star-schema CSVs, DAX measures,\n    business questions and page layout live in the": "Modelldokumentation für die Power-BI-Ausgabe dieses Dashboards — die Sternschema-CSVs, DAX-Measures,\n    Geschäftsfragen und das Seitenlayout liegen im",
 "Monday is the busiest day (15,701 orders), Saturday the quietest (10,555); ordering peaks at 16:00 and nearly stops between 03:00 and 05:00.": "Montag ist der geschäftigste Tag (15,701 Bestellungen), Samstag der ruhigste (10,555); das Bestellen spitzt sich um 16:00 zu und stoppt zwischen 03:00 und 05:00 fast.",
 "Money reconciles: payments across delivered orders total R$15,422,462 ≈ items R$13,221,498 + freight R$2,198,276 (within 0.02%); the small residual is source rounding and voucher bookkeeping, kept as-is.": "Das Geld geht auf: Zahlungen über gelieferte Bestellungen summieren sich auf R$15,422,462 ≈ Artikel R$13,221,498 + Fracht R$2,198,276 (innerhalb von 0.02%); der kleine Rest ist Quellen-Rundung und Gutschein-Buchhaltung, wie er ist belassen.",
 "Nine relational CSV tables from Kaggle (orders, order items, payments, reviews, customers, sellers, products, category translation, geolocation). Every table was verified row-by-row against the canonical published sizes before use: orders 99,441 · order items 112,650 · payments 103,886 · reviews 99,224 · customers 99,441 · sellers 3,095 · products 32,951 · category translation 71 · geolocation 1,000,163.": "Neun relationale CSV-Tabellen von Kaggle (Bestellungen, Bestellpositionen, Zahlungen, Bewertungen, Kunden, Verkäufer, Produkte, Kategorie-Übersetzung, Geolocation). Jede Tabelle wurde vor der Nutzung Zeile für Zeile gegen die kanonischen veröffentlichten Größen verifiziert: Bestellungen 99,441 · Bestellpositionen 112,650 · Zahlungen 103,886 · Bewertungen 99,224 · Kunden 99,441 · Verkäufer 3,095 · Produkte 32,951 · Kategorie-Übersetzung 71 · Geolocation 1,000,163.",
 "No data / not on simplified map": "Keine Daten / nicht auf der vereinfachten Karte",
 "No gaps in the series used: the paper’s extract is a complete 4 countries × 25 years (2000–2024).": "Keine Lücken in den genutzten Reihen: Der Auszug der Arbeit ist vollständig mit 4 Ländern × 25 Jahren (2000–2024).",
 "Not defined": "Nicht definiert",
 "Oil & other": "Öl & Sonstige",
 "Olist Sales Performance Dashboard — 96,478 Orders, R$13.2M Revenue, 2016–2018": "Olist Sales Performance Dashboard — 96,478 Bestellungen, R$13.2M Umsatz, 2016–2018",
 "Olist Sales Performance — Data Model · Rashed Rana": "Olist Sales Performance — Datenmodell · Rashed Rana",
 "Olist e-commerce · 112,650 order items · revenue, state and category slicers, live.": "Olist E-Commerce · 112,650 Bestellpositionen · Filter für Umsatz, Bundesstaat und Kategorie, live.",
 "One square per country, position ≈ geography · Germany outlined · hover for values": "Ein Quadrat pro Land, Position ≈ Geografie · Deutschland umrandet · hovern für Werte",
 "One tile per country, placed roughly where it sits on the map. The six countries at 50%+ are all northern; Germany (outlined) ranks #14 of the 31 European countries in the panel, above the European median of 22.0%. The bottom is south-eastern: Croatia 5.4%, Romania 5.6%, Bulgaria 6.0%.": "Eine Kachel pro Land, ungefähr dort platziert, wo es auf der Karte liegt. Die sechs Länder bei 50%+ liegen alle im Norden; Deutschland (umrandet) liegt auf #14 der 31 europäischen Länder im Panel, über dem europäischen Median von 22.0%. Das untere Ende ist südöstlich: Kroatien 5.4%, Rumänien 5.6%, Bulgarien 6.0%.",
 "Online — ask me about Rashed": "Online — frag mich über Rashed",
 "Open dashboard →": "Dashboard öffnen →",
 "Open to Data Analyst roles in Germany": "Offen für Data-Analyst-Stellen in Deutschland",
 "Open-source pull requests": "Open-Source-Pull-Requests",
 "Orders": "Bestellungen",
 "Orders placed": "Aufgegebene Bestellungen",
 "Other Renewables": "Sonstige Erneuerbare",
 "Other cars": "Andere Autos",
 "Our World in Data’s energy and CO₂ datasets are a fully structured statistical panel — one row per country-year (and per source) with published numeric measures. The model keeps two sizes side by side: the paper’s 4-country extract (100 country-years) and the full 213-country extract the report is built on.": "Die Energie- und CO₂-Datensätze von Our World in Data sind ein vollständig strukturiertes statistisches Panel — eine Zeile pro Land-Jahr (und pro Quelle) mit veröffentlichten numerischen Kennzahlen. Das Modell hält zwei Größen nebeneinander: den 4-Länder-Auszug der Arbeit (100 Länder-Jahre) und den vollständigen 213-Länder-Auszug, auf dem der Bericht basiert.",
 "Out of every 100 new cars — Germany, 2025 (waffle chart)": "Von je 100 Neuwagen — Deutschland, 2025 (Waffeldiagramm)",
 "Output vs industrial jobs — Germany": "Produktion vs. Industriearbeitsplätze — Deutschland",
 "P&L, cash flow and budget vs actual.": "GuV, Cashflow und Budget vs. Ist.",
 "Papers": "Arbeiten",
 "Payment mix — share of amount paid": "Zahlungsmix — Anteil am bezahlten Betrag",
 "Per-capita emissions fall with the cleaner mix.": "Die Pro-Kopf-Emissionen fallen mit dem saubereren Mix.",
 "Period": "Zeitraum",
 "PivotTables · Reporting": "PivotTables · Berichtswesen",
 "Portfolio": "Portfolio",
 "Note: every figure on this page comes from a real, published dataset.": "Hinweis: Jede Zahl auf dieser Seite stammt aus einem echten, veröffentlichten Datensatz.",
 "Previous website": "Frühere Website",
 "Product category": "Produktkategorie",
 "Productivity — Germany": "Produktivität — Deutschland",
 "GitHub PR contribution": "GitHub PR contribution",
 "Q15 · Bump chart — how the league table moved (manufacturing share rank, 1991 · 2000 · 2010 · 2024)": "Q15 · Bump-Diagramm — wie sich die Rangliste bewegte (Rang des Fertigungsanteils, 1991 · 2000 · 2010 · 2024)",
 "Q16 · Heatmap — manufacturing share of GDP (%), panel countries × 1991–2024": "Q16 · Heatmap — Fertigungsanteil am BIP (%), Panel-Länder × 1991–2024",
 "Q17 · Diverging bar — change in manufacturing share, first year → latest (pp)": "Q17 · Divergierende Balken — Veränderung des Fertigungsanteils, erstes Jahr → neuestes (pp)",
 "Q18 · Small multiples — the same story, ten shapes (manufacturing share 1991–2024, uniform 0–35% scale)": "Q18 · Small Multiples — dieselbe Geschichte, zehn Formen (Fertigungsanteil 1991–2024, einheitliche Skala 0–35%)",
 "Q19 · Tile map — manufacturing share across Europe, 2023 (%)": "Q19 · Kachelkarte — Fertigungsanteil in Europa, 2023 (%)",
 "R$13.2M of item revenue, 96,478 delivered orders, 27 states and 74 product categories · Brazil, Sep 2016 – Aug 2018 · Data: Olist Brazilian E-Commerce Public Dataset (Kaggle, CC BY-NC-SA 4.0)": "R$13.2M Artikelumsatz, 96,478 gelieferte Bestellungen, 27 Bundesstaaten und 74 Produktkategorien · Brasilien, Sep 2016 – Aug 2018 · Daten: Olist Brazilian E-Commerce Public Dataset (Kaggle, CC BY-NC-SA 4.0)",
 "Rashed Rana is a Data Analyst based in Erlangen, Germany. He is a Master's student in Artificial Intelligence for Industrial Applications at OTH Amberg-Weiden, with a BSc background in Computer Science. He builds Power BI dashboards and data-analysis research with Power BI, SQL and Python.": "Rashed Rana ist Datenanalyst mit Sitz in Erlangen, Deutschland. Er ist Masterstudent in Artificial Intelligence for Industrial Applications an der OTH Amberg-Weiden, mit BSc-Hintergrund in Informatik. Er erstellt Power-BI-Dashboards und Datenanalyse-Forschung mit Power BI, SQL und Python.",
 "Rashed Rana — Data Analyst": "Rashed Rana — Datenanalyst",
 "Read the research": "Zur Forschung",
 "Recent work: four data-analysis research papers on German energy, transport and industry, a live energy-transition dashboard over 213 countries, and merged open-source contributions to PyTorch.": "Aktuelle Arbeiten: vier Datenanalyse-Forschungsarbeiten zu Energie, Verkehr und Industrie in Deutschland, ein Live-Dashboard zur Energiewende mit 213 Ländern sowie übernommene Open-Source-Beiträge zu PyTorch.",
 "Rectangle size = item revenue in the selected period and state. The top 15 of 74 categories hold 76.3% of all revenue; the remaining 59 categories share R$3.13M (23.7%). Click a top-12 category to slice the dashboard to it.": "Rechteckgröße = Artikelumsatz im gewählten Zeitraum und Bundesstaat. Die Top 15 von 74 Kategorien halten 76.3% des gesamten Umsatzes; die übrigen 59 Kategorien teilen sich R$3.13M (23.7%). Klicke auf eine Top-12-Kategorie, um das Dashboard darauf zu schneiden.",
 "Renewable share": "Anteil Erneuerbarer",
 "Renewable share (%)": "Anteil Erneuerbarer (%)",
 "Renewable share by country — 2024": "Anteil Erneuerbarer nach Land — 2024",
 "Renewable share of electricity (%)": "Anteil erneuerbarer Energien am Strom (%)",
 "Renewables grew from 6% to 59% of electricity; carbon intensity fell 41% as coal was displaced.": "Erneuerbare wuchsen von 6% auf 59% des Stroms; die CO₂-Intensität fiel um 41%, als Kohle verdrängt wurde.",
 "Required pace (2,131,704 / yr)": "Erforderliches Tempo (2,131,704 / Jahr)",
 "Required path (2,131,704 / yr)": "Erforderlicher Pfad (2,131,704 / Jahr)",
 "Research": "Forschung",
 "Research Paper (repo)": "Forschungsarbeit (Repo)",
 "Research papers": "Forschungsarbeiten",
 "Research papers completed": "Abgeschlossene Forschungsarbeiten",
 "Revenue": "Umsatz",
 "Revenue by customer state — top 12": "Umsatz nach Bundesstaat des Kunden — Top 12",
 "Revenue by product category": "Umsatz nach Produktkategorie",
 "Review scores are averaged per order: the source holds 99,224 review rows for 98,673 orders — 551 orders carry two rows, and the prep averages them.": "Bewertungsnoten werden pro Bestellung gemittelt: Die Quelle hält 99,224 Bewertungszeilen für 98,673 Bestellungen — 551 Bestellungen tragen zwei Zeilen, und die Vorbereitung mittelt sie.",
 "Rows": "Zeilen",
 "Sales": "Vertrieb",
 "San Marino (31.8%) and Ireland (29.8%) top the map, but the structural story is the Central-European belt — Czechia, Slovenia, Switzerland, Germany, Poland, Hungary, Slovakia — forming a contiguous high-share core. Germany ranks #8 of the 43 European countries mapped.": "San Marino (31.8%) und Irland (29.8%) führen die Karte an, aber die strukturelle Geschichte ist der mitteleuropäische Gürtel — Tschechien, Slowenien, die Schweiz, Deutschland, Polen, Ungarn, die Slowakei — der einen zusammenhängenden Kern hoher Anteile bildet. Deutschland liegt auf #8 der 43 kartierten europäischen Länder.",
 "Scientific papers": "Wissenschaftliche Arbeiten",
 "Scope of the figures:": "Umfang der Zahlen:",
 "Scope, stated openly:": "Umfang, offen angegeben:",
 "Seasonality — revenue by calendar month": "Saisonalität — Umsatz nach Kalendermonat",
 "Send": "Senden",
 "Shipped to customer": "An Kunden versandt",
 "Skills": "Fähigkeiten",
 "Slope chart — renewable share 2000 → 2024": "Steigungsdiagramm — Anteil Erneuerbarer 2000 → 2024",
 "Source": "Quelle",
 "Star schema": "Sternschema",
 "Star schema ·": "Sternschema ·",
 "Star schema · Relationships": "Sternschema · Beziehungen",
 "Started last of the four (1.6%) but overtook France by 2024.": "Als Letztes der vier gestartet (1.6%), aber Frankreich bis 2024 überholt.",
 "Stat:": "Statistik:",
 "Steady climb, but the historical pace reaches 80% only in 2039.": "Stetiger Anstieg, aber das historische Tempo erreicht 80% erst 2039.",
 "Step by step to 15 million — fleet vs the required path (step line)": "Schritt für Schritt zu 15 Millionen — Flotte vs. der erforderliche Pfad (Stufenlinie)",
 "Still the workshop of Europe? Manufacturing, jobs and productivity 1991–2024 · Germany with France, Italy, Poland, the UK, the US, China, Japan, the EU & the world · Data: World Bank WDI": "Immer noch die Werkstatt Europas? Fertigung, Arbeitsplätze und Produktivität 1991–2024 · Deutschland mit Frankreich, Italien, Polen, dem Vereinigten Königreich, den USA, China, Japan, der EU & der Welt · Daten: Weltbank WDI",
 "Structured & unstructured data": "Strukturierte & unstrukturierte Daten",
 "Structured data": "Strukturierte Daten",
 "Subsidy cuts caused a 31% sales drop in 2022–2024, followed by a 50.9% rebound in 2025.": "Förderkürzungen verursachten 2022–2024 einen Verkaufsrückgang von 31%, gefolgt von einer Erholung um 50.9% im Jahr 2025.",
 "Table": "Tabelle",
 "Table dictionary": "Tabellenverzeichnis",
 "Takeaway:": "Fazit:",
 "That photo was taken in Paris, by the Seine with the Eiffel Tower behind him.": "Dieses Foto wurde in Paris aufgenommen, an der Seine mit dem Eiffelturm hinter ihm.",
 "The 183-country 2023 cross-section excludes regional aggregates — it is the research paper’s regression sample; the full 261-row dimension keeps every country and aggregate in the extract.": "Der 183-Länder-Querschnitt 2023 schließt regionale Aggregate aus — er ist die Regressionsstichprobe der Forschungsarbeit; die vollständige 261-Zeilen-Dimension behält jedes Land und Aggregat des Auszugs.",
 "The Energiewende in numbers, 2000–2024 · Germany with France, Poland & Denmark · Data: Our World in Data": "Die Energiewende in Zahlen, 2000–2024 · Deutschland mit Frankreich, Polen & Dänemark · Daten: Our World in Data",
 "The World Bank WDI is a fully structured statistical panel — published indicators keyed by country and year. The model keeps two shapes: a wide country-year table for the headline measures, and a long indicator table so any WDI series can be sliced by DimIndicator[Category].": "Die Weltbank WDI ist ein vollständig strukturiertes statistisches Panel — veröffentlichte Indikatoren, geschlüsselt nach Land und Jahr. Das Modell hält zwei Formen: eine breite Länder-Jahr-Tabelle für die Hauptkennzahlen und eine lange Indikator-Tabelle, sodass jede WDI-Reihe über DimIndicator[Category] geschnitten werden kann.",
 "The best way to reach Rashed is through his GitHub profile: github.com/rashedrana. He is interested in Data Analyst opportunities in Germany, especially industrial data roles.": "Am besten erreichst du Rashed über sein GitHub-Profil: github.com/rashedrana. Er interessiert sich für Data-Analyst-Stellen in Deutschland, besonders für Rollen im Bereich Industriedaten.",
 "The boom (2020: +261%), the subsidy shock (2023: −16%, 2024: −19%) and the rebound (2025: +51%) — the paper's central episode.": "Der Boom (2020: +261%), der Förder-Schock (2023: −16%, 2024: −19%) und die Erholung (2025: +51%) — die zentrale Episode der Arbeit.",
 "The dashboard, the QUESTIONS answers and the research paper all read the same source file (": "Das Dashboard, die QUESTIONS-Antworten und die Forschungsarbeit lesen alle dieselbe Quelldatei (",
 "The facts keep": "Die Fakten behalten",
 "The geolocation table (1,000,163 rows) is deliberately": "Die Geolocation-Tabelle (1,000,163 Zeilen) ist absichtlich",
 "The heat of adoption — EV share (%) by country and year (heatmap)": "Die Hitze der Verbreitung — E-Auto-Anteil (%) nach Land und Jahr (Heatmap)",
 "The marketplace ramps through 2017 and spikes in": "Der Marktplatz läuft 2017 hoch und spitzt sich zu in",
 "The road to 15 million — Germany's EV fleet (cumulative sales)": "Der Weg zu 15 Millionen — Deutschlands E-Auto-Flotte (kumulierte Verkäufe)",
 "The source carries no BEV/PHEV split — “EV” means battery-electric and plug-in hybrid combined, and no chart pretends otherwise.": "Die Quelle trägt keine BEV/PHEV-Aufteilung — „EV“ bedeutet batterieelektrisch und Plug-in-Hybrid zusammen, und kein Diagramm tut so, als wäre es anders.",
 "The tipping year clusters on 2020 — Germany, France, the UK, Denmark and the EU27 all first crossed 10% that year. Norway crossed 50% first (2019); by 2025 five of the ten peers sat at 50% or more. The panel median rose from 1.2% (2015) to 44.0% (2025).": "Das Kippjahr ballt sich auf 2020 — Deutschland, Frankreich, das Vereinigte Königreich, Dänemark und die EU27 überschritten in diesem Jahr alle erstmals 10%. Norwegen überschritt 50% zuerst (2019); bis 2025 lagen fünf der zehn Vergleichswerte bei 50% oder mehr. Der Panel-Median stieg von 1.2% (2015) auf 44.0% (2025).",
 "The two facts share the conformed DimCountry and DimYear dimensions; DimSource hangs off FactGeneration only. The report is built on the _Full tables (same schema, all 213 countries); the 4-country tables above are the research paper’s extract.": "Die beiden Fakten teilen die abgestimmten Dimensionen DimCountry und DimYear; DimSource hängt nur an FactGeneration. Der Bericht basiert auf den _Full-Tabellen (gleiches Schema, alle 213 Länder); die 4-Länder-Tabellen oben sind der Auszug der Forschungsarbeit.",
 "The whole car market — Germany (implied)": "Der gesamte Automarkt — Deutschland (impliziert)",
 "The working stack": "Der Tech-Stack",
 "This site is the best overview of his work. For his full CV, please contact him via GitHub: github.com/rashedrana": "Diese Seite ist der beste Überblick über seine Arbeit. Für seinen vollständigen Lebenslauf kontaktiere ihn bitte über GitHub: github.com/rashedrana",
 "Three derived indicators (DimIndicator keys 14–16) are computed in data prep exactly as in the paper: industrial employment = labour force × (1 − unemployment rate) × industry employment share; manufacturing VA per industrial worker uses industry employment as a proxy for manufacturing employment and is labelled an approximation.": "Drei abgeleitete Indikatoren (DimIndicator-Schlüssel 14–16) werden bei der Datenvorbereitung exakt wie in der Arbeit berechnet: Industriebeschäftigung = Erwerbspersonen × (1 − Arbeitslosenquote) × Industriebeschäftigungsanteil; die Fertigungs-Wertschöpfung pro Industriearbeitskraft nutzt die Industriebeschäftigung als Näherung für die Fertigungsbeschäftigung und ist als Näherung gekennzeichnet.",
 "Three facts share the conformed dimensions DimDate, DimCustomer and DimState: an item-grain transaction fact for revenue, an order-grain fact for delivery and review measures, and a payment-grain fact for the money mix. FactPayments also joins the other facts on OrderID.": "Drei Fakten teilen die abgestimmten Dimensionen DimDate, DimCustomer und DimState: ein Transaktions-Fakt auf Artikel-Granularität für den Umsatz, ein Fakt auf Bestell-Granularität für Liefer- und Bewertungskennzahlen und ein Fakt auf Zahlungs-Granularität für den Geld-Mix. FactPayments verbindet sich außerdem über OrderID mit den anderen Fakten.",
 "Too small to rank, but 89.2% renewable — the highest of the four.": "Zu klein für ein Ranking, aber 89.2% erneuerbar — der höchste Wert der vier.",
 "Total fact rows: 2,999. The panel is intrinsically smaller than Projects 1–2 (16 years × 64 entities is everything the source holds) — the count is stated openly, and no rows are padded or interpolated.": "Fakt-Zeilen gesamt: 2,999. Das Panel ist von Natur aus kleiner als bei Projekt 1–2 (16 Jahre × 64 Entitäten ist alles, was die Quelle hergibt) — die Zahl wird offen angegeben, und keine Zeilen werden aufgefüllt oder interpoliert.",
 "Total generation": "Gesamterzeugung",
 "Total market implied by sales ÷ share. The market itself grew 2022→2024 (+6.4%) — the EV dip was a share collapse, not a shrinking market.": "Gesamtmarkt, impliziert aus Verkäufen ÷ Anteil. Der Markt selbst wuchs 2022→2024 (+6.4%) — der E-Auto-Einbruch war ein Anteilskollaps, kein schrumpfender Markt.",
 "Treemap — revenue by product category": "Treemap — Umsatz nach Produktkategorie",
 "Trend chart shows": "Trenddiagramm zeigt",
 "Two fact shapes share the conformed DimCountry and DimYear: source-level generation detail (FactGeneration) alongside country-year indicators that have no source dimension, such as carbon intensity and CO₂ per capita (FactCountryYear).": "Zwei Faktformen teilen die abgestimmten Dimensionen DimCountry und DimYear: Erzeugungsdetails auf Quellenebene (FactGeneration) neben Länder-Jahr-Indikatoren ohne Quellen-Dimension, wie CO₂-Intensität und CO₂ pro Kopf (FactCountryYear).",
 "US$ per worker": "US$ pro Arbeitskraft",
 "University": "Universität",
 "Unstructured data": "Unstrukturierte Daten",
 "View dashboards": "Dashboards ansehen",
 "Waffle — Germany's 2024 electricity mix (1 square = 1%)": "Waffel — Deutschlands Strommix 2024 (1 Quadrat = 1%)",
 "Waterfall — Germany generation bridge 2000 → 2024 (TWh)": "Wasserfall — Deutschlands Erzeugungsbrücke 2000 → 2024 (TWh)",
 "Waterfall — what moved revenue, 2017 → 2018": "Wasserfall — was den Umsatz bewegte, 2017 → 2018",
 "Weekday": "Wochentag",
 "When do people order? — by hour of day": "Wann bestellen die Leute? — nach Stunde des Tages",
 "When do people order? — by weekday": "Wann bestellen die Leute? — nach Wochentag",
 "Wide and long fact shapes share the conformed DimCountry and DimYear dimensions; DimIndicator slices the long facts. DimYear carries the paper’s phase band (Take-off · Boom · Subsidy shock · Rebound).": "Breite und lange Faktformen teilen die abgestimmten Dimensionen DimCountry und DimYear; DimIndicator schneidet die langen Fakten. DimYear trägt das Phasenband der Arbeit (Take-off · Boom · Förder-Schock · Erholung).",
 "Wide and long fact shapes share the conformed DimCountry and DimYear dimensions; DimIndicator slices the long facts. The _Full facts carry the 261-country dimension and the 183-country 2023 cross-section.": "Breite und lange Faktformen teilen die abgestimmten Dimensionen DimCountry und DimYear; DimIndicator schneidet die langen Fakten. Die _Full-Fakten tragen die 261-Länder-Dimension und den 183-Länder-Querschnitt 2023.",
 "Wide table for all 64 entities in the OWID extract (2010–2025), same measures": "Breite Tabelle für alle 64 Entitäten im OWID-Auszug (2010–2025), gleiche Kennzahlen",
 "Wind + Solar share": "Wind- + Solar-Anteil",
 "Word cloud — what customers write in reviews": "Wortwolke — was Kunden in Bewertungen schreiben",
 "Word size = frequency across the 39,073 written comments left on delivered orders (Portuguese stopwords removed; 14,162 distinct words). The vocabulary is delivery-obsessed —": "Wortgröße = Häufigkeit über die 39,073 geschriebenen Kommentare zu gelieferten Bestellungen (portugiesische Stoppwörter entfernt; 14,162 verschiedene Wörter). Das Vokabular ist liefer-besessen —",
 "World map — renewable share of electricity, 2024 (%)": "Weltkarte — Anteil erneuerbarer Energien am Strom, 2024 (%)",
 "Year-on-year sales growth — Germany": "Verkaufswachstum im Jahresvergleich — Deutschland",
 "a noisy drift": "eine verrauschte Drift",
 "a steady trend": "ein stetiger Trend",
 "across 183 countries, income explains almost none of the variation in manufacturing share (OLS on log GDP per capita: slope 0.55, R² = 0.008, p = 0.23). Germany (18.9% at $63,140 per capita in 2023) sits": "Über 183 Länder erklärt das Einkommen fast nichts von der Variation des Fertigungsanteils (OLS auf log BIP pro Kopf: Steigung 0.55, R² = 0.008, p = 0.23). Deutschland (18.9% bei $63,140 pro Kopf im Jahr 2023) liegt",
 "all": "alle",
 "as Project 4 of his Power BI dashboard series.\n    This web edition mirrors the Power BI report (star-schema model, DAX measures and page layout\n    in this project under": "als Projekt 4 seiner Power-BI-Dashboard-Reihe.\n    Diese Web-Ausgabe spiegelt den Power-BI-Bericht (Sternschema-Modell, DAX-Measures und Seitenlayout\n    in diesem Projekt unter",
 "as the interactive companion to the research paper": "als interaktiver Begleiter zur Forschungsarbeit",
 "average 4.69 stars, vs 3.60 for comments about the": "im Schnitt 4.69 Sterne erwähnen, gegenüber 3.60 für Kommentare über das",
 "avg review score": "durchschn. Bewertungsnote",
 "barely a trend — the line wanders": "kaum ein Trend — die Linie irrt",
 "cars sold": "verkaufte Autos",
 "country": "Land",
 "country (2023)": "Land (2023)",
 "country × year": "Land × Jahr",
 "country × year × indicator": "Land × Jahr × Indikator",
 "country × year × source": "Land × Jahr × Quelle",
 "cumulative cars": "kumulierte Autos",
 "customer (order instance)": "Kunde (Bestellinstanz)",
 "dataset on Kaggle": "Datensatz auf Kaggle",
 "day": "Tag",
 "decisions.": "Entscheidungen.",
 "delivered": "gelieferte",
 "delivered orders only — 96,478 of 99,441 (97.0%). The 625 canceled orders and the orders still in transit at the October 2018 snapshot are excluded, so purchase months run Sep 2016 – Aug 2018. Revenue is item price only; freight is reported separately (16.6% on top of item revenue).": "nur gelieferte Bestellungen — 96,478 von 99,441 (97.0%). Die 625 stornierten Bestellungen und die zum Snapshot im Oktober 2018 noch unterwegs befindlichen sind ausgeschlossen, sodass die Kaufmonate von Sep 2016 – Aug 2018 laufen. Umsatz ist nur der Artikelpreis; Fracht wird separat ausgewiesen (16.6% auf den Artikelumsatz).",
 "delivery time (days, band midpoint)": "Lieferzeit (Tage, Bandmitte)",
 "essentially flat on trend": "im Trend im Wesentlichen flach",
 "every bar points left: not one panel country gained manufacturing share. The UK lost most (−8.2 pp), then China (−6.7 pp) and Germany (−6.6 pp); Poland lost least (−3.2 pp).": "Jeder Balken zeigt nach links: Kein einziges Panel-Land gewann Fertigungsanteil. Das Vereinigte Königreich verlor am meisten (−8.2 pp), dann China (−6.7 pp) und Deutschland (−6.6 pp); Polen verlor am wenigsten (−3.2 pp).",
 "every figure uses": "jede Zahl nutzt",
 "folder for completeness.": "Ordner der Vollständigkeit halber.",
 "gCO₂/kWh per yr": "gCO₂/kWh pro Jahr",
 "in FactOrders · 99,224 reviews": "in FactOrders · 99,224 Bewertungen",
 "in the Power BI model (": "im Power-BI-Modell (",
 "in the Power BI star schema in this repo (10-country peer panel plus the full 64-entity dataset). Every figure on this page matches the linked scientific paper,": "im Power-BI-Sternschema in diesem Repo (10-Länder-Vergleichspanel plus der vollständige 64-Entitäten-Datensatz). Jede Zahl auf dieser Seite stimmt mit der verlinkten wissenschaftlichen Arbeit überein,",
 "in the model: it is ZIP-prefix aggregates with many lat/lng samples per prefix — useful for mapping enrichment, not for sales facts. It ships in the project’s": "im Modell: Es sind ZIP-Präfix-Aggregate mit vielen Lat/Lng-Stichproben pro Präfix — nützlich für Karten-Anreicherung, nicht für Verkaufs-Fakten. Sie liegt im Projekt-",
 "in the repo), so every number agrees across the three.": "im Repo), sodass jede Zahl über alle drei übereinstimmt.",
 "indicator": "Indikator",
 "industrial weight is a matter of structure and policy, not income — a rich country does not have to de-industrialise.": "Industrielles Gewicht ist eine Frage von Struktur und Politik, nicht des Einkommens — ein reiches Land muss nicht deindustrialisieren.",
 "its income-predicted share (12.2%).": "seinem einkommensbasiert prognostizierten Anteil (12.2%).",
 "itself.": "selbst.",
 "losing share is universal — only the speed differs.": "Anteilsverlust ist universell — nur das Tempo unterscheidet sich.",
 "manufacturing weight clusters in Central Europe; the west and north-west are pale (France 9.8%, UK 8.2%, Norway 5.6%).": "Das Fertigungsgewicht konzentriert sich in Mitteleuropa; Westen und Nordwesten sind blass (Frankreich 9.8%, Vereinigtes Königreich 8.2%, Norwegen 5.6%).",
 "no data": "keine Daten",
 "not": "nicht",
 "number for number — both are built from the same WDI extract in the project repo.": "Zahl für Zahl — beide basieren auf demselben WDI-Auszug im Projekt-Repo.",
 "order": "Bestellung",
 "order × item": "Bestellung × Artikel",
 "order × payment row": "Bestellung × Zahlungszeile",
 "orders only — 96,478 of the\n    99,441 orders (97.0%); the 625 canceled orders and the orders still in transit at the October 2018\n    snapshot are excluded, so purchase months run Sep 2016 – Aug 2018. Revenue is item price only;\n    freight is shown separately (16.6% on top of item revenue). Delivery and review figures are\n    order-level; an order containing several categories counts once in each of them.\n    The geolocation table (1,000,163 ZIP-prefix rows) is ZIP-level aggregates and is not charted.": "Bestellungen nur — 96,478 der\n    99,441 Bestellungen (97.0%); die 625 stornierten Bestellungen und die zum Snapshot im Oktober 2018 noch unterwegs befindlichen\n    Bestellungen sind ausgeschlossen, sodass die Kaufmonate von Sep 2016 – Aug 2018 laufen. Umsatz ist nur der Artikelpreis;\n    Fracht wird separat gezeigt (16.6% auf den Artikelumsatz). Liefer- und Bewertungszahlen sind\n    auf Bestellebene; eine Bestellung mit mehreren Kategorien zählt einmal in jeder von ihnen.\n    Die Geolocation-Tabelle (1,000,163 ZIP-Präfix-Zeilen) sind Aggregate auf ZIP-Ebene und wird nicht dargestellt.",
 "orders with an OrderStatus column — the delivered-only sales scope (96,478 of 99,441 orders) is applied in the DAX measures, not by deleting rows, so canceled and in-flight analysis stays possible.": "Bestellungen mit einer OrderStatus-Spalte — der Verkaufs-Umfang nur gelieferter Bestellungen (96,478 von 99,441 Bestellungen) wird in den DAX-Measures angewendet, nicht durch Löschen von Zeilen, sodass die Analyse stornierter und laufender Bestellungen möglich bleibt.",
 "output grew on trend": "Produktion wuchs im Trend",
 "output shrank on trend": "Produktion schrumpfte im Trend",
 "pp vs 2000": "pp ggü. 2000",
 "product": "Produkt",
 "productivity rose on trend": "Produktivität stieg im Trend",
 "ranked among the panel countries with data in that year (1991: 5 · 2000: 9 · 2010: 10 · 2024: 9). Germany starts on top, is passed by Japan by 2000 and by China by 2010, and holds #3 in 2024; the UK slides from #4 to last (#9), France from #5 to #8.": "Gereiht unter den Panel-Ländern mit Daten in diesem Jahr (1991: 5 · 2000: 9 · 2010: 10 · 2024: 9). Deutschland startet oben, wird bis 2000 von Japan und bis 2010 von China überholt und hält 2024 #3; das Vereinigte Königreich rutscht von #4 auf den letzten Platz (#9), Frankreich von #5 auf #8.",
 "renewables hold 59 of the 100 squares vs the exact 58.6% (largest-remainder rounding); wind alone is 29 squares.": "Erneuerbare belegen 59 der 100 Quadrate gegenüber den exakten 58.6% (Rundung nach größtem Rest); Wind allein sind 29 Quadrate.",
 "renewables replaced most, but not all, of the fossil/nuclear exit, so Germany generates less electricity overall than in 2000. Bioenergy is split out of “Other renewables” and oil is included, per the raw OWID source columns.": "Erneuerbare ersetzten den größten Teil, aber nicht den gesamten fossilen/nuklearen Ausstieg, sodass Deutschland insgesamt weniger Strom erzeugt als 2000. Bioenergie wird aus „Other renewables“ herausgelöst und Öl einbezogen, gemäß den rohen OWID-Quellspalten.",
 "seller": "Verkäufer",
 "small hydro states dominate the global list — Germany is #55 worldwide but #5 among the 36 large producers (≥ 100 TWh). 27 small island states in the data are not drawn on this simplified map.": "Kleine Wasserkraft-Staaten dominieren die globale Liste — Deutschland ist weltweit #55, aber #5 unter den 36 großen Produzenten (≥ 100 TWh). 27 kleine Inselstaaten in den Daten sind auf dieser vereinfachten Karte nicht eingezeichnet.",
 "source": "Quelle",
 "state": "Bundesstaat",
 "state boundaries © IBGE (territorial meshes, simplified). The matching Power BI package — star schema (315,977 fact rows), DAX measures, page layout spec and 20 business questions, each answered with a different visual type — lives in this project under": "Bundesstaat-Grenzen © IBGE (territoriale Netze, vereinfacht). Das passende Power-BI-Paket — Sternschema (315,977 Fakt-Zeilen), DAX-Measures, Seitenlayout-Spezifikation und 20 Geschäftsfragen, jede mit einem anderen Visual-Typ beantwortet — liegt in diesem Projekt unter",
 "t per yr": "t pro Jahr",
 "t vs 2000": "t ggü. 2000",
 "ten different shapes — Germany, Italy and the EU drop steeply in the 1990s then plateau; France slides almost without pause; the UK's line is the steepest continuous descent; China arcs to a 2006 peak of 32.0%; Poland alone draws a U-turn, dipping to 14.1% in 2002 before recovering to 16.1% by 2024.": "Zehn verschiedene Formen — Deutschland, Italien und die EU fallen in den 1990ern steil und plateauieren dann; Frankreich rutscht fast ohne Pause; die Linie des Vereinigten Königreichs ist der steilste kontinuierliche Abstieg; China beschreibt einen Bogen zur Spitze von 32.0% im Jahr 2006; Polen allein zeichnet eine Kehrtwende, mit einem Tief von 14.1% im Jahr 2002 und einer Erholung auf 16.1% bis 2024.",
 "the bridge closes exactly — 569.0 + (−73.0) = 496.0 TWh. Coal (−190) and the nuclear exit (−170) outweigh wind (+132), solar (+74), bioenergy (+47) and gas (+29).": "Die Brücke schließt exakt — 569.0 + (−73.0) = 496.0 TWh. Kohle (−190) und der Atomausstieg (−170) überwiegen Wind (+132), Solar (+74), Bioenergie (+47) und Gas (+29).",
 "the same transition did not happen ten times — each country has its own shape.": "Derselbe Übergang passierte nicht zehnmal — jedes Land hat seine eigene Form.",
 "the share drifted down": "der Anteil driftete nach unten",
 "the share drifted up": "der Anteil driftete nach oben",
 "the source data has no BEV/PHEV split": "die Quelldaten haben keine BEV/PHEV-Aufteilung",
 "the table was remade from the top — China entered the series in 2004 at 31.5% and never gave the lead back.": "Die Tabelle wurde von oben neu gemacht — China stieg 2004 mit 31.5% in die Reihe ein und gab die Führung nie wieder ab.",
 "the transition is fastest where policy pushed wind and solar.": "Der Übergang ist dort am schnellsten, wo die Politik Wind und Solar vorantrieb.",
 "the whole panel faded since the 1990s; the UK row fades most steadily of all, 16.2% → 8.0% with no recovery column anywhere.": "Das ganze Panel ist seit den 1990ern verblasst; die Zeile des Vereinigten Königreichs verblasst am stetigsten von allen, 16.2% → 8.0% ohne eine einzige Erholungsspalte.",
 "under": "unter",
 "unknown": "unbekannt",
 "vs 2000": "ggü. 2000",
 "wind is the single biggest slice of the mix; nuclear holds none.": "Wind ist der größte einzelne Teil des Mix; Kernenergie hält keinen.",
 "year": "Jahr",
 "· 2016-09-04 → 2018-10-17: year, month, year-month, quarter, weekday, weekend flag": "· 2016-09-04 → 2018-10-17: Jahr, Monat, Jahr-Monat, Quartal, Wochentag, Wochenend-Flag",
 "· Country, ISO_Code — Germany, France, Poland, Denmark": "· Country, ISO_Code — Deutschland, Frankreich, Polen, Dänemark",
 "· Country, ISO_Code, EntityType — Germany, France, UK, Netherlands, Denmark, Norway, Sweden, China, US, EU (27)": "· Country, ISO_Code, EntityType — Deutschland, Frankreich, Vereinigtes Königreich, Niederlande, Dänemark, Norwegen, Schweden, China, USA, EU (27)",
 "· Country, ISO_Code, Region — Germany, France, Italy, Poland, UK, US, China, Japan, EU, World": "· Country, ISO_Code, Region — Deutschland, Frankreich, Italien, Polen, Vereinigtes Königreich, USA, China, Japan, EU, Welt",
 "· CustomerID, CustomerUniqueID — the real person (96,096 distinct people) — plus city, state, ZIP prefix": "· CustomerID, CustomerUniqueID — die echte Person (96,096 verschiedene Personen) — plus Stadt, Bundesstaat, ZIP-Präfix",
 "· Indicator, IndicatorCode, Category, Unit — 13 WDI indicators + GDP per capita PPP + 3 derived": "· Indicator, IndicatorCode, Category, Unit — 13 WDI-Indikatoren + BIP pro Kopf PPP + 3 abgeleitete",
 "· Indicator, IndicatorCode, Category, Unit — EV sales, EV share, GDP per capita 2022": "· Indicator, IndicatorCode, Category, Unit — E-Auto-Verkäufe, E-Auto-Anteil, BIP pro Kopf 2022",
 "· ProductID, CategoryPT/EN, weight, dimensions; 610 products have no category in the source (": "· ProductID, CategoryPT/EN, Gewicht, Maße; 610 Produkte haben keine Kategorie in der Quelle (",
 "· SellerID, city, state, ZIP prefix (2,970 sellers have delivered sales)": "· SellerID, Stadt, Bundesstaat, ZIP-Präfix (2,970 Verkäufer haben gelieferte Verkäufe)",
 "· Source: Our World in Data energy & CO₂ datasets": "· Quelle: Our World in Data Energie- & CO₂-Datensätze",
 "· StateName, Region — all 27 Brazilian states with the five macro-regions": "· StateName, Region — alle 27 brasilianischen Bundesstaaten mit den fünf Makro-Regionen",
 "· Value — the 2 source indicators": "· Value — die 2 Quell-Indikatoren",
 "· Year, Phase — 2010–2025: Take-off 2010–19 · Boom 2020–22 · Subsidy shock 2023–24 · Rebound 2025": "· Year, Phase — 2010–2025: Take-off 2010–19 · Boom 2020–22 · Förder-Schock 2023–24 · Erholung 2025",
 "· every country in the OWID extract": "· jedes Land im OWID-Auszug",
 "· every country/aggregate in the WDI extract, with World Bank region": "· jedes Land/Aggregat im WDI-Auszug, mit Weltbank-Region",
 "· every country/aggregate, flagged Country vs Aggregate (Europe, EU27, Rest of World, World)": "· jedes Land/Aggregat, gekennzeichnet als Country vs. Aggregate (Europa, EU27, Rest der Welt, Welt)",
 "· the report is built on the full OWID extract:": "· der Bericht basiert auf dem vollständigen OWID-Auszug:",
 "— R$987,765 of revenue and 7,289 orders, +63% more orders than October. 2016 covers Sep–Dec only (with a near-empty November, a known gap in the source), and the delivered-order view ends in Aug 2018.": "— R$987,765 Umsatz und 7,289 Bestellungen, +63% mehr Bestellungen als im Oktober. 2016 deckt nur Sep–Dez ab (mit einem fast leeren November, einer bekannten Lücke in der Quelle), und die Ansicht gelieferter Bestellungen endet im Aug 2018.",
 "— downloaded from a public GitHub mirror and verified table by table against the canonical Kaggle release.": "— heruntergeladen von einem öffentlichen GitHub-Spiegel und Tabelle für Tabelle gegen die kanonische Kaggle-Version verifiziert.",
 "— electric car sales and market-share data, sourced by OWID from the": "— Daten zu Elektroauto-Verkäufen und Marktanteilen, von OWID bezogen aus dem",
 "— kept visible, never dropped.": "— sichtbar belassen, nie entfernt.",
 "— stated openly, nothing padded · Source: Our World in Data, based on the IEA Global EV Outlook": "— offen angegeben, nichts aufgefüllt · Quelle: Our World in Data, basierend auf dem IEA Global EV Outlook",
 "— the full analysis, SQL queries and paper live in the": "— die vollständige Analyse, SQL-Abfragen und die Arbeit liegen im",
 "— the largest model of the series · Source: Olist Brazilian E-Commerce Public Dataset (Kaggle)": "— das größte Modell der Reihe · Quelle: Olist Brazilian E-Commerce Public Dataset (Kaggle)",
 "“Other Renewables” is derived during data prep — total renewables − (hydro + wind + solar), i.e. mostly bioenergy and geothermal — computed so the electricity mix stacks exactly to the published totals.": "„Other Renewables“ wird bei der Datenvorbereitung abgeleitet — gesamte Erneuerbare − (Wasser + Wind + Solar), also hauptsächlich Bioenergie und Geothermie — so berechnet, dass der Strommix exakt auf die veröffentlichten Summen stapelt.",
 "See more dashboards": "Weitere Dashboards ansehen",
 "All dashboards": "Alle Dashboards",
 "All dashboards — Rashed Rana": "Alle Dashboards — Rashed Rana",
 "Every dashboard project in one place — live dashboards open inside this site, and new projects are added here as they are finished.": "Alle Dashboard-Projekte an einem Ort — Live-Dashboards öffnen sich direkt auf dieser Seite, und neue Projekte kommen hier dazu, sobald sie fertig sind.",
 "← Back to home": "← Zurück zur Startseite",
 "I'm Rashed Rana, a data analyst in Germany. I build interactive Power BI dashboards and data research that turn raw operational data into clear next steps.": "Ich bin Rashed Rana, Datenanalyst in Deutschland. Ich erstelle interaktive Power-BI-Dashboards und Datenanalysen, die aus Rohdaten klare nächste Schritte machen.",
 "Six years in data analysis, still levelling up": "Sechs Jahre Datenanalyse, und ich lerne immer noch dazu",
 "For about six years I've worked in and around data analysis, from spreadsheets and SQL to the Power BI dashboards on this page. Now I'm going deeper: how far a data analyst can go with AI-assisted analysis, data modelling and ETL pipelines (star schemas, data warehousing, clean DAX semantic models and data quality checks), learning and building to industrial, professional standards, one project at a time.": "Seit etwa sechs Jahren arbeite und beschäftige ich mich mit Datenanalyse, von Tabellenkalkulation und SQL bis zu den Power-BI-Dashboards auf dieser Seite. Jetzt vertiefe ich mich darin, wie weit ein Datenanalyst mit KI-gestützter Analyse, solider Datenmodellierung und ETL-Pipelines kommen kann, Sternschemata, Data Warehousing, saubere semantische DAX-Modelle und Prüfungen der Datenqualität inklusive. Dabei lerne und baue ich nach industriellen, professionellen Standards, ein Projekt nach dem anderen.",
 "I spent about two years as a working-student data analyst at the Zeiss Group in Germany. I am now studying for a Master's in Artificial Intelligence, with a BSc background in Computer Science (AIUB). My focus is data analysis for industry: Power BI dashboards, SQL and Python, with the machine-learning layer my degree adds on top.": "Etwa zwei Jahre lang war ich als Werkstudent im Bereich Datenanalyse bei der Zeiss Group in Deutschland tätig. Aktuell studiere ich einen Master in Künstlicher Intelligenz, mit einem BSc-Hintergrund in Informatik (AIUB). Mein Schwerpunkt ist die Datenanalyse für die Industrie: Power-BI-Dashboards, SQL und Python, ergänzt um die Machine-Learning-Ebene meines Studiums."
};

  var REV = {};
  Object.keys(DICT).forEach(function (k) {
    var v = DICT[k];
    if (!Object.prototype.hasOwnProperty.call(REV, v)) REV[v] = k;
  });

  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, CODE: 1, PRE: 1, NOSCRIPT: 1, TEXTAREA: 1 };
  var lang = "en";
  var busy = false;
  try { lang = localStorage.getItem("site-lang") === "de" ? "de" : "en"; } catch (e) { lang = "en"; }

  function isSkipped(node) {
    var el = node.parentElement;
    while (el) {
      if (SKIP_TAGS[el.tagName]) return true;
      if (el.tagName === "SELECT") return true;
      if (el.getAttribute && el.getAttribute("translate") === "no") return true;
      if (el.id === "i18n-switch") return true;
      el = el.parentElement;
    }
    return false;
  }

  function swapText(node, map) {
    var t = node.nodeValue;
    if (!t) return;
    var core = t.trim();
    if (!core) return;
    var rep = map[core];
    if (rep === undefined || rep === core) return;
    var lead = /^\s*/.exec(t)[0];
    var trail = /\s*$/.exec(t)[0];
    node.nodeValue = lead + rep + trail;
  }

  function walk(root, map) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);
    for (var i = 0; i < nodes.length; i++) {
      if (!isSkipped(nodes[i])) swapText(nodes[i], map);
    }
    // placeholder attributes (e.g. the FAQ chat input)
    if (root.querySelectorAll) {
      var els = root.querySelectorAll("[placeholder]");
      for (var j = 0; j < els.length; j++) {
        var ph = els[j].getAttribute("placeholder");
        if (ph && map[ph.trim()] !== undefined) els[j].setAttribute("placeholder", map[ph.trim()]);
      }
    }
  }

  function apply(map) {
    busy = true;
    walk(document.body, map);
    if (document.title && map[document.title.trim()] !== undefined) {
      document.title = map[document.title.trim()];
    }
    busy = false;
  }

  var observer = new MutationObserver(function (muts) {
    if (busy || lang !== "de") return;
    busy = true;
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (m.type === "characterData") {
        if (!isSkipped(m.target)) swapText(m.target, DICT);
      } else {
        for (var j = 0; j < m.addedNodes.length; j++) {
          var a = m.addedNodes[j];
          if (a.nodeType === 3) { if (!isSkipped(a)) swapText(a, DICT); }
          else if (a.nodeType === 1) walk(a, DICT);
        }
      }
    }
    busy = false;
  });

  function markActive() {
    var bEn = document.getElementById("i18n-en");
    var bDe = document.getElementById("i18n-de");
    if (bEn) bEn.classList.toggle("on", lang === "en");
    if (bDe) bDe.classList.toggle("on", lang === "de");
  }

  function setLang(next) {
    if (next === lang) { markActive(); return; }
    lang = next;
    try { localStorage.setItem("site-lang", lang); } catch (e) {}
    apply(lang === "de" ? DICT : REV);
    document.documentElement.setAttribute("lang", lang === "de" ? "de" : "en");
    markActive();
  }

  function flagEmojiWorks() {
    try {
      var c = document.createElement("canvas");
      c.width = 32; c.height = 32;
      var x = c.getContext("2d");
      x.font = "28px serif";
      x.fillText("\uD83C\uD83C\uDDE7", 0, 28);
      var d = x.getImageData(0, 0, 32, 32).data;
      for (var i = 0; i < d.length; i += 4) {
        var r = d[i], g = d[i + 1], b = d[i + 2], a = d[i + 3];
        if (a > 0 && ((r > 120 && g < 110 && b < 110) || (b > 90 && r < 110 && g < 110))) return true;
      }
    } catch (e) {}
    return false;
  }

  function injectButtons() {
    if (document.getElementById("i18n-switch")) return;
    var style = document.createElement("style");
    style.textContent =
      "#i18n-switch{display:inline-flex;gap:4px;align-items:center;margin-left:12px;margin-right:auto;vertical-align:middle}" +
      "#i18n-switch.fixed{position:fixed;top:10px;right:10px;z-index:9999;margin-left:0;background:rgba(20,20,28,.85);padding:4px;border-radius:999px;backdrop-filter:blur(6px)}" +
      "#i18n-switch button{cursor:pointer;border:1px solid rgba(140,140,160,.45);background:transparent;color:inherit;font-size:13px;line-height:1;padding:5px 9px;border-radius:999px;opacity:.65}" +
      "#i18n-switch button.on{opacity:1;border-color:#5e6ad2;background:rgba(94,106,210,.18);font-weight:600}" +
      "#i18n-switch svg.flg{width:19px;height:13px;border-radius:2px;vertical-align:-2px}";
    document.head.appendChild(style);
    var box = document.createElement("span");
    box.id = "i18n-switch";
    box.setAttribute("translate", "no");
    box.innerHTML =
      '<button type="button" id="i18n-en" title="English" aria-label="English">\uD83C\uDDEC\uD83C\uDDE7 EN</button>' +
      '<button type="button" id="i18n-de" title="Deutsch" aria-label="Deutsch">\uD83C\uDDE9\uD83C\uDDEA DE</button>';
    var logo = document.querySelector("header .logo") || document.querySelector(".logo");
    var header = document.querySelector("header") || document.querySelector("nav");
    if (logo && logo.parentNode) logo.parentNode.insertBefore(box, logo.nextSibling);
    else if (header) header.appendChild(box);
    else { box.classList.add("fixed"); document.body.appendChild(box); }
    document.getElementById("i18n-en").addEventListener("click", function () { setLang("en"); });
    document.getElementById("i18n-de").addEventListener("click", function () { setLang("de"); });
    markActive();
    // Windows' emoji font contains no flags, so there the buttons would
    // show plain "GB"/"DE" letters. Only where the flag emoji cannot
    // render, swap in small SVG flags; phones and Macs keep the original
    // emoji flags untouched.
    if (!flagEmojiWorks()) {
      var gb = '<svg class="flg" viewBox="0 0 60 30" aria-hidden="true"><clipPath id="gb-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><path d="M0,0 v30 h60 v-30 z" fill="#00247d"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#gb-t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>';
      var de = '<svg class="flg" viewBox="0 0 60 30" aria-hidden="true"><rect width="60" height="10" fill="#000"/><rect y="10" width="60" height="10" fill="#DD0000"/><rect y="20" width="60" height="10" fill="#FFCC00"/></svg>';
      document.getElementById("i18n-en").innerHTML = gb + " EN";
      document.getElementById("i18n-de").innerHTML = de + " DE";
    }
  }

  function init() {
    injectButtons();
    if (lang === "de") apply(DICT);
    if (document.documentElement.getAttribute("lang") !== (lang === "de" ? "de" : "en")) {
      document.documentElement.setAttribute("lang", lang === "de" ? "de" : "en");
    }
    if (document.body) observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
