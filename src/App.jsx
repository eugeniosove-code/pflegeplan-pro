import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────────
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;900&family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@400;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#050b12;color:#e8edf5;font-family:'Outfit',sans-serif;overflow-x:hidden}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:#0a1120}
::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:4px}
::-webkit-scrollbar-thumb:hover{background:#2563eb}
input,select{font-family:'Outfit',sans-serif}
input:focus,select:focus{outline:none}
@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes glow{0%,100%{box-shadow:0 0 20px #16a34a30}50%{box-shadow:0 0 40px #16a34a60}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}
.card-hover{transition:all .25s cubic-bezier(.4,0,.2,1)}
.card-hover:hover{transform:translateY(-4px);border-color:rgba(34,197,94,.45)!important;box-shadow:0 24px 48px rgba(0,0,0,.5),0 0 0 1px rgba(34,197,94,.15)!important}
.btn-primary{transition:all .2s cubic-bezier(.4,0,.2,1)}
.btn-primary:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 12px 32px rgba(34,197,94,.35)!important}
.btn-primary:active:not(:disabled){transform:translateY(0)}
.opt-btn{transition:all .18s ease}
.opt-btn:hover:not(.validated){background:rgba(59,130,246,.12)!important;border-color:#3b82f6!important}
`;

// ─────────────────────────────────────────────
// LANGUAGES
// ─────────────────────────────────────────────
const LANGS = [
  {code:"fr",flag:"🇫🇷",label:"Français"},
  {code:"en",flag:"🇬🇧",label:"English"},
  {code:"es",flag:"🇪🇸",label:"Español"},
  {code:"tr",flag:"🇹🇷",label:"Türkçe"},
  {code:"ar",flag:"🇩🇿",label:"العربية"},
  {code:"ro",flag:"🇷🇴",label:"Română"},
  {code:"pl",flag:"🇵🇱",label:"Polski"},
  {code:"ru",flag:"🇷🇺",label:"Русский"},
];

const LANG_NAMES = {fr:"Französisch",en:"Englisch",es:"Spanisch",tr:"Türkisch",ar:"Arabisch",ro:"Rumänisch",pl:"Polnisch",ru:"Russisch"};

// ─────────────────────────────────────────────
// CASE LENGTH CATEGORIES
// length: "kurz" | "mittel" | "lang"
// wordCount guidance: kurz<80, mittel 80-180, lang>180
// ─────────────────────────────────────────────

const CASES = [
// ══════════════════ KURZ (< 80 Wörter DE) ══════════════════
{
  id:1, difficulty:1, length:"kurz",
  title:"Frau Maier – Dyspnoe", tags:["Herzinsuffizienz","Dyspnoe"],
  text_de:`Frau Maier, 74 J., kommt mit Atemnot. SpO2 88 %, schläft auf 3 Kissen (Orthopnoe). Beine geschwollen (Ödeme Grad II). Diagnose: dekompensierte Herzinsuffizienz.`,
  text_fr:`Mme Maier, 74 ans, arrive avec dyspnée. SpO2 88%, dort sur 3 oreillers (orthopnée). Jambes gonflées (œdèmes grade II). Diagnostic : insuffisance cardiaque décompensée.`,
  resources:["Versteht Anweisungen","Nimmt Diuretika zu Hause","Hat Pflegeperson"],
  problems:[
    {id:"P1",nanda:"Beeinträchtigter Gasaustausch",short:"Dyspnoe / Hypoxie"},
    {id:"P2",nanda:"Überschuss an Flüssigkeitsvolumen",short:"Ödeme / Gewichtszunahme"},
  ],
  etiologies:{
    P1:["Dekompensierte Herzinsuffizienz","Lungenödem"],
    P2:["Verminderte Herzleistung","Flüssigkeitsretention"],
  },
  symptoms:{
    P1:["SpO2 88%","Orthopnoe (3 Kissen)","Tachypnoe"],
    P2:["Ödeme Grad II","Gewichtszunahme"],
  },
  ziele:{
    P1:["SpO2 ≥ 94% innerhalb 24 h","Patient atmet ruhiger (subjektiv)"],
    P2:["Gewichtsabnahme 0,5 kg/Tag","Ödeme nehmen sichtbar ab nach 3 Tagen"],
  },
  massnahmen:{
    P1:["Oberkörperhochlagerung 30–45°","O₂-Gabe nach AVO","SpO2-Monitoring alle 2 h","Atemübungen (Lippenbremse)"],
    P2:["Tägliche Gewichtskontrolle","Flüssigkeitsbilanzierung","Diuretika nach AVO verabreichen","Beinlagerung hochstellen"],
  },
},
{
  id:2, difficulty:1, length:"kurz",
  title:"Herr Jung – Postop. Schmerz", tags:["Schmerz","postoperativ"],
  text_de:`Herr Jung, 55 J., einen Tag nach Appendektomie. Schmerzen NRS 7. Bewegt sich kaum, Gefahr der Pneumonie. Wunde trocken, Verband sauber.`,
  text_fr:`M. Jung, 55 ans, J1 post-appendicectomie. Douleur NRS 7. Ne bouge presque pas, risque de pneumonie. Plaie sèche, pansement propre.`,
  resources:["Kooperativ","Versteht Atemübungen","Sonst gesund"],
  problems:[
    {id:"P1",nanda:"Akuter Schmerz",short:"Postoperativer Schmerz NRS 7"},
    {id:"P2",nanda:"Pneumonierisiko",short:"Flachatmung / Sekretretention"},
  ],
  etiologies:{
    P1:["Operative Gewebeverletzung","Entzündungsreaktion"],
    P2:["Schonende Flachatmung durch Schmerz","Immobilität"],
  },
  symptoms:{
    P1:["NRS 7","Schonhaltung","Grimassieren"],
    P2:["Flache Atemzüge","Husten vermieden"],
  },
  ziele:{
    P1:["NRS ≤ 3 innerhalb 1 h nach Analgesie","Patient bewegt sich gezielt"],
    P2:["Atemgeräusche bds. frei nach 48 h","Kein Fieber"],
  },
  massnahmen:{
    P1:["Analgesie nach Schmerzschema (NRS)","Schmerz alle 2 h erheben","Lagerung optimieren","Wärmeapplikation bei Bedarf"],
    P2:["Inzentivspirometer stündlich","Atemübungen anleiten","Frühmobilisation","Vibrationsmassage"],
  },
},
{
  id:3, difficulty:1, length:"kurz",
  title:"Frau Kaya – Harninkontinenz", tags:["Inkontinenz","Demenz"],
  text_de:`Frau Kaya, 82 J., leichte Demenz. Findet Toilette nicht. Nässe mehrfach täglich. Hautröte inguinal (Mazerierung).`,
  text_fr:`Mme Kaya, 82 ans, démence légère. Ne trouve pas les toilettes. Fuites plusieurs fois par jour. Rougeur inguinale (macération).`,
  resources:["Kann gehen","Versteht einfache Anweisungen","Tochter besucht täglich"],
  problems:[
    {id:"P1",nanda:"Funktionelle Harninkontinenz",short:"Inkontinenz durch Orientierungslosigkeit"},
    {id:"P2",nanda:"Beeinträchtigte Hautintegrität",short:"Mazerierung / Hautröte"},
  ],
  etiologies:{
    P1:["Demenz → findet Toilette nicht","Kognitive Beeinträchtigung"],
    P2:["Feuchtigkeit durch Inkontinenz","Reibung durch Inkontinenzmaterial"],
  },
  symptoms:{
    P1:["Mehrfach täglich nass","Desorientiert im Haus"],
    P2:["Rötung inguinal","Mazeration sichtbar"],
  },
  ziele:{
    P1:["Keine Inkontinenz tagsüber nach Toilettenplan","Patient findet Toilette mit Hilfe"],
    P2:["Haut intakt, keine Rötung nach 5 Tagen"],
  },
  massnahmen:{
    P1:["Toilettenplan alle 2 h","Toilette gut kennzeichnen (Bild+Schrift)","Orientierungshilfen im Zimmer"],
    P2:["Hautschutzpaste (Zinkoxid)","Häufiger Inkontinenzmaterialwechsel","Hautpflege nach jedem Wechsel","Wäsche pH-neutral"],
  },
},

// ══════════════════ MITTEL (80-180 Wörter DE) ══════════════════
{
  id:4, difficulty:1, length:"mittel",
  title:"Herr Müller – Herzinsuffizienz", tags:["Herzinsuffizienz","Angst","Mobilität"],
  text_de:`Herr Klaus Müller, 72 J., wird mit zunehmender Atemnot und geschwollenen Beinen aufgenommen. Er leidet seit 5 Jahren an chronischer Herzinsuffizienz (NYHA III). Gewicht +3 kg in 3 Tagen. Er schläft auf 3 Kissen, wirkt ängstlich und sagt: „Ich bekomme keine Luft mehr." RR 160/95, Puls 98, SpO2 89 %. Ödeme Grad II. Kann kaum 10 m gehen ohne Pause.`,
  text_fr:`M. Klaus Müller, 72 ans, admis pour dyspnée croissante et jambes enflées. Insuffisance cardiaque chronique (NYHA III) depuis 5 ans. Poids +3 kg en 3 jours. Dort sur 3 oreillers, semble anxieux : « Je n'arrive plus à respirer. » TA 160/95, pouls 98, SpO2 89%. Œdèmes grade II. Peut à peine marcher 10 m sans pause.`,
  resources:["Herzinsuffizienz bekannt","Nimmt Diuretika","Versteht Anweisungen","Hat Pflegeperson zu Hause"],
  problems:[
    {id:"P1",nanda:"Beeinträchtigter Gasaustausch",short:"Dyspnoe / Hypoxie"},
    {id:"P2",nanda:"Überschuss an Flüssigkeitsvolumen",short:"Ödeme / Gewichtszunahme"},
    {id:"P3",nanda:"Angst",short:"Ängstlichkeit / Kontrollverlust"},
    {id:"P4",nanda:"Eingeschränkte körperliche Mobilität",short:"Bewegungseinschränkung"},
  ],
  etiologies:{
    P1:["Dekompensierte Herzinsuffizienz","Lungenödem"],
    P2:["Verminderte Pumpleistung des Herzens","Flüssigkeitseinlagerung"],
    P3:["Atemnot → Todesangst","Kontrollverlust über eigenen Körper"],
    P4:["Dyspnoe bei Belastung","Schwäche durch Herzinsuffizienz"],
  },
  symptoms:{
    P1:["SpO2 89%","Orthopnoe (3 Kissen)","Tachypnoe"],
    P2:["Gewichtszunahme +3 kg","Ödeme Grad II"],
    P3:["Äußert 'Keine Luft'","Angespannte Mimik","Unruhe"],
    P4:["Max. 10 m Gehstrecke","Benötigt Pause"],
  },
  ziele:{
    P1:["SpO2 ≥ 94% innerhalb 24 h","Patient berichtet subjektive Atembeschwerden besser"],
    P2:["Gewichtsreduktion 0,5 kg/Tag","Ödeme nehmen ab in 3 Tagen"],
    P3:["Patient beschreibt Angst in Worten","Sichtbar ruhigere Körperhaltung"],
    P4:["Patient geht 50 m ohne Pause nach 5 Tagen"],
  },
  massnahmen:{
    P1:["Oberkörperhochlagerung 30–45°","O₂ nach AVO","SpO2-Monitoring","Atemübungen (Lippenbremse)"],
    P2:["Tägliche Gewichtskontrolle","Flüssigkeitsbilanzierung","Diuretika nach AVO","Natriumarme Ernährung"],
    P3:["Ruhige Umgebung schaffen","Erklärungen zu Therapie geben","Angstgespräch (aktives Zuhören)","Bei Patient bleiben"],
    P4:["Schrittweise Mobilisation","Gehtraining mit Pausen","Energiesparende Maßnahmen","Rollator bei Bedarf"],
  },
},
{
  id:5, difficulty:1, length:"mittel",
  title:"Frau Schmidt – Schlaganfall / Hemiplegie", tags:["Apoplex","Hemiplegie","Dysphagie"],
  text_de:`Frau Anna Schmidt, 68 J., nach ischämischem Schlaganfall auf die Reha verlegt. Linksseitige Hemiplegie: Arm und Bein kaum beweglich. Schluckbeschwerden (Dysphagie) – hustet beim Essen. Spricht, wirkt aber niedergeschlagen, weint häufig: „Ich bin eine Last für alle." Braucht Hilfe beim Anziehen, Waschen, Essen. SpO2 96 %, RR 145/85.`,
  text_fr:`Mme Anna Schmidt, 68 ans, transférée en rééducation après AVC ischémique. Hémiplégie gauche : bras et jambe à peine mobiles. Dysphagie – tousse lors des repas. Parle mais semble déprimée, pleure souvent : « Je suis un fardeau pour tout le monde. » Besoin d'aide pour s'habiller, se laver, manger. SpO2 96%, TA 145/85.`,
  resources:["Kann sprechen","Rechte Seite funktionsfähig","Familie unterstützend","Motiviert für Reha"],
  problems:[
    {id:"P1",nanda:"Eingeschränkte körperliche Mobilität",short:"Hemiplegie links"},
    {id:"P2",nanda:"Beeinträchtigtes Schlucken",short:"Dysphagie / Aspirationsgefahr"},
    {id:"P3",nanda:"Situationsbedingte geringe Selbstachtung",short:"Niedergeschlagenheit"},
    {id:"P4",nanda:"Selbstversorgungsdefizit: Körperpflege",short:"Hilfe bei ADL"},
  ],
  etiologies:{
    P1:["Hirnschaden durch Ischämie","Läsion motorischer Kortex links"],
    P2:["Beeinträchtigte Schluckkoordination durch Hirnschaden"],
    P3:["Rollenverlust","Abhängigkeit von anderen","Körperfunktionsverlust"],
    P4:["Motorische Einschränkung linke Seite"],
  },
  symptoms:{
    P1:["Kein aktives Bewegen links","Spastik Grad I-II"],
    P2:["Hustet beim Schlucken","Verschluckt sich bei Flüssigkeiten"],
    P3:["Weint häufig","Äußert 'Ich bin eine Last'"],
    P4:["Braucht volle Unterstützung bei Körperpflege"],
  },
  ziele:{
    P1:["Linker Arm bewegt sich 10° aktiv nach 7 Tagen","Transfer mit 1 Person möglich nach 2 Wochen"],
    P2:["Keine Aspiration unter angepasster Konsistenz"],
    P3:["Patient nennt 1 eigene Ressource nach Gespräch"],
    P4:["Patient übernimmt Gesicht waschen selbst nach 5 Tagen"],
  },
  massnahmen:{
    P1:["Lagerungswechsel alle 2 h","Aktivierende Pflege (Bobath)","Physiotherapie täglich","Bewegungsübungen betroffene Seite"],
    P2:["Angedickte Flüssigkeiten (Andickungsmittel)","Sitzposition 90° beim Essen","Logopädie","Aspirationsüberwachung"],
    P3:["Wertschätzendes Gespräch","Ressourcen hervorheben","Psychologischen Dienst einbeziehen","Bezugspflege"],
    P4:["Aktivierende Körperpflege","Rechte Seite anleiten","Schrittweise Aufgaben übertragen","Erfolge loben"],
  },
},
{
  id:6, difficulty:2, length:"mittel",
  title:"Herr Bauer – Diabetischer Fuß", tags:["Diabetes","Wunde","Wissensmangel"],
  text_de:`Herr Thomas Bauer, 58 J., Diabetes mellitus Typ 2 seit 12 Jahren. Aufnahme wegen Fußulkus rechts (Wagner II): 3×2 cm, gelbliche Sekretion, fauliger Geruch. Keine Schmerzen (Polyneuropathie). HbA1c 9,8 %. Isst unregelmäßig, kennt seine Diät kaum. Fragt: „Warum heilt das nicht?"`,
  text_fr:`M. Thomas Bauer, 58 ans, diabétique type 2 depuis 12 ans. Admis pour ulcère du pied droit (Wagner II) : 3×2 cm, sécrétion jaunâtre, odeur fétide. Aucune douleur (polyneuropathie). HbA1c 9,8%. Mange irrégulièrement, connaît peu son régime. Demande : « Pourquoi ça ne cicatrise pas ? »`,
  resources:["Motiviert zu lernen","Hat Krankenversicherung","Kann lesen und schreiben"],
  problems:[
    {id:"P1",nanda:"Beeinträchtigte Gewebeperfusion",short:"Diabetisches Fußulkus"},
    {id:"P2",nanda:"Wissensdefizit",short:"Unkenntnis Diabetesmanagement"},
    {id:"P3",nanda:"Infektionsrisiko",short:"Wundinfektion / Sepsisgefahr"},
  ],
  etiologies:{
    P1:["Mikroangiopathie durch Diabetes","Polyneuropathie → kein Schmerzwarnsignal"],
    P2:["Keine strukturierte Diabetesschulung","Mangelndes Selbstmanagement"],
    P3:["Offene Wunde mit Keimbesiedlung","Schlechte Immunabwehr bei Hyperglykämie"],
  },
  symptoms:{
    P1:["Wunde 3×2 cm ohne Heilungstendenz","Gelbliche Sekretion, fauliger Geruch"],
    P2:["HbA1c 9,8%","Fragt 'Warum heilt das nicht?'","Unregelmäßiges Essen"],
    P3:["Fauliger Geruch","Rötung am Wundrand","Wärme lokal"],
  },
  ziele:{
    P1:["Wundgröße −20% nach 2 Wochen","Kein Foetor nach 3 Tagen"],
    P2:["Patient nennt 3 Grundregeln der Diabetesdiät nach Schulung"],
    P3:["Kein Fieber, kein CRP-Anstieg nach 5 Tagen"],
  },
  massnahmen:{
    P1:["Wundversorgung nach Standard (feuchte Wundauflage)","Druckentlastung (Schuh)","BZ-Kontrolle 4× täglich","Vitalzeichen täglich"],
    P2:["Diabetesschulung organisieren","Ernährungsberatung","Schriftliche Infos mitgeben","Selbstmonitorings zeigen"],
    P3:["Aseptische Wundversorgung","Wundabstrich","Antibiotika nach AVO","Keimzahl dokumentieren"],
  },
},
{
  id:7, difficulty:2, length:"mittel",
  title:"Frau Hoffmann – Demenz & Sturzgefahr", tags:["Demenz","Sturzgefahr","Inkontinenz"],
  text_de:`Frau Elsa Hoffmann, 84 J., Pflegeheim, Alzheimer-Demenz GDS 5. Zeitlich/örtlich desorientiert, erkennt Tochter nicht immer. Nachts sehr unruhig, läuft umher (Wandering), mehrfach gestürzt. Tagsüber somnolent. Harninkontinenz. Aggressiv bei Körperpflege. Kann alleine essen (mit Aufsicht).`,
  text_fr:`Mme Elsa Hoffmann, 84 ans, EHPAD, démence Alzheimer GDS 5. Désorientation temporo-spatiale, ne reconnaît pas toujours sa fille. Très agitée la nuit, déambule, est tombée plusieurs fois. Somnolente le jour. Incontinence urinaire. Agressive lors des soins.`,
  resources:["Kann alleine essen","Spricht noch","Tochter besucht täglich"],
  problems:[
    {id:"P1",nanda:"Sturzgefahr",short:"Sturz durch Wandering"},
    {id:"P2",nanda:"Chronische Verwirrtheit",short:"Desorientierung durch Demenz"},
    {id:"P3",nanda:"Funktionelle Harninkontinenz",short:"Inkontinenz durch Demenz"},
    {id:"P4",nanda:"Pflegeabhängigkeit",short:"Aggression bei Körperpflege"},
  ],
  etiologies:{
    P1:["Kognitive Beeinträchtigung","Nächtliche Unruhe","Unsicherer Gang"],
    P2:["Alzheimer-Demenz","Neuronale Degeneration"],
    P3:["Vergisst Toilettengang","Findet Toilette nicht"],
    P4:["Kognitive Einschränkung","Angst vor Berührung"],
  },
  symptoms:{
    P1:["Mehrere Stürze in der Vorgeschichte","Wandering nachts"],
    P2:["Erkennt Tochter nicht","Weiß nicht wo sie ist"],
    P3:["Nasse Kleidung täglich","Kann Harndrang nicht äußern"],
    P4:["Schlägt bei Pflege um sich","Schreit"],
  },
  ziele:{
    P1:["Kein Sturz in der Nacht nach Sicherheitsmaßnahmen"],
    P2:["Patient wirkt ruhiger nach Validationsarbeit"],
    P3:["Kein Einnässen tagsüber nach Toilettenplan"],
    P4:["Körperpflege gelingt ohne Aggression nach Biografie-Anpassung"],
  },
  massnahmen:{
    P1:["Niedrigbett","Sturzmatten","Bewegungssensor","Nachtlicht","Sicherheitsweste bei Bedarf"],
    P2:["Validation nach Feil","Orientierungshilfen (Fotos, Schilder)","Biografie-Arbeit","Gleiche Bezugspflegeperson"],
    P3:["Toilettenplan alle 2 h","Toilette kennzeichnen (Bild)","Passendes Inkontinenzmaterial"],
    P4:["Ruhige Sprache","Körperpflege nach Biografie anpassen","Musik einsetzen","Angehörige einbeziehen"],
  },
},

// ══════════════════ LANG (> 180 Wörter DE) ══════════════════
{
  id:8, difficulty:2, length:"lang",
  title:"Herr Krause – COPD-Exazerbation", tags:["COPD","Dyspnoe","Rauchen","Erschöpfung"],
  text_de:`Herr Werner Krause, 65 Jahre alt, Raucher (40 Packungsjahre), wird notfallmäßig mit einer akuten COPD-Exazerbation aufgenommen. Er hat seit Jahren COPD Grad III (GOLD). Aktuell hustet er stark mit gelbgrünem, zähem Auswurf. Atemfrequenz 28/min, SpO2 85 %, pCO2 erhöht laut Blutgasanalyse. Er sitzt vorgebeugt im Kutschersitz und stützt sich auf seinen Knien ab. Er kann kaum sprechen – jedes Wort kostet ihn eine Atempause. Er hat Angst zu sterben und sagt zwischen zwei Atemzügen: „Ich… krieg… keine… Luft…mehr." Zu Hause hat er einen Heimsauerstoff und ein Inhalationsgerät. Er gibt zu, weiter zu rauchen trotz Warnungen seines Arztes. Seine Ehefrau steht weinend daneben und bittet das Team um Hilfe. Der Patient ist zunehmend erschöpft – es besteht die Gefahr einer hyperkapnischen respiratorischen Insuffizienz mit möglicher NIV-Indikation.`,
  text_fr:`M. Werner Krause, 65 ans, fumeur (40 paquets-années), est admis en urgence pour une exacerbation aiguë de BPCO. Il est atteint de BPCO stade III (GOLD) depuis des années. Il tousse violemment avec des expectorations épaisses jaune-verdâtres. FR 28/min, SpO2 85%, PCO2 élevé à la gazométrie. Il est assis penché en avant en position du cocher, les coudes sur les genoux. Il peut à peine parler – chaque mot nécessite une pause respiratoire. Il a peur de mourir et dit entre deux respirations : « Je… n'arrive… plus… à… respirer. » À domicile, il dispose d'oxygène et d'un nébuliseur. Il admet continuer à fumer malgré les avertissements de son médecin. Sa femme se tient à ses côtés en pleurant. Le patient est de plus en plus épuisé – risque d'insuffisance respiratoire hypercapnique avec possible indication de VNI.`,
  resources:["Hat Heimsauerstoff und Inhalationsgerät","Kennt Inhalationstechnik","Ehefrau unterstützend","Noch kommunikationsfähig"],
  problems:[
    {id:"P1",nanda:"Ineffektive Atemwegsclearance",short:"Sekretverhalt / zäher Auswurf"},
    {id:"P2",nanda:"Beeinträchtigter Gasaustausch",short:"Hypoxie / Hyperkapnie"},
    {id:"P3",nanda:"Erschöpfung",short:"Respiratorische Erschöpfung"},
    {id:"P4",nanda:"Unwirksames Gesundheitsmanagement",short:"Weiterrauchen trotz COPD"},
    {id:"P5",nanda:"Angst",short:"Todesangst"},
  ],
  etiologies:{
    P1:["Bronchospasmus","Überproduktion viskösen Sekrets","Infekt"],
    P2:["Ventilations-Perfusions-Mismatch","Air Trapping","Atemmuskelerschöpfung"],
    P3:["Erhöhte Atemarbeit dauerhaft","Hypoxie","Schlafentzug"],
    P4:["Nikotinabhängigkeit","Mangelnde Krankheitseinsicht","Verdrängung"],
    P5:["Akute Atemnot","Kontrollverlust","Todesgedanken"],
  },
  symptoms:{
    P1:["Gelbgrüner zäher Auswurf","Rasselgeräusche bds.","Starker Husten"],
    P2:["SpO2 85%","pCO2 erhöht","Zyanose","AF 28/min"],
    P3:["Kutschersitz","Kann kaum sprechen","Erschöpfte Mimik"],
    P4:["Gibt weiterrauchen zu","Keine Rauchstopp-Absicht"],
    P5:["Äußert 'Keine Luft mehr'","Angespannte Körperhaltung","Zittern"],
  },
  ziele:{
    P1:["Patient kann nach Atemtherapie effektiv abhusten"],
    P2:["SpO2 ≥ 90% innerhalb 2 h unter kontrollierter O₂-Gabe"],
    P3:["Patient kann 3 Sätze ohne Pause sprechen nach 24 h"],
    P4:["Patient nimmt Beratungsangebot zur Rauchentwöhnung an"],
    P5:["Patient wirkt ruhiger und äußert Vertrauen in das Team"],
  },
  massnahmen:{
    P1:["Inhalation Bronchodilatoren nach AVO","Atemphysiotherapie (PEP-Ausatmung)","Kutschersitz / Torwartstellung","Absaugen bei Bedarf"],
    P2:["O₂ kontrolliert 1–2 L/min nach AVO","SpO₂ kontinuierlich monitoren","BGA kontrollieren","NIV-Bereitschaft"],
    P3:["Kutschersitz unterstützen","Energiesparende Lagerung","Ruhephasen einplanen","Keine unnötige Belastung"],
    P4:["Motivierendes Gespräch (MI)","Rauchentwöhnung anbieten","Infomaterial geben","Hausarzt informieren"],
    P5:["Beim Patienten bleiben","Ruhige klare Kommunikation","Erklären was getan wird","Angehörige einbeziehen"],
  },
},
{
  id:9, difficulty:3, length:"lang",
  title:"Herr Richter – Palliative Pflege / Prostatakarzinom", tags:["Palliativ","Schmerz","Sterbebegleitung","Angehörige"],
  text_de:`Herr Friedrich Richter, 75 Jahre alt, leidet an einem metastasierten Prostatakarzinom (Knochen- und Lymphknotenmetastasen). Er befindet sich in einer palliativen Situation ohne kurative Therapieoption. Die Knochenschmerzen sind trotz bestehender Schmerztherapie (Morphin retard 30 mg 2×täglich) schlecht eingestellt – NRS 9/10 bei Bewegung, NRS 6 in Ruhe. Er schläft kaum noch. Er isst sehr wenig (ca. 400 kcal/Tag). Er spricht offen über seine Angst vor dem Sterben und fragt: „Werde ich leiden?" Seine Frau Helga ist täglich anwesend und wirkt erschöpft und überfordert. Sie weint heimlich auf dem Flur. Der Patient hat keine Patientenverfügung und ist unsicher über seine Wünsche. Der palliativmedizinische Konsildienst wurde noch nicht einbezogen. Der Patient äußert: „Ich möchte zu Hause sterben." Er hat noch zwei erwachsene Kinder, die in anderen Städten wohnen.`,
  text_fr:`M. Friedrich Richter, 75 ans, souffre d'un cancer de la prostate métastasé (métastases osseuses et ganglionnaires). Situation palliative sans option curative. Douleurs osseuses mal contrôlées malgré morphine LP 30 mg 2×/j : NRS 9/10 à la mobilisation, NRS 6 au repos. Il ne dort presque plus. Mange très peu (env. 400 kcal/j). Parle ouvertement de sa peur de mourir : « Est-ce que je vais souffrir ? » Sa femme Helga est présente chaque jour, épuisée et dépassée. Elle pleure dans le couloir. Pas de directives anticipées. Désire mourir à domicile. Deux enfants adultes dans d'autres villes.`,
  resources:["Kommunikationsfähig","Ehefrau täglich anwesend","Motiviert eigene Wünsche zu äußern"],
  problems:[
    {id:"P1",nanda:"Chronischer Schmerz",short:"Tumorschmerz NRS 9"},
    {id:"P2",nanda:"Unausgeglichener Ernährungszustand",short:"Mangelernährung / Kachexie"},
    {id:"P3",nanda:"Angst vor dem Tod",short:"Sterbeangst"},
    {id:"P4",nanda:"Antizipatorische Trauer",short:"Trauer der Angehörigen"},
    {id:"P5",nanda:"Entscheidungskonflikt",short:"Keine Patientenverfügung / Heimwunsch"},
  ],
  etiologies:{
    P1:["Knochenmetastasen","Neuropathischer Schmerzanteil","Unzureichende Schmerztherapie"],
    P2:["Tumoranorexie","Schmerzen beim Essen","Erschöpfung"],
    P3:["Bewusstsein der Unheilbarkeit","Ungewissheit über Sterben"],
    P4:["Bevorstehender Verlust des Partners","Überforderung"],
    P5:["Fehlende Vorabplanung","Wunsch nach Heimkehr vs. medizinische Versorgung"],
  },
  symptoms:{
    P1:["NRS 9 bei Bewegung","Schlaflosigkeit durch Schmerz","Schonhaltung"],
    P2:["400 kcal/Tag","Sichtbarer Gewichtsverlust","Kraftlosigkeit"],
    P3:["Fragt 'Werde ich leiden?'","Weint","Schlafdurchbrüche durch Angst"],
    P4:["Frau weint auf Flur","Wirkt überfordert","Vernachlässigt sich selbst"],
    P5:["Keine Patientenverfügung","Äußert Heimwunsch ohne konkreten Plan"],
  },
  ziele:{
    P1:["Schmerz NRS ≤ 4 in Ruhe und bei Bewegung durch angepasste Schmerztherapie"],
    P2:["Nahrungsaufnahme ≥ 800 kcal/Tag durch individuelle Maßnahmen"],
    P3:["Patient äußert, sich im Gespräch verstanden zu fühlen"],
    P4:["Angehörige erhalten gezieltes Entlastungsangebot"],
    P5:["Patientenverfügung / Vorausverfügung erstellt in Absprache mit Team"],
  },
  massnahmen:{
    P1:["Schmerztherapie nach WHO-Schema anpassen","Bedarfsmedikation sicherstellen","Schmerzerhebung NRS 4× täglich","Schonende Lagerung / Positionswechsel"],
    P2:["Lieblingsessen erfragen","Kleine Portionen / häufig","Hochkalorische Trinknahrung","Appetitstimulation (Dexamethason nach AVO)"],
    P3:["Regelmäßige Sterbebegleitung","Seelsorge anbieten","Fragen offen beantworten","Wünsche erfragen und dokumentieren"],
    P4:["Angehörigengespräch führen","Entlastungsmöglichkeiten zeigen","Selbstfürsorge anregen","Psychoonkologischen Dienst einbeziehen"],
    P5:["Palliativkonsil einleiten","Patientenverfügung besprechen","SAPV prüfen","Heimkehr-Planung beginnen (Pflegedienst, Hausarzt)"],
  },
},
{
  id:10, difficulty:3, length:"lang",
  title:"Frau Engel – Sepsis / Intensivstation", tags:["Sepsis","Intensiv","Delirium","Multiorganversagen"],
  text_de:`Frau Renate Engel, 67 Jahre alt, wird aus der Notaufnahme auf die Intensivstation verlegt. Diagnose: Sepsis (Ursprung: Harnwegsinfektion mit E. coli). Sie ist intubiert und beatmet (FiO2 0,5, PEEP 8). Puls 118/min, RR 85/55 mmHg (trotz Noradrenalin 0,3 µg/kg/min), Temperatur 39,8°C, Laktat 4,2 mmol/L. Oligurie (Urin < 20 ml/h trotz Volumengabe). Krea steigt (akutes Nierenversagen). Leber- und Gerinnungswerte verändert. Ihr Mann ist im Wartezimmer und fragt verzweifelt: „Wird sie überleben?" Sie ist nicht ansprechbar (sediert, Glasgow Coma Scale 8 ohne Sedierung). Es liegt eine Patientenverfügung vor, die besagt, sie wolle keine lebensverlängernden Maßnahmen bei dauerhafter Hilflosigkeit. Das Team berät im ethischen Konsil. Pflegebedarf: vollständige Übernahme aller ADL, lückenlose Überwachung, Prävention sekundärer Komplikationen.`,
  text_fr:`Mme Renate Engel, 67 ans, transférée des urgences en réanimation. Diagnostic : sepsis (origine : infection urinaire à E. coli). Intubée et ventilée (FiO2 0,5, PEEP 8). Pouls 118/min, TA 85/55 mmHg malgré noradrénaline 0,3 µg/kg/min, T° 39,8°C, lactate 4,2 mmol/L. Oligurie (< 20 ml/h malgré remplissage). Créatinine en hausse (IRA). Fonction hépatique et coagulation altérées. Son mari attend et demande : « Va-t-elle survivre ? » Patiente sédatée, non éveillable (GCS 8 sans sédation). Directive anticipée : pas de prolongation artificielle en cas d'incapacité permanente. Concertation éthique en cours.`,
  resources:["Patientenverfügung vorhanden","Ehemann als Ansprechpartner","Früher gesund und aktiv"],
  problems:[
    {id:"P1",nanda:"Beeinträchtigte spontane Ventilation",short:"Beatmungspflicht / Respiratorische Insuffizienz"},
    {id:"P2",nanda:"Ineffektive Gewebeperfusion",short:"Septischer Schock / Multiorganversagen"},
    {id:"P3",nanda:"Flüssigkeits-/Elektrolytungleichgewicht",short:"Oligurie / Nierenversagen"},
    {id:"P4",nanda:"Pflegeabhängigkeit (vollständig)",short:"Komplette ADL-Übernahme"},
    {id:"P5",nanda:"Familiäre Bewältigungsstörung",short:"Angehöriger in Krise"},
  ],
  etiologies:{
    P1:["Sepsis-assoziiertes Lungenversagen (ARDS)","Erschöpfung Atemmuskulatur"],
    P2:["E.-coli-Bakteriämie","Vasodilatation durch Zytokinsturm","Myokarddepression"],
    P3:["Sepsis-assoziiertes Nierenversagen","Hypoperfusion der Niere"],
    P4:["Intubation und Sedierung","Vollständige Immobilität"],
    P5:["Lebensbedrohliche Erkrankung der Partnerin","Informationsmangel"],
  },
  symptoms:{
    P1:["Intubiert/beatmet","SpO2 unter FiO2 0,5","Atemarbeitszeichen vor Intubation"],
    P2:["RR 85/55 trotz Noradrenalin","Laktat 4,2","Temperatur 39,8°C","Tachykardie 118"],
    P3:["Urin < 20 ml/h","Steigende Kreatininwerte","Ödeme"],
    P4:["Vollständig auf Pflege angewiesen","GCS 8"],
    P5:["Ehemann verzweifelt im Wartezimmer","Fragt nach Prognose"],
  },
  ziele:{
    P1:["Stabile Beatmungsparameter, Weaning vorbereiten sobald möglich"],
    P2:["RR > 65 mmHg unter Therapie","Laktat-Abfall < 2 mmol/L nach 6 h (Sepsis-Bundle)"],
    P3:["Urinproduktion ≥ 0,5 ml/kg/h nach 6 h","Nierenretentionsparameter stabilisieren"],
    P4:["Alle sekundären Komplikationen verhindert (Dekubitus, Pneumonie, Thrombose)"],
    P5:["Ehemann erhält verständliche Information und Unterstützungsangebot"],
  },
  massnahmen:{
    P1:["Beatmungsmanagement (Lungenprotektiv: TV 6ml/kg, PEEP)","Regelmäßige BGA","Absaugmanagement","Mund- und Schleimhautpflege"],
    P2:["Sepsis-Bundle (Antibiotika in 1h, Laktat, Blutkulturen)","Noradrenalin titrieren","Volumengabe nach Protokoll","Fiebermanagement"],
    P3:["Genaue Bilanzierung","Renale Ersatztherapie vorbereiten","Nephrologisches Konsil","Medikamentendosierung anpassen"],
    P4:["Umlagerung alle 2 h","Mundpflege 4× täglich","Dekubitus-/Thromboseprophylaxe","Augenpflege","Physiotherapie passiv"],
    P5:["Angehörigengespräch täglich (Arzt+Pflege)","Besuch ermöglichen","Seelsorge anbieten","Patientenverfügung gemeinsam besprechen"],
  },
},
];

// ─────────────────────────────────────────────
// UTILITIES
// ─────────────────────────────────────────────
const getYear = (d) => {
  if (!d) return 1;
  const m = (Date.now() - new Date(d)) / (1000*60*60*24*30.4);
  return m < 12 ? 1 : m < 24 ? 2 : 3;
};
const maxDiff = y => y;

// Shuffle array
const shuffle = a => [...a].sort(() => Math.random()-.5);

// PESR step definitions — includes Ziele + Maßnahmen
const PESR_STEPS = [
  {key:"case",    label:"Fallbeispiel lesen", icon:"📋", color:"#38bdf8"},
  {key:"resources",label:"Ressourcen (R)",   icon:"🌿", color:"#4ade80"},
  {key:"problems", label:"Probleme — P",     icon:"⚠️",  color:"#f87171"},
  {key:"etiology", label:"Ätiologie — E",    icon:"🔍", color:"#fb923c"},
  {key:"symptoms", label:"Symptome — S",     icon:"🩺", color:"#facc15"},
  {key:"ziele",    label:"Ziele — R",        icon:"🎯", color:"#34d399"},
  {key:"massnahmen",label:"Maßnahmen — M",   icon:"💊", color:"#818cf8"},
  {key:"summary",  label:"Auswertung",       icon:"🏆", color:"#fbbf24"},
];

// ─────────────────────────────────────────────
// EUGENIO CHAT
// ─────────────────────────────────────────────
function EugenioPanel({lang, context, onClose}) {
  const [msgs, setMsgs] = useState([{
    role:"assistant",
    text: lang==="fr"
      ? "Ciao! 👋 Je suis **Eugenio**, ton assistant IA spécialisé en Pflegeplanung. Qu'est-ce que je peux t'expliquer ?"
      : "Ciao! 👋 Ich bin **Eugenio**, dein KI-Assistent für die Pflegeplanung. Was soll ich dir erklären?"
  }]);
  const [inp, setInp] = useState("");
  const [loading, setLoading] = useState(false);
  const end = useRef();
  useEffect(() => end.current?.scrollIntoView({behavior:"smooth"}), [msgs]);

  const send = async () => {
    if (!inp.trim() || loading) return;
    const q = inp; setInp(""); setLoading(true);
    setMsgs(p => [...p, {role:"user", text:q}]);
    try {
      const langName = LANG_NAMES[lang] || "Französisch";
      const sys = `Du bist Eugenio, ein freundlicher, geduldiger Pflegepädagoge für Azubis in Deutschland (Pflegefachkraft 3-jährige Ausbildung). Du erklärst immer das PESR-Schema: P=Problem (NANDA), E=Ätiologie, S=Symptome/Ressourcen, R=Ressourcen/Ziele + Maßnahmen (M). Antworte IMMER zweisprachig: zuerst Deutsch (🇩🇪), dann ${langName} (🌍). Nutze einfache Sprache, Analogien, Beispiele. Max 200 Wörter je Sprache. Kontext: ${context||"Pflegeplanung PESR"}.`;
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json","x-api-key":process.env.REACT_APP_ANTHROPIC_KEY,"anthropic-version":"2023-06-01"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:1000,
          system: sys,
          messages: [...msgs, {role:"user",text:q}]
            .map(m => ({role:m.role==="assistant"?"assistant":"user", content:m.text.replace(/\*\*/g,"")}))
        })
      });
      const d = await r.json();
      setMsgs(p => [...p, {role:"assistant", text: d.content?.[0]?.text || "Entschuldigung, Fehler."}]);
    } catch { setMsgs(p => [...p, {role:"assistant", text:"⚠️ Verbindungsfehler."}]); }
    setLoading(false);
  };

  return (
    <div style={{
      position:"fixed", bottom:88, right:20, width:360, maxHeight:500,
      background:"linear-gradient(160deg,#0d1f14 0%,#071312 100%)",
      border:"1px solid #16a34a50", borderRadius:20, zIndex:999,
      display:"flex", flexDirection:"column",
      boxShadow:"0 32px 80px rgba(0,0,0,.7), 0 0 0 1px rgba(22,163,74,.1)",
      animation:"slideIn .3s ease"
    }}>
      {/* header */}
      <div style={{
        padding:"14px 16px", display:"flex", alignItems:"center", gap:10,
        background:"linear-gradient(90deg,#15803d,#166534)",
        borderRadius:"20px 20px 0 0",
        borderBottom:"1px solid #16a34a40"
      }}>
        <div style={{
          width:40,height:40,borderRadius:12,
          background:"rgba(0,0,0,.3)", display:"flex",alignItems:"center",
          justifyContent:"center", fontSize:20, flexShrink:0
        }}>🤖</div>
        <div style={{flex:1}}>
          <div style={{color:"#fff",fontWeight:700,fontFamily:"'Outfit',sans-serif",fontSize:15}}>Eugenio</div>
          <div style={{color:"#86efac",fontSize:11}}>● Online — KI-Pflegepädagoge</div>
        </div>
        <button onClick={onClose} style={{background:"rgba(0,0,0,.3)",border:"none",color:"#fff",width:28,height:28,borderRadius:8,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
      </div>
      {/* messages */}
      <div style={{flex:1,overflowY:"auto",padding:"12px 14px",display:"flex",flexDirection:"column",gap:10}}>
        {msgs.map((m,i) => (
          <div key={i} style={{
            alignSelf:m.role==="user"?"flex-end":"flex-start",
            maxWidth:"87%",
            background:m.role==="user"
              ? "linear-gradient(135deg,#15803d,#166534)"
              : "rgba(255,255,255,.05)",
            border:m.role==="assistant"?"1px solid rgba(255,255,255,.08)":"none",
            padding:"10px 14px", borderRadius:m.role==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px",
            color:"#e2e8f0", fontSize:13, lineHeight:1.6, whiteSpace:"pre-wrap"
          }}>{m.text}</div>
        ))}
        {loading && <div style={{color:"#4ade80",fontSize:12,padding:"4px 10px",fontStyle:"italic"}}>Eugenio tippt… ✍️</div>}
        <div ref={end}/>
      </div>
      {/* input */}
      <div style={{padding:"10px 12px",borderTop:"1px solid rgba(255,255,255,.06)",display:"flex",gap:8}}>
        <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()}
          placeholder="Stell eine Frage…"
          style={{
            flex:1, background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.1)",
            borderRadius:10, padding:"9px 12px", color:"#f1f5f9", fontSize:13
          }}/>
        <button onClick={send} disabled={loading} style={{
          background:"linear-gradient(135deg,#16a34a,#15803d)",
          border:"none",borderRadius:10,width:40,height:40,
          color:"#fff",cursor:"pointer",fontSize:18,
          display:"flex",alignItems:"center",justifyContent:"center",
          opacity:loading?0.5:1
        }}>➤</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// OPTION BUTTON
// ─────────────────────────────────────────────
function OptBtn({label, selected, correct, wrong, validated, onClick}) {
  let bg = "rgba(255,255,255,.03)";
  let border = "rgba(255,255,255,.1)";
  let iconEl = <span style={{fontSize:14,opacity:.4}}>○</span>;
  if (validated) {
    if (correct) { bg="#14532d30"; border="#22c55e80"; iconEl=<span style={{fontSize:14}}>✅</span>; }
    else if (wrong) { bg="#7f1d1d30"; border="#ef444480"; iconEl=<span style={{fontSize:14}}>❌</span>; }
    else { iconEl=<span style={{fontSize:14,opacity:.3}}>○</span>; }
  } else if (selected) {
    bg="rgba(59,130,246,.12)"; border="#3b82f6aa";
    iconEl=<span style={{fontSize:14,color:"#60a5fa"}}>◉</span>;
  }
  return (
    <button className={`opt-btn ${validated?"validated":""}`} onClick={onClick}
      style={{
        background:bg, border:`1.5px solid ${border}`, borderRadius:10,
        padding:"11px 14px", color:"#e2e8f0", fontSize:13, cursor:validated?"default":"pointer",
        textAlign:"left", display:"flex", alignItems:"flex-start", gap:10, width:"100%",
        lineHeight:1.5
      }}>
      {iconEl}
      <span style={{flex:1}}>{label}</span>
    </button>
  );
}

// ─────────────────────────────────────────────
// STEP WRAPPER
// ─────────────────────────────────────────────
function StepWrap({stepIdx, total, title, subtitle, color, icon, score, onPrev, onNext, nextLabel, onEugenio, children}) {
  const pct = Math.round((stepIdx/total)*100);
  return (
    <div style={{animation:"fadeUp .35s ease",maxHeight:"72vh",overflowY:"auto",
      background:"linear-gradient(160deg,#111827 0%,#0a0f1a 100%)",
      border:"1px solid rgba(255,255,255,.07)", borderRadius:20, padding:24,
      boxShadow:"0 24px 64px rgba(0,0,0,.5)"}}>
      {/* progress bar */}
      <div style={{marginBottom:20}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,alignItems:"center"}}>
          <div style={{display:"flex",gap:6}}>
            {PESR_STEPS.map((s,i) => (
              <div key={s.key} style={{
                width:i===stepIdx?28:6, height:6, borderRadius:3,
                background:i<stepIdx?"#22c55e":i===stepIdx?color:"rgba(255,255,255,.1)",
                transition:"all .3s ease"
              }}/>
            ))}
          </div>
          {score!=null && (
            <div style={{
              background:score>=70?"#14532d30":score>=50?"#713f1230":"#7f1d1d30",
              border:`1px solid ${score>=70?"#22c55e50":score>=50?"#f59e0b50":"#ef444450"}`,
              borderRadius:8, padding:"3px 10px", fontSize:12, fontWeight:700,
              color:score>=70?"#4ade80":score>=50?"#fbbf24":"#f87171"
            }}>{score}%</div>
          )}
        </div>
        <div style={{height:3,background:"rgba(255,255,255,.06)",borderRadius:2,overflow:"hidden"}}>
          <div style={{
            width:`${pct}%`, height:"100%", borderRadius:2,
            background:`linear-gradient(90deg,${color}80,${color})`,
            transition:"width .4s ease"
          }}/>
        </div>
      </div>

      {/* title */}
      <div style={{marginBottom:20}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
          <div style={{
            width:36,height:36,borderRadius:10,
            background:`${color}20`, border:`1px solid ${color}40`,
            display:"flex",alignItems:"center",justifyContent:"center",fontSize:18
          }}>{icon}</div>
          <h2 style={{color:"#f1f5f9",fontSize:17,fontWeight:700,fontFamily:"'Outfit',sans-serif"}}>{title}</h2>
        </div>
        {subtitle && <p style={{color:"#4ade80",fontSize:13,marginLeft:46}}>{subtitle}</p>}
      </div>

      <div style={{marginBottom:24}}>{children}</div>

      {/* actions */}
      <div style={{display:"flex",gap:10,justifyContent:"space-between",flexWrap:"wrap"}}>
        <div style={{display:"flex",gap:8}}>
          {onPrev && (
            <button onClick={onPrev} style={{
              background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.1)",
              borderRadius:10,padding:"9px 18px",color:"#94a3b8",cursor:"pointer",fontSize:13
            }}>← Zurück</button>
          )}
          <button onClick={onEugenio} style={{
            background:"rgba(22,163,74,.1)",border:"1px solid rgba(22,163,74,.3)",
            borderRadius:10,padding:"9px 16px",color:"#4ade80",
            cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",gap:6
          }}>🤖 Eugenio</button>
        </div>
        {onNext && (
          <button className="btn-primary" onClick={onNext} style={{
            background:`linear-gradient(135deg,${color}cc,${color})`,
            border:"none",borderRadius:10,padding:"10px 24px",color:"#fff",
            cursor:"pointer",fontSize:13,fontWeight:600,
            boxShadow:`0 4px 16px ${color}40`
          }}>{nextLabel||"Weiter →"}</button>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// EXERCISE ENGINE — Full PESR + Ziele + Maßnahmen
// ─────────────────────────────────────────────
function ExerciseEngine({caseData, lang, onComplete, onEugenio}) {
  const [step, setStep] = useState(0); // index into PESR_STEPS
  const [probIdx, setProbIdx] = useState(0);
  const [sels, setSels] = useState({});
  const [validated, setValidated] = useState({});
  const [scores, setScores] = useState({});

  const stepDef = PESR_STEPS[step];
  const problems = caseData.problems;

  const toggle = (key, val) => setSels(p => {
    const c = p[key]||[];
    return {...p, [key]: c.includes(val)?c.filter(v=>v!==val):[...c,val]};
  });
  const validate = (key, correct) => {
    const sel = sels[key]||[];
    const hits = sel.filter(s=>correct.includes(s)).length;
    const sc = correct.length>0 ? Math.round((hits/correct.length)*100) : 0;
    setValidated(p=>({...p,[key]:true}));
    setScores(p=>({...p,[key]:sc}));
  };

  const totalScore = Object.values(scores).length > 0
    ? Math.round(Object.values(scores).reduce((a,b)=>a+b,0)/Object.values(scores).length) : 0;

  // ── Step 0: READ CASE
  if (step===0) return (
    <StepWrap stepIdx={0} total={8} title="Fallbeispiel lesen" icon="📋" color="#38bdf8"
      onNext={()=>setStep(1)}
      onEugenio={()=>onEugenio("Ich lese ein Fallbeispiel. Was soll ich beim Lesen fürs PESR beachten?")}
    >
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <div style={{background:"rgba(56,189,248,.05)",border:"1px solid rgba(56,189,248,.2)",borderRadius:14,padding:16}}>
          <div style={{color:"#38bdf8",fontSize:11,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:10}}>🇩🇪 Deutsch</div>
          <p style={{color:"#cbd5e1",fontSize:13.5,lineHeight:1.8,fontFamily:"'DM Serif Display',serif"}}>{caseData.text_de}</p>
        </div>
        <div style={{background:"rgba(74,222,128,.05)",border:"1px solid rgba(74,222,128,.2)",borderRadius:14,padding:16}}>
          <div style={{color:"#4ade80",fontSize:11,fontWeight:700,letterSpacing:1.5,textTransform:"uppercase",marginBottom:10}}>
            {lang==="fr"?"🇫🇷 Français":lang==="es"?"🇪🇸 Español":lang==="tr"?"🇹🇷 Türkçe":lang==="ar"?"🇩🇿 Arabe":lang==="ro"?"🇷🇴 Română":lang==="pl"?"🇵🇱 Polski":lang==="ru"?"🇷🇺 Русский":"🌍 Übersetzung"}
          </div>
          <p style={{color:"#cbd5e1",fontSize:13.5,lineHeight:1.8,fontFamily:"'DM Serif Display',serif"}}>{caseData.text_fr}</p>
        </div>
      </div>
      {/* PESR legend */}
      <div style={{marginTop:16,background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.07)",borderRadius:14,padding:14}}>
        <div style={{color:"#f59e0b",fontSize:12,fontWeight:700,marginBottom:10,textTransform:"uppercase",letterSpacing:1}}>Schema: P → E → S → R + Maßnahmen</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>
          {[
            {l:"P",n:"Problem",c:"#f87171",d:"NANDA-Diagnose"},
            {l:"E",n:"Ätiologie",c:"#fb923c",d:"Ursache"},
            {l:"S",n:"Symptome",c:"#facc15",d:"Zeichen"},
            {l:"R",n:"Ziele",c:"#34d399",d:"SMART-Ziele"},
            {l:"M",n:"Maßnahmen",c:"#818cf8",d:"Interventionen"},
          ].map(x=>(
            <div key={x.l} style={{textAlign:"center",background:x.c+"10",border:`1px solid ${x.c}30`,borderRadius:10,padding:"10px 6px"}}>
              <div style={{fontSize:26,fontWeight:900,color:x.c,fontFamily:"'Outfit',sans-serif",lineHeight:1}}>{x.l}</div>
              <div style={{color:"#f1f5f9",fontSize:11,fontWeight:600,marginTop:4}}>{x.n}</div>
              <div style={{color:"#64748b",fontSize:10,marginTop:2}}>{x.d}</div>
            </div>
          ))}
        </div>
      </div>
    </StepWrap>
  );

  // ── Step 1: RESOURCES
  if (step===1) {
    const key="resources";
    const correct=caseData.resources;
    const isV=validated[key]; const sel=sels[key]||[];
    const distractors=["Ist aggressiv","Hat keine Familie","Nimmt keine Medikamente","Ist völlig immobil","Spricht kein Deutsch"].filter(d=>!correct.includes(d));
    const opts=shuffle([...correct,...distractors.slice(0,3)]);
    return (
      <StepWrap stepIdx={1} total={8} title="Ressourcen des Patienten" icon="🌿" color="#4ade80"
        score={scores[key]}
        onPrev={()=>setStep(0)} onNext={()=>{if(!isV)validate(key,correct);setStep(2);}}
        onEugenio={()=>onEugenio("Was sind Ressourcen in der Pflegeplanung? Wie unterscheiden sie sich von Pflegeproblemen?")}
      >
        <p style={{color:"#64748b",fontSize:13,marginBottom:12}}>Welche Ressourcen besitzt dieser Patient? Wähle alle zutreffenden. <span style={{color:"#4ade80"}}>/ Quelles ressources possède ce patient ?</span></p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {opts.map((o,i)=>(
            <OptBtn key={i} label={o} selected={(sel).includes(o)}
              correct={isV&&correct.includes(o)} wrong={isV&&!correct.includes(o)&&sel.includes(o)}
              validated={isV} onClick={()=>!isV&&toggle(key,o)}/>
          ))}
        </div>
        {!isV && <button onClick={()=>validate(key,correct)} style={{marginTop:14,background:"linear-gradient(135deg,#4ade80,#16a34a)",border:"none",borderRadius:10,padding:"11px 22px",color:"#000",cursor:"pointer",fontSize:13,fontWeight:700}}>✓ Überprüfen</button>}
      </StepWrap>
    );
  }

  // ── Step 2: PROBLEMS
  if (step===2) {
    const key="problems"; const correct=problems.map(p=>p.nanda); const isV=validated[key]; const sel=sels[key]||[];
    const distractors=["Gestörtes Körperbild","Chronischer Schmerz","Soziale Isolation","Ineffektives Stillen","Beeinträchtigte Gedächtnisleistung"].filter(d=>!correct.includes(d));
    const opts=shuffle([...correct,...distractors.slice(0,2)]);
    return (
      <StepWrap stepIdx={2} total={8} title="Pflegeprobleme — P (NANDA)" icon="⚠️" color="#f87171"
        score={scores[key]}
        onPrev={()=>setStep(1)} onNext={()=>{if(!isV)validate(key,correct);setStep(3);}}
        onEugenio={()=>onEugenio("Was sind NANDA-Pflegediagnosen? Wie formuliert man das P im PESR-Schema?")}
      >
        <p style={{color:"#64748b",fontSize:13,marginBottom:12}}>Welche NANDA-Pflegeprobleme hat der Patient? <span style={{color:"#f87171"}}>/ Problèmes de soins NANDA</span></p>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {opts.map((o,i)=>(
            <OptBtn key={i} label={o} selected={sel.includes(o)}
              correct={isV&&correct.includes(o)} wrong={isV&&!correct.includes(o)&&sel.includes(o)}
              validated={isV} onClick={()=>!isV&&toggle(key,o)}/>
          ))}
        </div>
        {!isV && <button onClick={()=>validate(key,correct)} style={{marginTop:14,background:"linear-gradient(135deg,#f87171,#ef4444)",border:"none",borderRadius:10,padding:"11px 22px",color:"#fff",cursor:"pointer",fontSize:13,fontWeight:700}}>✓ Überprüfen</button>}
        {isV && (
          <div style={{marginTop:12,background:"rgba(248,113,113,.05)",border:"1px solid rgba(248,113,113,.2)",borderRadius:12,padding:12}}>
            <div style={{color:"#f87171",fontWeight:700,fontSize:12,marginBottom:8,textTransform:"uppercase",letterSpacing:1}}>Pflegeprobleme im Fall:</div>
            {problems.map(p=>(
              <div key={p.id} style={{color:"#94a3b8",fontSize:13,marginBottom:4}}>
                <span style={{color:"#f87171",fontWeight:700}}>{p.id}</span> · {p.nanda} <span style={{color:"#475569"}}>({p.short})</span>
              </div>
            ))}
          </div>
        )}
      </StepWrap>
    );
  }

  // ── Steps 3-6: per-problem steps (Etiology, Symptoms, Ziele, Maßnahmen)
  const perSteps = [
    {stepIdx:3, dataKey:"etiologies", stepKey:"etiology", title:"Ätiologie — E", icon:"🔍", color:"#fb923c", questionDE:"Was ist die Ursache dieses Problems?", questionFR:"Quelle est la cause de ce problème ?", eugenioQ:"Was bedeutet Ätiologie im PESR? Wie unterscheidet sie sich von den Symptomen?"},
    {stepIdx:4, dataKey:"symptoms",   stepKey:"symptoms",  title:"Symptome — S",  icon:"🩺", color:"#facc15", questionDE:"Welche Symptome/Zeichen zeigt der Patient für dieses Problem?", questionFR:"Quels symptômes présente le patient pour ce problème ?", eugenioQ:"Was sind Symptome und Zeichen im PESR? Wie erkenne ich sie im Fallbeispiel?"},
    {stepIdx:5, dataKey:"ziele",      stepKey:"ziele",     title:"Ziele — R",      icon:"🎯", color:"#34d399", questionDE:"Was sind die SMART-Pflegeziele für dieses Problem?", questionFR:"Quels sont les objectifs SMART pour ce problème ?", eugenioQ:"Wie formuliert man SMART-Pflegeziele? Was macht ein gutes Ziel aus? Erkläre das R im PESR."},
    {stepIdx:6, dataKey:"massnahmen", stepKey:"massnahmen",title:"Maßnahmen — M",  icon:"💊", color:"#818cf8", questionDE:"Welche Pflegemaßnahmen sind für dieses Problem geeignet?", questionFR:"Quelles interventions infirmières sont appropriées pour ce problème ?", eugenioQ:"Wie wählt man evidenzbasierte Pflegemaßnahmen aus? Was sind Beispiele aus der Praxis?"},
  ];

  const perStep = perSteps.find(s=>s.stepIdx===step);
  if (perStep) {
    const prob = problems[probIdx];
    const key = `${perStep.stepKey}_${prob.id}`;
    const correct = caseData[perStep.dataKey]?.[prob.id] || [];
    const isV = validated[key]; const sel = sels[key]||[];

    const allDistractors = {
      etiologies:["Adipositas","Schilddrüsenfunktionsstörung","Vitaminmangel","Umweltbelastung","Genetische Veranlagung","Fehlernährung","Bewegungsmangel"],
      symptoms:["Normoglykämie","Bradykardie","Hypothermie","Eupnoe","Normotonie","Keine Ödemzeichen","Blande Reflexe"],
      ziele:["Patient trinkt 5 Liter täglich","Gewicht verdoppelt sich","Patient schläft 14 Stunden","Keine Kommunikation mehr nötig"],
      massnahmen:["Bett auf 90° erhöhen","Flüssigkeit komplett verweigern","Patient ignorieren","Dokumentation weglassen","Schmerzmittel ohne AVO geben"],
    };
    const dis = (allDistractors[perStep.dataKey]||[]).filter(d=>!correct.includes(d));
    const opts = shuffle([...correct,...dis.slice(0,Math.min(3,dis.length))]);

    const goNext = () => {
      if (!isV) validate(key, correct);
      if (probIdx < problems.length-1) setProbIdx(p=>p+1);
      else { setProbIdx(0); setStep(step+1); }
    };
    const goPrev = () => {
      if (probIdx > 0) setProbIdx(p=>p-1);
      else setStep(step-1);
    };

    return (
      <StepWrap stepIdx={perStep.stepIdx} total={8} title={perStep.title} icon={perStep.icon} color={perStep.color}
        score={scores[key]}
        onPrev={goPrev} onNext={goNext}
        nextLabel={probIdx<problems.length-1 ? `Problem ${probIdx+2}/${problems.length} →` : "Weiter →"}
        onEugenio={()=>onEugenio(perStep.eugenioQ)}
      >
        {/* Problem tabs */}
        <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
          {problems.map((p,i)=>(
            <button key={p.id} onClick={()=>setProbIdx(i)} style={{
              padding:"5px 12px",borderRadius:20,fontSize:11,cursor:"pointer",fontWeight:600,
              background:i===probIdx?perStep.color+"20":"rgba(255,255,255,.03)",
              border:`1.5px solid ${i===probIdx?perStep.color:"rgba(255,255,255,.1)"}`,
              color:i===probIdx?perStep.color:"#64748b",
              transition:"all .2s"
            }}>{p.id}: {p.short.substring(0,18)}{p.short.length>18?"…":""}</button>
          ))}
        </div>
        {/* active problem context */}
        <div style={{background:perStep.color+"08",border:`1px solid ${perStep.color}25`,borderRadius:12,padding:"10px 14px",marginBottom:14}}>
          <div style={{color:perStep.color,fontWeight:700,fontSize:11,marginBottom:4,textTransform:"uppercase",letterSpacing:1}}>Pflegeproblem {prob.id}</div>
          <div style={{color:"#e2e8f0",fontSize:14,fontWeight:500}}>{prob.nanda}</div>
        </div>
        <p style={{color:"#64748b",fontSize:13,marginBottom:10}}>
          {perStep.questionDE} <span style={{color:perStep.color}}>/ {perStep.questionFR}</span>
        </p>
        <div style={{display:"flex",flexDirection:"column",gap:7}}>
          {opts.map((o,i)=>(
            <OptBtn key={i} label={o} selected={sel.includes(o)}
              correct={isV&&correct.includes(o)} wrong={isV&&!correct.includes(o)&&sel.includes(o)}
              validated={isV} onClick={()=>!isV&&toggle(key,o)}/>
          ))}
        </div>
        {!isV && (
          <button onClick={()=>validate(key,correct)} style={{
            marginTop:14,background:`linear-gradient(135deg,${perStep.color}cc,${perStep.color})`,
            border:"none",borderRadius:10,padding:"11px 22px",
            color:"#000",cursor:"pointer",fontSize:13,fontWeight:700
          }}>✓ Überprüfen</button>
        )}
      </StepWrap>
    );
  }

  // ── Step 7: SUMMARY
  if (step===7) {
    return (
      <StepWrap stepIdx={7} total={8} title="Auswertung" icon="🏆" color="#fbbf24"
        onNext={()=>onComplete(totalScore)} nextLabel="Nächster Fall →"
        onEugenio={()=>onEugenio("Erkläre mir das komplette PESR-Schema mit einem einfachen Beispiel nochmal von vorne.")}
      >
        {/* score hero */}
        <div style={{textAlign:"center",marginBottom:28,padding:24,
          background:"rgba(251,191,36,.04)",border:"1px solid rgba(251,191,36,.15)",borderRadius:16}}>
          <div style={{
            fontSize:80,fontWeight:900,fontFamily:"'Outfit',sans-serif",lineHeight:1,
            background:totalScore>=70?"linear-gradient(135deg,#4ade80,#22c55e)":totalScore>=50?"linear-gradient(135deg,#fbbf24,#f59e0b)":"linear-gradient(135deg,#f87171,#ef4444)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"
          }}>{totalScore}%</div>
          <div style={{color:"#94a3b8",fontSize:16,marginTop:6}}>
            {totalScore>=70?"🎉 Ausgezeichnet! / Excellent!":totalScore>=50?"👍 Gut! / Bien!":"💪 Übe weiter! / Continue à t'entraîner!"}
          </div>
          <div style={{display:"flex",gap:8,justifyContent:"center",marginTop:12}}>
            {["P","E","S","R","M"].map((l,i)=>(
              <div key={l} style={{
                width:40,height:40,borderRadius:10,fontWeight:900,fontSize:18,
                fontFamily:"'Outfit',sans-serif",
                background:["#f87171","#fb923c","#facc15","#34d399","#818cf8"][i]+"20",
                border:`1.5px solid ${["#f87171","#fb923c","#facc15","#34d399","#818cf8"][i]}50`,
                color:["#f87171","#fb923c","#facc15","#34d399","#818cf8"][i],
                display:"flex",alignItems:"center",justifyContent:"center"
              }}>{l}</div>
            ))}
          </div>
        </div>
        {/* step scores */}
        <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:20}}>
          {Object.entries(scores).map(([k,sc])=>(
            <div key={k} style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",
              borderRadius:10,padding:"9px 14px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{color:"#94a3b8",fontSize:13}}>{k}</span>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:80,height:5,background:"rgba(255,255,255,.06)",borderRadius:3,overflow:"hidden"}}>
                  <div style={{width:`${sc}%`,height:"100%",background:sc>=70?"#22c55e":sc>=50?"#f59e0b":"#ef4444",borderRadius:3}}/>
                </div>
                <span style={{color:sc>=70?"#4ade80":sc>=50?"#fbbf24":"#f87171",fontWeight:700,fontSize:13}}>{sc}%</span>
              </div>
            </div>
          ))}
        </div>
        {/* full PESR answer */}
        <div style={{background:"rgba(255,255,255,.02)",border:"1px solid rgba(255,255,255,.07)",borderRadius:14,padding:16}}>
          <div style={{color:"#f59e0b",fontWeight:700,fontSize:13,marginBottom:14,textTransform:"uppercase",letterSpacing:1}}>
            📋 Musterlösung PESR
          </div>
          {problems.map(p=>(
            <div key={p.id} style={{marginBottom:18,paddingBottom:18,borderBottom:"1px solid rgba(255,255,255,.05)"}}>
              <div style={{color:"#f87171",fontWeight:700,fontSize:13,marginBottom:8}}>
                {p.id}: {p.nanda}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                {[
                  {l:"E",color:"#fb923c",data:caseData.etiologies?.[p.id]||[]},
                  {l:"S",color:"#facc15",data:caseData.symptoms?.[p.id]||[]},
                  {l:"R (Ziele)",color:"#34d399",data:caseData.ziele?.[p.id]||[]},
                  {l:"M",color:"#818cf8",data:caseData.massnahmen?.[p.id]||[]},
                ].map(x=>(
                  <div key={x.l} style={{background:x.color+"08",border:`1px solid ${x.color}20`,borderRadius:10,padding:"8px 10px"}}>
                    <div style={{color:x.color,fontWeight:700,fontSize:11,marginBottom:5,textTransform:"uppercase",letterSpacing:1}}>{x.l}</div>
                    {x.data.map((d,i)=>(
                      <div key={i} style={{color:"#94a3b8",fontSize:12,marginBottom:2}}>• {d}</div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </StepWrap>
    );
  }
  return null;
}

// ─────────────────────────────────────────────
// AI CASE GENERATOR
// ─────────────────────────────────────────────
function AIGenerator({lang, userYear, onBack}) {
  const [loading, setLoading] = useState(false);
  const [gen, setGen] = useState(null);
  const [err, setErr] = useState(null);
  const [started, setStarted] = useState(false);
  const [showE, setShowE] = useState(false);
  const [eCtx, setECtx] = useState("");
  const [length, setLength] = useState("mittel");

  const generate = async () => {
    setLoading(true); setErr(null); setGen(null); setStarted(false);
    const topics = ["Herzinsuffizienz","Schlaganfall","Diabetes mellitus Typ 2","Demenz","COPD","Pneumonie","Dekubitus","Sturz","postoperative Pflege","Niereninsuffizienz","Depression","Parkinson","Multiple Sklerose","Krebserkrankung palliativ","Sepsis","Alkoholentzug","Mangelernährung","Schmerz chronisch","Angststörung","Wochenbett"];
    const topic = topics[Math.floor(Math.random()*topics.length)];
    const diffMap = {1:"einfach (1. Ausbildungsjahr)",2:"mittel (2. Ausbildungsjahr)",3:"schwer (3. Ausbildungsjahr)"};
    const lenMap = {kurz:"kurz (unter 80 Wörter)",mittel:"mittel (80-180 Wörter)",lang:"lang (über 180 Wörter)"};
    const langName = LANG_NAMES[lang]||"Französisch";

    const prompt = `Erstelle ein Pflegeplanungs-Fallbeispiel nach PESR-Schema für Azubi im ${userYear}. Ausbildungsjahr. Schwierigkeit: ${diffMap[userYear]}. Falltext: ${lenMap[length]}. Thema: ${topic}.

Antworte NUR mit validem JSON, kein Markdown, keine Backticks:
{
  "title":"Name – Diagnose",
  "text_de":"Falltext auf Deutsch",
  "text_fr":"Gleicher Falltext auf ${langName}",
  "resources":["R1","R2","R3"],
  "problems":[{"id":"P1","nanda":"NANDA Diagnose","short":"Kurzform"},{"id":"P2","nanda":"NANDA Diagnose","short":"Kurzform"}],
  "etiologies":{"P1":["E1","E2"],"P2":["E1","E2"]},
  "symptoms":{"P1":["S1","S2"],"P2":["S1","S2"]},
  "ziele":{"P1":["Ziel1","Ziel2"],"P2":["Ziel1","Ziel2"]},
  "massnahmen":{"P1":["M1","M2","M3"],"P2":["M1","M2","M3"]},
  "difficulty":${userYear},
  "length":"${length}"
}`;

    try {
      const r = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json","x-api-key":process.env.REACT_APP_ANTHROPIC_KEY,"anthropic-version":"2023-06-01"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]})
      });
      const d = await r.json();
      const txt = d.content?.[0]?.text||"";
      const clean = txt.replace(/```json|```/g,"").trim();
      setGen(JSON.parse(clean));
    } catch(e) { setErr("Fehler beim Generieren. Bitte erneut versuchen."); }
    setLoading(false);
  };

  if (started && gen) return (
    <>
      <ExerciseEngine caseData={gen} lang={lang} onComplete={()=>setStarted(false)}
        onEugenio={ctx=>{setECtx(ctx);setShowE(true);}}/>
      {showE && <EugenioPanel lang={lang} context={eCtx} onClose={()=>setShowE(false)}/>}
    </>
  );

  return (
    <div style={{animation:"fadeUp .4s ease",background:"linear-gradient(160deg,#0d1f0d,#070f14)",
      border:"1px solid rgba(34,197,94,.2)",borderRadius:20,padding:32,textAlign:"center",
      boxShadow:"0 0 80px rgba(34,197,94,.05)"}}>
      <div style={{fontSize:56,marginBottom:16,animation:"float 3s ease-in-out infinite"}}>🤖</div>
      <h2 style={{color:"#f1f5f9",fontSize:22,fontFamily:"'Outfit',sans-serif",fontWeight:700,marginBottom:8}}>
        KI-generierter Pflegeplanungsfall
      </h2>
      <p style={{color:"#475569",fontSize:14,marginBottom:28}}>
        Eugenio generiert einen einzigartigen Fall nach PESR-Schema,<br/>angepasst an dein {userYear}. Ausbildungsjahr
      </p>

      {/* Length selector */}
      <div style={{display:"flex",gap:10,justifyContent:"center",marginBottom:24}}>
        {[
          {v:"kurz",label:"📄 Kurz",sub:"< 80 Wörter"},
          {v:"mittel",label:"📃 Mittel",sub:"80–180 Wörter"},
          {v:"lang",label:"📜 Lang",sub:"> 180 Wörter"},
        ].map(opt=>(
          <button key={opt.v} onClick={()=>setLength(opt.v)} style={{
            padding:"12px 20px",borderRadius:12,cursor:"pointer",transition:"all .2s",
            background:length===opt.v?"rgba(34,197,94,.15)":"rgba(255,255,255,.03)",
            border:`2px solid ${length===opt.v?"#22c55e":"rgba(255,255,255,.1)"}`,
            color:length===opt.v?"#4ade80":"#94a3b8",
          }}>
            <div style={{fontWeight:700,fontSize:14}}>{opt.label}</div>
            <div style={{fontSize:11,opacity:.7}}>{opt.sub}</div>
          </button>
        ))}
      </div>

      {loading && <div style={{color:"#4ade80",marginBottom:20}}>
        <div style={{width:36,height:36,border:"3px solid #1e293b",borderTop:"3px solid #22c55e",borderRadius:"50%",animation:"spin 1s linear infinite",margin:"0 auto 10px"}}/>
        Eugenio generiert… / Eugenio génère…
      </div>}
      {err && <div style={{color:"#f87171",marginBottom:16,fontSize:14}}>{err}</div>}

      {gen && !loading && (
        <div style={{background:"rgba(34,197,94,.05)",border:"1px solid rgba(34,197,94,.2)",borderRadius:14,padding:16,marginBottom:24,textAlign:"left"}}>
          <div style={{color:"#4ade80",fontWeight:700,marginBottom:6}}>✅ Neuer Fall generiert:</div>
          <div style={{color:"#f1f5f9",fontSize:16,fontWeight:600,marginBottom:4}}>{gen.title}</div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            <span style={{background:"rgba(248,113,113,.1)",border:"1px solid rgba(248,113,113,.3)",borderRadius:6,padding:"2px 8px",color:"#f87171",fontSize:11}}>{gen.problems?.length||0} Probleme</span>
            <span style={{background:"rgba(129,140,248,.1)",border:"1px solid rgba(129,140,248,.3)",borderRadius:6,padding:"2px 8px",color:"#818cf8",fontSize:11}}>{"⭐".repeat(gen.difficulty||1)}</span>
            <span style={{background:"rgba(56,189,248,.1)",border:"1px solid rgba(56,189,248,.3)",borderRadius:6,padding:"2px 8px",color:"#38bdf8",fontSize:11}}>{gen.length||length}</span>
          </div>
        </div>
      )}

      <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.1)",borderRadius:10,padding:"11px 20px",color:"#94a3b8",cursor:"pointer",fontSize:13}}>← Zurück</button>
        <button className="btn-primary" onClick={generate} disabled={loading} style={{
          background:loading?"#1e293b":"linear-gradient(135deg,#22c55e,#16a34a)",
          border:"none",borderRadius:10,padding:"11px 24px",color:"#fff",cursor:loading?"default":"pointer",
          fontSize:13,fontWeight:700,boxShadow:"0 4px 16px rgba(34,197,94,.3)"
        }}>
          {loading?"Generiert…":gen?"🔄 Neuer Fall":"✨ Fall generieren"}
        </button>
        {gen && !loading && (
          <button className="btn-primary" onClick={()=>setStarted(true)} style={{
            background:"linear-gradient(135deg,#818cf8,#6366f1)",
            border:"none",borderRadius:10,padding:"11px 24px",color:"#fff",cursor:"pointer",
            fontSize:13,fontWeight:700,boxShadow:"0 4px 16px rgba(129,140,248,.3)"
          }}>▶ Übung starten</button>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("onboarding");
  const [profile, setProfile] = useState(null);
  const [selCase, setSelCase] = useState(null);
  const [showE, setShowE] = useState(false);
  const [eCtx, setECtx] = useState("");
  const [caseScores, setCaseScores] = useState({});
  const [filterLen, setFilterLen] = useState("all");
  const [filterDiff, setFilterDiff] = useState("all");
  const [ob, setOb] = useState({name:"",lang:"fr",startDate:""});

  const userYear = profile ? getYear(profile.startDate) : 1;
  const maxD = maxDiff(userYear);
  const allFiltered = CASES.filter(c => {
    if (c.difficulty > maxD) return false;
    if (filterLen!=="all" && c.length!==filterLen) return false;
    if (filterDiff!=="all" && c.difficulty!==parseInt(filterDiff)) return false;
    return true;
  });

  const totalDone = Object.keys(caseScores).length;
  const avgScore = totalDone>0 ? Math.round(Object.values(caseScores).reduce((a,b)=>a+b,0)/totalDone) : 0;

  // ─── ONBOARDING ───
  if (screen==="onboarding") return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:20,
      background:"radial-gradient(ellipse at 30% 40%, #0a2010 0%, #050b12 55%, #0a1020 100%)"}}>
      <style>{GLOBAL_CSS}</style>
      {/* Decorative blobs */}
      <div style={{position:"fixed",top:"10%",left:"5%",width:300,height:300,borderRadius:"50%",background:"rgba(34,197,94,.04)",filter:"blur(80px)",pointerEvents:"none"}}/>
      <div style={{position:"fixed",bottom:"15%",right:"8%",width:240,height:240,borderRadius:"50%",background:"rgba(56,189,248,.04)",filter:"blur(60px)",pointerEvents:"none"}}/>

      <div style={{maxWidth:480,width:"100%",animation:"fadeUp .6s ease"}}>
        {/* Logo hero */}
        <div style={{textAlign:"center",marginBottom:40}}>
          <div style={{
            display:"inline-flex",alignItems:"center",justifyContent:"center",
            width:88,height:88,borderRadius:24,
            background:"linear-gradient(135deg,#16a34a,#059669)",
            fontSize:44,marginBottom:20,
            boxShadow:"0 0 0 1px rgba(34,197,94,.3), 0 0 60px rgba(34,197,94,.2)",
            animation:"glow 3s ease-in-out infinite"
          }}>🩺</div>
          <h1 style={{
            fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:42,lineHeight:1.1,
            background:"linear-gradient(135deg,#4ade80 0%,#22c55e 50%,#86efac 100%)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            marginBottom:10
          }}>PflegePlan Pro</h1>
          <p style={{color:"#475569",fontSize:15,lineHeight:1.6}}>
            Pflegeplanung nach <span style={{color:"#4ade80",fontWeight:600}}>PESR-Schema</span> meistern<br/>
            <span style={{fontSize:13}}>Maîtriser la planification selon le schéma PESR</span>
          </p>
          {/* PESR badges */}
          <div style={{display:"flex",gap:8,justifyContent:"center",marginTop:16}}>
            {[["P","#f87171"],["E","#fb923c"],["S","#facc15"],["R","#34d399"],["M","#818cf8"]].map(([l,c])=>(
              <div key={l} style={{
                width:36,height:36,borderRadius:10,fontWeight:900,fontSize:18,
                fontFamily:"'Outfit',sans-serif",
                background:c+"15",border:`1.5px solid ${c}40`,color:c,
                display:"flex",alignItems:"center",justifyContent:"center"
              }}>{l}</div>
            ))}
          </div>
        </div>

        {/* Form card */}
        <div style={{
          background:"linear-gradient(160deg,#111827,#0a0f1a)",
          border:"1px solid rgba(255,255,255,.07)",borderRadius:24,padding:32,
          boxShadow:"0 40px 80px rgba(0,0,0,.6),0 0 0 1px rgba(34,197,94,.05)"
        }}>
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            {/* Name */}
            <div>
              <label style={{color:"#64748b",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:1.5,display:"block",marginBottom:8}}>Vorname / Prénom</label>
              <input value={ob.name} onChange={e=>setOb(p=>({...p,name:e.target.value}))}
                placeholder="z. B. Marie, Fatima, Ali…"
                style={{width:"100%",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.1)",borderRadius:12,padding:"13px 16px",color:"#f1f5f9",fontSize:15,transition:"border .2s"}}/>
            </div>
            {/* Language */}
            <div>
              <label style={{color:"#64748b",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:1.5,display:"block",marginBottom:8}}>Deine Sprache / Ta langue</label>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
                {LANGS.map(l=>(
                  <button key={l.code} onClick={()=>setOb(p=>({...p,lang:l.code}))} style={{
                    padding:"10px 6px",borderRadius:10,cursor:"pointer",transition:"all .2s",
                    background:ob.lang===l.code?"rgba(34,197,94,.15)":"rgba(255,255,255,.03)",
                    border:`1.5px solid ${ob.lang===l.code?"#22c55e":"rgba(255,255,255,.08)"}`,
                    color:ob.lang===l.code?"#4ade80":"#94a3b8",
                    display:"flex",flexDirection:"column",alignItems:"center",gap:2
                  }}>
                    <span style={{fontSize:20}}>{l.flag}</span>
                    <span style={{fontSize:10,fontWeight:600}}>{l.label}</span>
                  </button>
                ))}
              </div>
            </div>
            {/* Start date */}
            <div>
              <label style={{color:"#64748b",fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:1.5,display:"block",marginBottom:8}}>Ausbildungsbeginn / Début formation</label>
              <input type="date" value={ob.startDate} onChange={e=>setOb(p=>({...p,startDate:e.target.value}))}
                style={{width:"100%",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.1)",borderRadius:12,padding:"13px 16px",color:"#f1f5f9",fontSize:15,cursor:"pointer"}}/>
              <div style={{color:"#334155",fontSize:11,marginTop:5}}>Für automatische Bestimmung deines Ausbildungsjahres</div>
            </div>
            {/* CTA */}
            <button className="btn-primary" onClick={()=>{if(ob.name&&ob.startDate){setProfile(ob);setScreen("dashboard");}}}
              disabled={!ob.name||!ob.startDate}
              style={{
                background:ob.name&&ob.startDate?"linear-gradient(135deg,#22c55e,#16a34a)":"rgba(255,255,255,.04)",
                border:"none",borderRadius:14,padding:"16px",
                color:ob.name&&ob.startDate?"#000":"#334155",
                fontSize:16,fontWeight:800,cursor:ob.name&&ob.startDate?"pointer":"default",
                fontFamily:"'Outfit',sans-serif",letterSpacing:.5,
                boxShadow:ob.name&&ob.startDate?"0 8px 32px rgba(34,197,94,.3)":"none"
              }}>
              Ausbildung starten →
            </button>
          </div>
        </div>

        {/* feature pills */}
        <div style={{display:"flex",gap:8,justifyContent:"center",marginTop:20,flexWrap:"wrap"}}>
          {["50+ Fallbeispiele","🤖 Eugenio KI","PESR vollständig","P→E→S→R+M"].map((f,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",borderRadius:20,padding:"5px 12px",color:"#475569",fontSize:12}}>{f}</div>
          ))}
        </div>
      </div>
    </div>
  );

  // ─── EXERCISE ───
  if (screen==="exercise" && selCase) return (
    <div style={{minHeight:"100vh",background:"radial-gradient(ellipse at 20% 30%,#0a1828,#050b12 60%)",padding:20}}>
      <style>{GLOBAL_CSS}</style>
      <div style={{maxWidth:860,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:10}}>
          <button onClick={()=>setScreen("dashboard")} style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.1)",borderRadius:10,padding:"8px 16px",color:"#64748b",cursor:"pointer",fontSize:13}}>← Dashboard</button>
          <div style={{color:"#38bdf8",fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:15}}>{selCase.title}</div>
          <div style={{display:"flex",gap:6,alignItems:"center"}}>
            <span style={{background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.1)",borderRadius:8,padding:"4px 10px",color:"#64748b",fontSize:12}}>{"⭐".repeat(selCase.difficulty)}</span>
            <span style={{background:"rgba(56,189,248,.1)",border:"1px solid rgba(56,189,248,.3)",borderRadius:8,padding:"4px 10px",color:"#38bdf8",fontSize:12}}>{selCase.length}</span>
          </div>
        </div>
        <ExerciseEngine caseData={selCase} lang={profile.lang}
          onComplete={sc=>{setCaseScores(p=>({...p,[selCase.id]:sc}));setScreen("dashboard");}}
          onEugenio={ctx=>{setECtx(ctx);setShowE(true);}}/>
      </div>
      <button onClick={()=>setShowE(true)} style={{
        position:"fixed",bottom:20,right:20,width:56,height:56,borderRadius:"50%",
        background:"linear-gradient(135deg,#16a34a,#15803d)",border:"none",cursor:"pointer",
        fontSize:24,boxShadow:"0 8px 32px rgba(22,163,74,.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,animation:"glow 3s ease-in-out infinite"
      }}>🤖</button>
      {showE && <EugenioPanel lang={profile.lang} context={eCtx} onClose={()=>setShowE(false)}/>}
    </div>
  );

  // ─── AI SCREEN ───
  if (screen==="ai") return (
    <div style={{minHeight:"100vh",background:"radial-gradient(ellipse at 20% 30%,#0d2010,#050b12 60%)",padding:20}}>
      <style>{GLOBAL_CSS}</style>
      <div style={{maxWidth:860,margin:"0 auto"}}>
        <button onClick={()=>setScreen("dashboard")} style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.1)",borderRadius:10,padding:"8px 16px",color:"#64748b",cursor:"pointer",fontSize:13,marginBottom:20}}>← Dashboard</button>
        <AIGenerator lang={profile.lang} userYear={userYear} onBack={()=>setScreen("dashboard")}/>
      </div>
    </div>
  );

  // ─── DASHBOARD ───
  return (
    <div style={{minHeight:"100vh",background:"radial-gradient(ellipse at 15% 25%,#0a1520 0%,#050b12 50%,#080d0a 100%)",padding:20}}>
      <style>{GLOBAL_CSS}</style>
      {/* Ambient */}
      <div style={{position:"fixed",top:0,left:0,width:"100%",height:"100%",pointerEvents:"none",overflow:"hidden",zIndex:0}}>
        <div style={{position:"absolute",top:"5%",left:"10%",width:400,height:400,borderRadius:"50%",background:"rgba(34,197,94,.025)",filter:"blur(100px)"}}/>
        <div style={{position:"absolute",bottom:"10%",right:"5%",width:300,height:300,borderRadius:"50%",background:"rgba(56,189,248,.02)",filter:"blur(80px)"}}/>
      </div>

      <div style={{maxWidth:1120,margin:"0 auto",position:"relative",zIndex:1}}>
        {/* NAV */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:32,flexWrap:"wrap",gap:12}}>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <div style={{
              width:48,height:48,borderRadius:14,
              background:"linear-gradient(135deg,#16a34a,#059669)",
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:24,boxShadow:"0 4px 16px rgba(22,163,74,.35)"
            }}>🩺</div>
            <div>
              <div style={{color:"#f1f5f9",fontWeight:800,fontFamily:"'Outfit',sans-serif",fontSize:20}}>PflegePlan Pro</div>
              <div style={{color:"#4ade80",fontSize:12,fontWeight:500}}>Hallo, {profile?.name} • {userYear}. Ausbildungsjahr</div>
            </div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={()=>setScreen("onboarding")} style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",borderRadius:10,padding:"8px 14px",color:"#475569",cursor:"pointer",fontSize:12}}>⚙ Profil</button>
          </div>
        </div>

        {/* STATS */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:28}}>
          {[
            {icon:"🎓",val:`${userYear}. Jahr`,label:"Ausbildungsjahr",c:"#38bdf8",bg:"rgba(56,189,248,.08)",bd:"rgba(56,189,248,.2)"},
            {icon:"📊",val:"⭐".repeat(maxD),label:"Max. Niveau",c:"#fbbf24",bg:"rgba(251,191,36,.08)",bd:"rgba(251,191,36,.2)"},
            {icon:"✅",val:String(totalDone),label:"Abgeschlossen",c:"#4ade80",bg:"rgba(74,222,128,.08)",bd:"rgba(74,222,128,.2)"},
            {icon:"🏆",val:`${avgScore}%`,label:"Ø Score",c:"#c084fc",bg:"rgba(192,132,252,.08)",bd:"rgba(192,132,252,.2)"},
          ].map((s,i)=>(
            <div key={i} style={{background:s.bg,border:`1px solid ${s.bd}`,borderRadius:16,padding:18,transition:"all .2s"}}>
              <div style={{fontSize:26,marginBottom:8}}>{s.icon}</div>
              <div style={{color:s.c,fontSize:24,fontWeight:900,fontFamily:"'Outfit',sans-serif",lineHeight:1}}>{s.val}</div>
              <div style={{color:"#475569",fontSize:11,marginTop:6}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* PESR quick ref */}
        <div style={{
          background:"linear-gradient(160deg,rgba(17,24,39,.9),rgba(10,15,26,.9))",
          border:"1px solid rgba(255,255,255,.06)",borderRadius:18,padding:20,marginBottom:24
        }}>
          <div style={{color:"#f59e0b",fontWeight:700,fontSize:11,textTransform:"uppercase",letterSpacing:1.5,marginBottom:14}}>PESR + Maßnahmen — Vollständiges Schema</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10}}>
            {[
              {l:"P",n:"Problem",c:"#f87171",d:"NANDA-Pflegediagnose"},
              {l:"E",n:"Ätiologie",c:"#fb923c",d:"Ursachen / Risikofaktoren"},
              {l:"S",n:"Symptome",c:"#facc15",d:"Zeichen & Merkmale"},
              {l:"R",n:"Ziele",c:"#34d399",d:"SMART-Pflegeziele"},
              {l:"M",n:"Maßnahmen",c:"#818cf8",d:"Pflegeinterventionen"},
            ].map(x=>(
              <div key={x.l} style={{
                background:x.c+"08",border:`1px solid ${x.c}25`,borderRadius:12,
                padding:"14px 10px",textAlign:"center"
              }}>
                <div style={{fontSize:32,fontWeight:900,color:x.c,fontFamily:"'Outfit',sans-serif",lineHeight:1}}>{x.l}</div>
                <div style={{color:"#e2e8f0",fontSize:12,fontWeight:700,marginTop:6}}>{x.n}</div>
                <div style={{color:"#475569",fontSize:10,marginTop:3,lineHeight:1.4}}>{x.d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* AI CTA */}
        <div style={{
          background:"linear-gradient(135deg,rgba(22,163,74,.08),rgba(5,150,105,.04))",
          border:"1px solid rgba(34,197,94,.2)",borderRadius:18,padding:20,marginBottom:28,
          display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:14
        }}>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <div style={{fontSize:40,animation:"float 3s ease-in-out infinite"}}>🤖</div>
            <div>
              <div style={{color:"#4ade80",fontWeight:700,fontSize:17,fontFamily:"'Outfit',sans-serif"}}>Eugenio — KI-Fallgenerator</div>
              <div style={{color:"#475569",fontSize:13,marginTop:3}}>Unbegrenzte einzigartige Fälle nach PESR • Angepasst an dein {userYear}. Ausbildungsjahr</div>
            </div>
          </div>
          <button className="btn-primary" onClick={()=>setScreen("ai")} style={{
            background:"linear-gradient(135deg,#22c55e,#16a34a)",border:"none",
            borderRadius:12,padding:"13px 28px",color:"#000",cursor:"pointer",
            fontSize:14,fontWeight:800,boxShadow:"0 4px 20px rgba(34,197,94,.35)"
          }}>✨ Neuen Fall generieren</button>
        </div>

        {/* FILTER BAR */}
        <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap",alignItems:"center"}}>
          <div style={{color:"#f1f5f9",fontWeight:700,fontSize:18,fontFamily:"'Outfit',sans-serif",flex:1}}>
            Fallbeispiele
          </div>
          {/* Length filter */}
          <div style={{display:"flex",gap:6}}>
            {[["all","Alle"],["kurz","📄 Kurz"],["mittel","📃 Mittel"],["lang","📜 Lang"]].map(([v,l])=>(
              <button key={v} onClick={()=>setFilterLen(v)} style={{
                padding:"6px 12px",borderRadius:8,cursor:"pointer",fontSize:12,fontWeight:600,transition:"all .2s",
                background:filterLen===v?"rgba(56,189,248,.15)":"rgba(255,255,255,.03)",
                border:`1.5px solid ${filterLen===v?"#38bdf8":"rgba(255,255,255,.08)"}`,
                color:filterLen===v?"#38bdf8":"#64748b"
              }}>{l}</button>
            ))}
          </div>
          {/* Difficulty filter */}
          <div style={{display:"flex",gap:6}}>
            {[["all","Alle ⭐"],["1","⭐ Basis"],["2","⭐⭐ Mittel"],["3","⭐⭐⭐ Profi"]].filter(([v])=>v==="all"||parseInt(v)<=maxD).map(([v,l])=>(
              <button key={v} onClick={()=>setFilterDiff(v)} style={{
                padding:"6px 12px",borderRadius:8,cursor:"pointer",fontSize:12,fontWeight:600,transition:"all .2s",
                background:filterDiff===v?"rgba(251,191,36,.12)":"rgba(255,255,255,.03)",
                border:`1.5px solid ${filterDiff===v?"#fbbf24":"rgba(255,255,255,.08)"}`,
                color:filterDiff===v?"#fbbf24":"#64748b"
              }}>{l}</button>
            ))}
          </div>
          <div style={{color:"#334155",fontSize:12}}>{allFiltered.length} Fälle</div>
        </div>

        {/* CASES GRID */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))",gap:14}}>
          {allFiltered.map((c,idx) => {
            const sc = caseScores[c.id];
            const done = sc!=null;
            const lenColor = {kurz:"#4ade80",mittel:"#38bdf8",lang:"#a78bfa"}[c.length]||"#64748b";
            const lenLabel = {kurz:"📄 Kurz",mittel:"📃 Mittel",lang:"📜 Lang"}[c.length]||c.length;
            return (
              <div key={c.id} className="card-hover" style={{
                background:"linear-gradient(160deg,#111827,#0a0f1a)",
                border:`1px solid ${done?"rgba(34,197,94,.25)":"rgba(255,255,255,.07)"}`,
                borderRadius:16,padding:18,cursor:"pointer",
                animation:`fadeUp ${.3+idx*.04}s ease`,
                boxShadow:done?"0 0 0 1px rgba(34,197,94,.05)":"none"
              }} onClick={()=>{setSelCase(c);setScreen("exercise");}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    <div style={{
                      background:lenColor+"15",border:`1px solid ${lenColor}40`,
                      borderRadius:7,padding:"3px 9px",color:lenColor,fontSize:11,fontWeight:600
                    }}>{lenLabel}</div>
                    <div style={{
                      background:"rgba(251,191,36,.08)",border:"1px solid rgba(251,191,36,.2)",
                      borderRadius:7,padding:"3px 9px",color:"#fbbf24",fontSize:11
                    }}>{"⭐".repeat(c.difficulty)}</div>
                  </div>
                  {done && (
                    <div style={{
                      background:sc>=70?"#14532d":sc>=50?"#713f12":"#7f1d1d",
                      border:`1px solid ${sc>=70?"#22c55e60":sc>=50?"#f59e0b60":"#ef444460"}`,
                      borderRadius:8,padding:"3px 10px",
                      color:sc>=70?"#4ade80":sc>=50?"#fbbf24":"#f87171",
                      fontSize:12,fontWeight:700
                    }}>{sc}%</div>
                  )}
                </div>

                <div style={{color:"#f1f5f9",fontWeight:700,fontSize:15,fontFamily:"'Outfit',sans-serif",marginBottom:8,lineHeight:1.3}}>
                  {c.title}
                </div>

                <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:10}}>
                  {c.tags.map(t=>(
                    <span key={t} style={{background:"rgba(59,130,246,.08)",border:"1px solid rgba(59,130,246,.2)",borderRadius:5,padding:"2px 7px",color:"#60a5fa",fontSize:10}}>{t}</span>
                  ))}
                </div>

                <p style={{color:"#475569",fontSize:12,lineHeight:1.6,marginBottom:12}}>
                  {c.text_de?.substring(0,90)}…
                </p>

                <div style={{
                  display:"flex",justifyContent:"space-between",alignItems:"center",
                  paddingTop:12,borderTop:"1px solid rgba(255,255,255,.04)"
                }}>
                  <div style={{display:"flex",gap:4}}>
                    {["P","E","S","R","M"].map((l,i)=>(
                      <div key={l} style={{
                        width:22,height:22,borderRadius:6,fontSize:11,fontWeight:700,
                        fontFamily:"'Outfit',sans-serif",
                        background:["#f87171","#fb923c","#facc15","#34d399","#818cf8"][i]+"15",
                        color:["#f87171","#fb923c","#facc15","#34d399","#818cf8"][i],
                        display:"flex",alignItems:"center",justifyContent:"center"
                      }}>{l}</div>
                    ))}
                  </div>
                  <span style={{color:done?"#4ade80":"#38bdf8",fontSize:12,fontWeight:600}}>
                    {done?"↺ Wiederholen":"▶ Starten"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{height:60}}/>
      </div>

      {/* Eugenio FAB */}
      <button onClick={()=>{setECtx("Dashboard — allgemeine Fragen zur Pflegeplanung PESR");setShowE(true);}} style={{
        position:"fixed",bottom:24,right:24,width:60,height:60,borderRadius:"50%",
        background:"linear-gradient(135deg,#16a34a,#15803d)",border:"none",cursor:"pointer",
        fontSize:26,boxShadow:"0 8px 32px rgba(22,163,74,.5)",
        display:"flex",alignItems:"center",justifyContent:"center",zIndex:100,
        animation:"glow 3s ease-in-out infinite"
      }}>🤖</button>

      {showE && <EugenioPanel lang={profile.lang} context={eCtx} onClose={()=>setShowE(false)}/>}
    </div>
  );
}
