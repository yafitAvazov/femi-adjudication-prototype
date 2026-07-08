const cases = [
  {
    id: "100348921",
    hospital: "בית חולים איכילוב",
    status: "ממתין לבדיקה",
    amount: "4,860 $",
    recommendation: "dispute",
    decision: null,
    invoice: {
      number: "INV-7438",
      date: "12-06-2026",
      diagnosis: "שבר בקרסול - חיוב מורכב",
      procedure: "ניתוח מורכב לקיבוע קרסול",
      amount: "4,860 $",
      chargeLine: "ניתוח מורכב לקיבוע קרסול",
      fullText:
        "חשבונית בית חולים איכילוב עבור טיפול אורתופדי.\n\nפריט חיוב מרכזי: ניתוח מורכב לקיבוע קרסול, כולל חדר ניתוח וציוד מתכלה.\n\nסכום לתשלום: 4,860 $",
    },
    medical: {
      date: "12-06-2026",
      diagnosis: "נקע קל בקרסול שמאל",
      procedure: "בדיקה, צילום וקיבוע אלסטי",
      notes: "אין עדות לשבר. המטופל שוחרר עם המלצה למנוחה וביקורת.",
      matchLine: "טיפול שמרני ללא ניתוח",
      fullText:
        "סיכום מסמך רפואי מבית חולים איכילוב.\n\nהמטופל הגיע לאחר חבלה בקרסול שמאל. בבדיקה נמצא כאב מקומי ונפיחות קלה. צילום הקרסול היה ללא עדות לשבר.\n\nבוצעו בדיקה, צילום וקיבוע אלסטי. אין במסמך תיעוד לניתוח או לקיבוע פנימי.",
    },
    reason:
      "זוהתה אי התאמה בין טיפול שמרני במסמך הרפואי לבין חיוב עבור ניתוח מורכב.",
  },
  {
    id: "100348922",
    hospital: "בית חולים שיבא",
    status: "ממתין לבדיקה",
    amount: "920 $",
    recommendation: "approve",
    decision: null,
    invoice: {
      number: "INV-7441",
      date: "14-06-2026",
      diagnosis: "דלקת ריאות",
      procedure: "בדיקת רופא, צילום חזה ואנטיביוטיקה",
      amount: "920 $",
      chargeLine: "בדיקת רופא, צילום חזה וטיפול תרופתי",
      fullText:
        "חשבונית בית חולים שיבא עבור ביקור דחוף.\n\nהחיוב כולל בדיקת רופא, צילום חזה וטיפול תרופתי ראשוני.\n\nסכום לתשלום: 920 $",
    },
    medical: {
      date: "14-06-2026",
      diagnosis: "דלקת ריאות קלה",
      procedure: "בדיקת רופא, צילום חזה ואנטיביוטיקה",
      notes: "הטיפול תואם את מחירון ההסכם.",
      matchLine: "בדיקה, צילום וטיפול תרופתי",
      fullText:
        "סיכום מסמך רפואי מבית חולים שיבא.\n\nהמטופלת נבדקה בשל חום ושיעול. צילום חזה תמך באבחנה של דלקת ריאות קלה.\n\nבוצעו בדיקת רופא, צילום חזה ומתן אנטיביוטיקה.",
    },
    reason: "המסמך הרפואי, הפרוצדורה והסכום תואמים את החשבונית ואת מחירון ההסכם.",
  },
  {
    id: "100348923",
    hospital: "בית חולים הדסה",
    status: "ממתין לבדיקה",
    amount: "1,240 $",
    recommendation: "approve",
    decision: null,
    invoice: {
      number: "INV-7447",
      date: "16-06-2026",
      diagnosis: "התייבשות",
      procedure: "עירוי נוזלים ובדיקות דם",
      amount: "1,240 $",
      chargeLine: "עירוי נוזלים, בדיקות דם והשגחה קצרה",
      fullText:
        "חשבונית בית חולים הדסה עבור טיפול במיון.\n\nהחיוב כולל עירוי נוזלים, בדיקות דם והשגחה קצרה.\n\nסכום לתשלום: 1,240 $",
    },
    medical: {
      date: "16-06-2026",
      diagnosis: "התייבשות לאחר מחלת חום",
      procedure: "עירוי נוזלים ובדיקות דם",
      notes: "שוחרר לאחר שיפור קליני.",
      matchLine: "טיפול במיון והשגחה קצרה",
      fullText:
        "סיכום מסמך רפואי מבית חולים הדסה.\n\nהמטופל הגיע עם סימני התייבשות לאחר מחלת חום. בוצעו בדיקות דם ועירוי נוזלים.\n\nלאחר שיפור במצבו שוחרר להמשך מעקב.",
    },
    reason: "כל פריטי החיוב מופיעים במסמך הרפואי והסכום בטווח מחירון ההסכם.",
  },
  {
    id: "100348924",
    hospital: "בית חולים רמבם",
    status: "ממתין לבדיקה",
    amount: "3,180 $",
    recommendation: "dispute",
    decision: null,
    invoice: {
      number: "INV-7452",
      date: "18-06-2026",
      diagnosis: "כאבי בטן",
      procedure: "CT בטן עם חומר ניגוד",
      amount: "3,180 $",
      chargeLine: "CT בטן עם חומר ניגוד",
      fullText:
        "חשבונית בית חולים רמבם עבור בדיקת הדמיה.\n\nהחיוב כולל CT בטן עם חומר ניגוד ופענוח מומחה.\n\nסכום לתשלום: 3,180 $",
    },
    medical: {
      date: "18-06-2026",
      diagnosis: "כאבי בטן",
      procedure: "בדיקת רופא ואולטרסאונד",
      notes: "לא נמצא תיעוד לביצוע CT.",
      matchLine: "אולטרסאונד בלבד",
      fullText:
        "סיכום מסמך רפואי מבית חולים רמבם.\n\nהמטופל הגיע עם כאבי בטן. בוצעו בדיקת רופא ואולטרסאונד בטן.\n\nאין במסמך תיעוד לביצוע CT או לשימוש בחומר ניגוד.",
    },
    reason: "החשבונית כוללת CT, אך במסמך הרפואי מופיע אולטרסאונד בלבד.",
  },
  {
    id: "100348925",
    hospital: "בית חולים מאיר",
    status: "ממתין לבדיקה",
    amount: "680 $",
    recommendation: "approve",
    decision: null,
    invoice: {
      number: "INV-7455",
      date: "20-06-2026",
      diagnosis: "חתך שטחי",
      procedure: "תפירה וחבישה",
      amount: "680 $",
      chargeLine: "ניקוי, תפירה וחבישה",
      fullText:
        "חשבונית בית חולים מאיר עבור טיפול בפציעה שטחית.\n\nהחיוב כולל ניקוי, תפירה וחבישה.\n\nסכום לתשלום: 680 $",
    },
    medical: {
      date: "20-06-2026",
      diagnosis: "חתך שטחי ביד",
      procedure: "ניקוי, תפירה וחבישה",
      notes: "הטיפול תועד במלואו.",
      matchLine: "ניקוי, תפירה וחבישה",
      fullText:
        "סיכום מסמך רפואי מבית חולים מאיר.\n\nהמטופל הגיע עם חתך שטחי בכף היד. בוצעו ניקוי, תפירה וחבישה.\n\nהומלץ על ביקורת והוצאת תפרים.",
    },
    reason: "החיוב תואם את התיעוד הרפואי ואת מחירון ההסכם.",
  },
  {
    id: "100348926",
    hospital: "בית חולים אסותא",
    status: "ממתין לבדיקה",
    amount: "2,410 $",
    recommendation: "approve",
    decision: null,
    invoice: {
      number: "INV-7462",
      date: "22-06-2026",
      diagnosis: "כאבים בחזה",
      procedure: "בדיקות דם, אקג והשגחה",
      amount: "2,410 $",
      chargeLine: "בירור קרדיאלי קצר",
      fullText:
        "חשבונית בית חולים אסותא עבור בירור קרדיאלי.\n\nהחיוב כולל בדיקות דם, אקג והשגחה קצרה.\n\nסכום לתשלום: 2,410 $",
    },
    medical: {
      date: "22-06-2026",
      diagnosis: "כאבים בחזה ללא ממצא חריף",
      procedure: "בדיקות דם, אקג והשגחה",
      notes: "שוחרר ללא צורך באשפוז.",
      matchLine: "בירור קרדיאלי קצר",
      fullText:
        "סיכום מסמך רפואי מבית חולים אסותא.\n\nהמטופל עבר בירור קרדיאלי בשל כאבים בחזה. בוצעו אקג, בדיקות דם והשגחה קצרה.\n\nלא נמצא ממצא חריף.",
    },
    reason: "הפרוצדורות והסכום תואמים את תיעוד המקרה.",
  },
  {
    id: "100348927",
    hospital: "בית חולים בילינסון",
    status: "נבדק",
    amount: "1,100 $",
    recommendation: "dispute",
    decision: "dispute",
    invoice: {
      number: "INV-7468",
      date: "23-06-2026",
      diagnosis: "שבר באצבע",
      procedure: "קיבוע גבס מלא",
      amount: "1,100 $",
      chargeLine: "קיבוע גבס מלא",
      fullText:
        "חשבונית בית חולים בילינסון עבור טיפול אורתופדי.\n\nהחיוב כולל קיבוע גבס מלא.\n\nסכום לתשלום: 1,100 $",
    },
    medical: {
      date: "23-06-2026",
      diagnosis: "חבלה קלה באצבע",
      procedure: "חבישה בלבד",
      notes: "לא תועד שבר ולא בוצע גבס.",
      matchLine: "חבישה בלבד",
      fullText:
        "סיכום מסמך רפואי מבית חולים בילינסון.\n\nהמטופלת נבדקה בשל חבלה באצבע. צילום ללא שבר. בוצעה חבישה בלבד.",
    },
    reason: "החיוב כולל גבס מלא שאינו מתועד במסמך הרפואי.",
  },
  {
    id: "100348928",
    hospital: "בית חולים שערי צדק",
    status: "נבדק",
    amount: "760 $",
    recommendation: "approve",
    decision: "approve",
    invoice: {
      number: "INV-7470",
      date: "24-06-2026",
      diagnosis: "דלקת אוזניים",
      procedure: "בדיקת רופא וטיפול תרופתי",
      amount: "760 $",
      chargeLine: "בדיקת רופא וטיפול תרופתי",
      fullText:
        "חשבונית בית חולים שערי צדק עבור ביקור רופא.\n\nהחיוב כולל בדיקה וטיפול תרופתי.\n\nסכום לתשלום: 760 $",
    },
    medical: {
      date: "24-06-2026",
      diagnosis: "דלקת אוזניים",
      procedure: "בדיקת רופא וטיפול תרופתי",
      notes: "תואם מחירון.",
      matchLine: "בדיקה וטיפול תרופתי",
      fullText:
        "סיכום מסמך רפואי מבית חולים שערי צדק.\n\nהמטופל נבדק בשל כאבי אוזניים. אובחנה דלקת וקיבל טיפול תרופתי.",
    },
    reason: "כל פריטי החיוב תואמים את המסמך הרפואי.",
  },
];

const sourceDocuments = {
  "100348921": {
    hospital: "Hospital Universitario San Carlos",
    country: "Spain",
    medicalLanguage: "Spanish",
    langCode: "es",
    invoiceProcedure: "Complex ankle fixation surgery",
    medicalTitle: "Informe de urgencias",
    department: "Servicio de Urgencias",
    doctor: "Dra. Elena García",
    patient: "Y. Israeli, passport ending 4821",
    visitReason: "Dolor e inflamación en tobillo izquierdo después de una torsión durante viaje.",
    findings:
      "Radiografía sin signos de fractura. Se observa edema leve y dolor localizado compatible con esguince leve.",
    treatment:
      "Exploración médica, radiografía simple, vendaje elástico y recomendación de reposo. No se realizó cirugía.",
    discharge: "Alta en buen estado general. Control médico si aumenta el dolor o la inflamación.",
  },
  "100348922": {
    hospital: "St. Thomas Medical Centre",
    country: "United Kingdom",
    medicalLanguage: "English",
    langCode: "en",
    invoiceProcedure: "Physician examination, chest X-ray and antibiotic treatment",
    medicalTitle: "Emergency visit summary",
    department: "Emergency Department",
    doctor: "Dr. Amelia Brown",
    patient: "Y. Israeli, passport ending 4821",
    visitReason: "Fever, cough and shortness of breath during travel.",
    findings:
      "Chest X-ray findings are consistent with mild pneumonia. Vital signs stable after initial treatment.",
    treatment:
      "Physician examination, chest X-ray and first dose of antibiotic treatment were provided.",
    discharge: "Discharged with oral antibiotics and recommendation for follow-up if symptoms worsen.",
  },
  "100348923": {
    hospital: "Charite Campus Mitte",
    country: "Germany",
    medicalLanguage: "German",
    langCode: "de",
    invoiceProcedure: "IV fluids, blood tests and short observation",
    medicalTitle: "Notaufnahmebericht",
    department: "Zentrale Notaufnahme",
    doctor: "Dr. Anna Schneider",
    patient: "Y. Israeli, Reisepass endet 4821",
    visitReason: "Schwäche, Schwindel und Verdacht auf Dehydratation nach Fiebererkrankung.",
    findings:
      "Klinische Zeichen einer leichten Dehydratation. Blutuntersuchungen ohne akuten pathologischen Befund.",
    treatment:
      "Intravenöse Flüssigkeit, Blutuntersuchungen und kurze Beobachtung in der Notaufnahme.",
    discharge: "Entlassung nach klinischer Besserung mit Empfehlung zur oralen Flüssigkeitszufuhr.",
  },
  "100348924": {
    hospital: "Ospedale San Raffaele",
    country: "Italy",
    medicalLanguage: "Italian",
    langCode: "it",
    invoiceProcedure: "Abdominal CT with contrast material",
    medicalTitle: "Referto di pronto soccorso",
    department: "Pronto Soccorso",
    doctor: "Dott.ssa Giulia Conti",
    patient: "Y. Israeli, passaporto termina 4821",
    visitReason: "Dolore addominale acuto durante soggiorno all'estero.",
    findings:
      "Visita medica ed ecografia addominale eseguite. Non risulta documentata una TC con mezzo di contrasto.",
    treatment:
      "Valutazione clinica, ecografia addominale e osservazione breve. Nessuna procedura TC registrata.",
    discharge: "Dimesso in condizioni stabili con indicazione a controllo se il dolore persiste.",
  },
  "100348925": {
    hospital: "Hopital Saint-Louis",
    country: "France",
    medicalLanguage: "French",
    langCode: "fr",
    invoiceProcedure: "Wound cleaning, simple suturing and dressing",
    medicalTitle: "Compte rendu de consultation",
    department: "Service des urgences",
    doctor: "Dr. Camille Martin",
    patient: "Y. Israeli, passeport finissant par 4821",
    visitReason: "Plaie superficielle de la main après une coupure accidentelle.",
    findings:
      "Plaie superficielle sans atteinte tendineuse ni signe d'infection. Saignement contrôlé.",
    treatment:
      "Nettoyage de la plaie, suture simple et pansement stérile réalisés aux urgences.",
    discharge: "Sortie avec consignes de surveillance et retrait des points selon recommandation.",
  },
  "100348926": {
    hospital: "Hospital da Luz Lisboa",
    country: "Portugal",
    medicalLanguage: "Portuguese",
    langCode: "pt",
    invoiceProcedure: "Short cardiac evaluation",
    medicalTitle: "Relatório de urgência",
    department: "Serviço de Urgência",
    doctor: "Dra. Marta Silva",
    patient: "Y. Israeli, passaporte termina 4821",
    visitReason: "Dor torácica sem trauma durante viagem.",
    findings:
      "ECG sem alterações agudas. Análises sanguíneas realizadas e vigilância clínica curta.",
    treatment:
      "Avaliação médica, ECG, análises sanguíneas e observação por curto período.",
    discharge: "Alta sem necessidade de internamento, com orientação para seguimento se houver recorrência.",
  },
  "100348927": {
    hospital: "Mount Sinai Urgent Care",
    country: "United States",
    medicalLanguage: "English",
    langCode: "en",
    invoiceProcedure: "Full plaster cast application",
    medicalTitle: "Urgent care discharge note",
    department: "Urgent Care Unit",
    doctor: "Dr. Rachel Miller",
    patient: "Y. Israeli, passport ending 4821",
    visitReason: "Minor finger injury after impact.",
    findings:
      "X-ray negative for fracture. Mild soft tissue swelling only. No cast application documented.",
    treatment: "Wound care and simple dressing were provided. No full plaster cast was applied.",
    discharge: "Patient discharged with advice for rest, elevation and return precautions.",
  },
  "100348928": {
    hospital: "Athens Medical Center",
    country: "Greece",
    medicalLanguage: "Greek",
    langCode: "el",
    invoiceProcedure: "Physician examination and medication treatment",
    medicalTitle: "Σημείωμα επειγόντων περιστατικών",
    department: "Τμήμα Επειγόντων",
    doctor: "Δρ. Μαρία Νικολάου",
    patient: "Y. Israeli, διαβατήριο λήγει σε 4821",
    visitReason: "Πόνος στο αυτί και μειωμένη ακοή κατά τη διάρκεια ταξιδιού.",
    findings:
      "Η κλινική εξέταση είναι συμβατή με οξεία μέση ωτίτιδα. Δεν τεκμηριώθηκαν επιπλοκές.",
    treatment: "Πραγματοποιήθηκε ιατρική εξέταση και χορηγήθηκε φαρμακευτική αγωγή.",
    discharge: "Εξιτήριο με οδηγίες φαρμακευτικής αγωγής και σύσταση επανεξέτασης εάν τα συμπτώματα επιμένουν.",
  },
};

cases.forEach((item) => {
  item.originalRecommendation = item.recommendation;
  item.source = sourceDocuments[item.id];
  if (item.source?.hospital) {
    item.hospital = item.source.hospital;
  }
});

const state = {
  view: "list",
  activeTab: "pending",
  page: 1,
  selectedCaseId: cases[0].id,
  showApprovalModal: false,
  showChangeModal: false,
  showDiscardModal: false,
  summarySource: null,
  viewedDocuments: new Set(),
};

const perPage = 6;
const app = document.querySelector("#app");

function recommendationText(type) {
  return type === "approve" ? "מומלץ לאשר" : "מומלץ לערער";
}

function recommendationBannerText(type) {
  return type === "approve"
    ? "זוהתה התאמה - מומלץ לאשר"
    : "זוהתה אי התאמה - מומלץ לערער";
}

function caseStatus(item) {
  if (item.decision === "approve") return "אושר";
  if (item.decision === "dispute") return "בערעור";
  return item.status;
}

function filteredCases() {
  if (state.activeTab === "reviewed") {
    return cases.filter((item) => item.decision);
  }

  return cases.filter((item) => !item.decision);
}

function selectedCase() {
  return cases.find((item) => item.id === state.selectedCaseId) || cases[0];
}

function setView(view, caseId, source = null) {
  state.view = view;
  state.showApprovalModal = false;
  state.showChangeModal = false;
  state.showDiscardModal = false;
  state.summarySource = view === "summary" ? source : null;
  if (caseId) state.selectedCaseId = caseId;
  if ((view === "recommendation" || view === "documents") && caseId) {
    const item = selectedCase();
    if (!item.decision && item.status === "ממתין לבדיקה") {
      item.status = "בתהליך";
    }
  }
  if (view === "documents") {
    state.viewedDocuments.add(state.selectedCaseId);
  }
  render();
}

function setTab(tab) {
  state.activeTab = tab;
  state.page = 1;
  render();
}

function setPage(page) {
  state.page = page;
  render();
}

function decide(decision) {
  const item = selectedCase();
  const confirmsEditedRecommendation =
    item.draftRecommendation && item.draftRecommendation !== item.recommendation && decision === item.draftRecommendation;
  if (confirmsEditedRecommendation) {
    item.originalRecommendation = item.originalRecommendation || item.recommendation;
    item.recommendation = decision;
    item.recommendationEdited = true;
    item.draftRecommendation = null;
  }
  item.decision = decision;
  item.status = "נבדק";
  state.showChangeModal = false;
  state.showDiscardModal = false;
  state.showApprovalModal = true;
  render();
}

function openChangeModal() {
  state.showApprovalModal = false;
  state.showDiscardModal = false;
  state.showChangeModal = true;
  render();
}

function closeChangeModal() {
  state.showChangeModal = false;
  render();
}

function openDiscardModal() {
  state.showApprovalModal = false;
  state.showChangeModal = false;
  state.showDiscardModal = true;
  render();
}

function closeDiscardModal() {
  state.showDiscardModal = false;
  render();
}

function changeRecommendation() {
  const item = selectedCase();
  item.draftRecommendation = item.recommendation === "approve" ? "dispute" : "approve";
  if (!item.decision) {
    item.status = "בתהליך";
  }
  setView("recommendation");
}

function discardRecommendationChange() {
  const item = selectedCase();
  item.draftRecommendation = null;
  state.showDiscardModal = false;
  if (!item.decision) {
    item.status = "בתהליך";
  }
  setView("recommendation");
}

function closeApprovalModal() {
  state.showApprovalModal = false;
  renderDocumentView();
}

function reviewerDecisionText(item) {
  if (item.decision === "approve") return "התשלום אושר";
  if (item.decision === "dispute") return "הועבר לערעור";
  return "טרם התקבלה החלטה";
}

function renderBadge(type) {
  return `<span class="badge ${type}">${recommendationText(type)}</span>`;
}

function reviewerDecisionBadge(item) {
  const type = item.decision || item.recommendation;
  const text = type === "approve" ? "אושר לתשלום" : "הועבר לערעור";
  return `<span class="badge reviewer ${type}">${text}</span>`;
}

function aiRelationBadge(item) {
  const originalRecommendation = item.originalRecommendation || item.recommendation;
  const wasChanged = item.decision && item.decision !== originalRecommendation;
  return `<span class="badge ai-relation ${wasChanged ? "changed" : "accepted"}">${
    wasChanged ? "המלצת AI שונתה" : "המלצת AI אושרה"
  }</span>`;
}

function renderViewIcon() {
  return `
    <svg class="view-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  `;
}

function renderIcon(type) {
  if (type === "medical") {
    return `
      <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"></path>
        <path d="M9 8h6"></path>
        <path d="M12 11v5"></path>
        <path d="M9.5 13.5h5"></path>
      </svg>
    `;
  }

  return `
    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3h10a2 2 0 0 1 2 2v16l-3-2-3 2-3-2-3 2V5a2 2 0 0 1 2-2Z"></path>
      <path d="M9 8h6"></path>
      <path d="M9 12h6"></path>
      <path d="M9 16h4"></path>
    </svg>
  `;
}

function renderInvoiceDocument(item) {
  return `
    <div class="document-preview invoice-document source-ltr" lang="en" dir="ltr">
      <div class="document-preview-header">
        <div>
          <h3>Hospital Invoice / Payment Request</h3>
          <p>${item.hospital}<br>International Billing Department, ${item.source.country}</p>
        </div>
        <div class="doc-stamp">ORIGINAL<br>${item.invoice.number}</div>
      </div>

      <div class="doc-section">
        <div class="doc-grid">
          <div class="doc-field">
            <span>Invoice number</span>
            <strong>${item.invoice.number}</strong>
          </div>
          <div class="doc-field">
            <span>Issue date</span>
            <strong>${item.invoice.date}</strong>
          </div>
          <div class="doc-field">
            <span>Patient</span>
            <strong>Y. Israeli, passport ending 4821</strong>
          </div>
          <div class="doc-field">
            <span>Payer</span>
            <strong>Company X Travel Health Insurance</strong>
          </div>
        </div>
      </div>

      <div class="doc-section">
        <h4>Billing details</h4>
        <table class="invoice-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Description</th>
              <th>Qty</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>SRV-001</td>
              <td>${item.source.invoiceProcedure}</td>
              <td>1</td>
              <td>${item.invoice.amount}</td>
            </tr>
            <tr>
              <td>ADM-010</td>
              <td>Administrative handling fee according to provider agreement</td>
              <td>Included</td>
              <td>0 $</td>
            </tr>
          </tbody>
        </table>
        <div class="invoice-total">
          <span>Total amount due</span>
          <strong>${item.invoice.amount}</strong>
        </div>
      </div>

      <div class="doc-section">
        <h4>Billing note</h4>
        <p class="medical-paragraph">
          This invoice is submitted under the direct billing agreement with Company X. The billed procedure is based on the service code recorded by the hospital billing system.
        </p>
      </div>
    </div>
  `;
}

function renderMedicalDocument(item) {
  return `
    <div class="document-preview medical-document source-ltr" lang="${item.source.langCode}" dir="ltr">
      <div class="document-preview-header">
        <div>
          <h3>${item.source.medicalTitle}</h3>
          <p>${item.hospital}<br>${item.source.department}, ${item.source.country}</p>
        </div>
        <div class="doc-stamp">${item.source.medicalLanguage}<br>${item.id}</div>
      </div>

      <div class="doc-section">
        <div class="doc-grid">
          <div class="doc-field">
            <span>Visit date</span>
            <strong>${item.medical.date}</strong>
          </div>
          <div class="doc-field">
            <span>Patient</span>
            <strong>${item.source.patient}</strong>
          </div>
          <div class="doc-field">
            <span>Attending clinician</span>
            <strong>${item.source.doctor}</strong>
          </div>
          <div class="doc-field">
            <span>Document language</span>
            <strong>${item.source.medicalLanguage}</strong>
          </div>
        </div>
      </div>

      <div class="doc-section">
        <h4>Reason for visit</h4>
        <p class="medical-paragraph">
          ${item.source.visitReason}
        </p>
      </div>

      <div class="doc-section">
        <h4>Clinical findings</h4>
        <p class="medical-paragraph">
          ${item.source.findings}
        </p>
      </div>

      <div class="doc-section">
        <h4>Treatment provided</h4>
        <ul class="medical-list">
          <li>${item.source.treatment}</li>
          <li>${item.source.discharge}</li>
        </ul>
      </div>
    </div>
  `;
}

function renderList() {
  const items = filteredCases();
  const isReviewedTab = state.activeTab === "reviewed";
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const pageItems = items.slice((state.page - 1) * perPage, state.page * perPage);
  const pendingCount = cases.filter((item) => !item.decision).length;
  const reviewedCount = cases.filter((item) => item.decision).length;
  const disputeCount = items.filter((item) => item.recommendation === "dispute").length;

  app.innerHTML = `
    <section class="page">
      <nav class="tabs" aria-label="סינון מקרים">
        <button class="tab ${state.activeTab === "pending" ? "active" : ""}" data-tab="pending">ממתינים לבדיקה</button>
        <button class="tab ${state.activeTab === "reviewed" ? "active" : ""}" data-tab="reviewed">נבדקו</button>
      </nav>

      <div class="list-panel">
        <div class="list-toolbar">
          <div>
            <h1>רשימת מקרים לבדיקת בודק קליני</h1>
            <p>המערכת מציגה המלצת AI, סכום חשבונית וסטטוס טיפול לכל מקרה.</p>
          </div>
          <div class="stats" aria-label="סיכום מקרים">
            <div class="stat"><strong>${pendingCount}</strong><span>ממתינים</span></div>
            <div class="stat"><strong>${reviewedCount}</strong><span>נבדקו</span></div>
            <div class="stat"><strong>${disputeCount}</strong><span>מומלצים לערעור</span></div>
          </div>
        </div>

        <div class="list-table ${isReviewedTab ? "reviewed-table" : ""}">
          <div class="list-header" aria-hidden="true">
            ${
              isReviewedTab
                ? `<span>מספר מקרה</span>
                   <span>בית חולים</span>
                   <span>סכום</span>
                   <span>המלצת AI</span>
                   <span>החלטת הבודק</span>
                   <span>יחס ל AI</span>
                   <span>צפייה</span>`
                : `<span>מספר מקרה</span>
                   <span>בית חולים</span>
                   <span>סכום</span>
                   <span>המלצת AI</span>
                   <span>סטטוס</span>`
            }
          </div>

          <div class="case-list">
            ${
              pageItems.length
                ? pageItems
                    .map(
                      (item) => `
                        ${
                          isReviewedTab
                            ? `<div class="case-row reviewed-row">
                               <span class="case-number">${item.id}</span>
                               <span class="hospital">${item.hospital}</span>
                               <span class="amount">${item.amount}</span>
                               <span class="recommendation-cell">${renderBadge(
                                 item.originalRecommendation || item.recommendation
                               )}</span>
                               <span class="reviewer-cell">${reviewerDecisionBadge(item)}</span>
                               <span class="ai-relation-cell">${aiRelationBadge(item)}</span>
                               <span class="view-cell">
                                 <button class="view-action" data-summary-case-id="${item.id}" aria-label="צפייה בסיכום החלטה למקרה ${item.id}">
                                   ${renderViewIcon()}
                                 </button>
                               </span>
                             </div>`
                            : `<button class="case-row" data-case-id="${item.id}">
                               <span class="case-number">${item.id}</span>
                               <span class="hospital">${item.hospital}</span>
                               <span class="amount">${item.amount}</span>
                               <span class="recommendation-cell">${renderBadge(item.recommendation)}</span>
                               <span class="status">${caseStatus(item)}</span>
                             </button>`
                        }
                      `
                    )
                    .join("")
                : `<div class="empty-state">אין מקרים להצגה בלשונית זו.</div>`
            }
          </div>

          <div class="pagination" aria-label="עמודים">
            <button class="arrow-button" data-page="${Math.max(1, state.page - 1)}" aria-label="עמוד קודם">‹</button>
            ${Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;
              return `<button class="page-button ${page === state.page ? "active" : ""}" data-page="${page}">${page}</button>`;
            }).join("")}
            ${totalPages > 3 ? `<span class="page-button" aria-hidden="true">...</span>` : ""}
            <button class="arrow-button" data-page="${Math.min(totalPages, state.page + 1)}" aria-label="עמוד הבא">›</button>
          </div>
        </div>
      </div>
    </section>
  `;

  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => setTab(button.dataset.tab));
  });

  document.querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => setPage(Number(button.dataset.page)));
  });

  document.querySelectorAll("[data-case-id]").forEach((button) => {
    button.addEventListener("click", () => setView("recommendation", button.dataset.caseId));
  });

  document.querySelectorAll("[data-summary-case-id]").forEach((button) => {
    button.addEventListener("click", () => setView("summary", button.dataset.summaryCaseId, "reviewed-board"));
  });
}

function renderField(label, value) {
  return `
    <div>
      <span class="field-label">${label}</span>
      <p class="field-value">${value}</p>
    </div>
  `;
}

function renderCompareRows(item, type) {
  const rows =
    type === "invoice"
      ? [
          ["תאריך", item.invoice.date],
          ["אבחנה", item.invoice.diagnosis],
          ["פרוצדורה", item.invoice.procedure],
          ["סכום", item.invoice.amount],
        ]
      : [
          ["תאריך", item.medical.date],
          ["אבחנה", item.medical.diagnosis],
          ["פרוצדורה", item.medical.procedure],
          ["סכום", "לא רלוונטי במסמך הרפואי"],
        ];

  return `
    <div class="compare-fields">
      ${rows
        .map(
          ([label, value]) => `
            <div class="compare-row">
              <span class="field-label">${label}</span>
              <p class="field-value">${value}</p>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderSummaryCards(item, mode = "compact") {
  const isFull = mode === "full";

  return `
    <div class="comparison-grid">
      <article class="document-card invoice ${isFull ? "" : "compact"}">
        ${
          isFull
            ? `<span class="source-pill">${renderIcon("invoice")} מקור · חשבונית באנגלית</span>`
            : ""
        }
        ${
          isFull
            ? ""
            : `<div class="document-heading">
                <span class="icon-box invoice-icon">${renderIcon("invoice")}</span>
                <h2>סיכום חשבונית</h2>
              </div>`
        }
        ${
          isFull
            ? renderInvoiceDocument(item)
            : `${renderCompareRows(item, "invoice")}
              <div class="summary-box ${item.recommendation}">
                חיוב: ${item.invoice.chargeLine}
                ${item.recommendation === "approve" ? `<span class="check" aria-hidden="true">✓</span>` : ""}
              </div>`
        }
      </article>

      <article class="document-card medical ${isFull ? "" : "compact"}">
        ${
          isFull
            ? `<span class="source-pill">${renderIcon("medical")} מקור · מסמך רפואי (${item.source.medicalLanguage})</span>`
            : ""
        }
        ${
          isFull
            ? ""
            : `<div class="document-heading">
                <span class="icon-box medical-icon">${renderIcon("medical")}</span>
                <h2>סיכום מסמך רפואי</h2>
              </div>`
        }
        ${
          isFull
            ? renderMedicalDocument(item)
            : `${renderCompareRows(item, "medical")}
              <div class="summary-box approve">
                מתועד: ${item.medical.matchLine}
                <span class="check" aria-hidden="true">✓</span>
              </div>`
        }
      </article>
    </div>
  `;
}

function renderCaseHeader(item) {
  const hasPendingEditedDecision = item.draftRecommendation && item.draftRecommendation !== item.recommendation;
  const bannerType = hasPendingEditedDecision ? item.draftRecommendation : item.recommendation;
  const showEditedLabel = item.recommendationEdited || hasPendingEditedDecision;

  return `
    <div class="case-top">
      <button class="back-link" data-view="list">חזרה לרשימה</button>
      <h1 class="case-title">מספר מקרה - ${item.id}</h1>
    </div>
    <div class="recommendation-banner ${bannerType}">
      ${showEditedLabel ? `<span class="edited-chip">נערך ידנית</span>` : ""}
      ${recommendationBannerText(bannerType)}
    </div>
  `;
}

function renderRecommendationView() {
  const item = selectedCase();
  const hasViewedDocuments = state.viewedDocuments.has(item.id);
  const hasEditedDecision = item.draftRecommendation && item.draftRecommendation !== item.recommendation;

  app.innerHTML = `
    <section class="page">
      ${renderCaseHeader(item)}
      ${renderSummaryCards(item)}
      <p class="decision-note">${item.reason}</p>
      <div class="actions">
        ${
          hasEditedDecision
            ? `<button class="secondary-action neutral-action" data-view="documents">צפייה במסמכים</button>
               <button class="secondary-action change-action" data-discard-change>ביטול שינויים</button>
               <button class="primary-action" data-decision="${item.draftRecommendation}">אישור המלצה</button>`
            : hasViewedDocuments
            ? `<button class="secondary-action neutral-action" data-view="documents">צפייה במסמכים</button>
               <button class="secondary-action change-action" data-change-recommendation>שינוי המלצה</button>
               <button class="primary-action" data-decision="${item.recommendation}">אישור המלצה</button>`
            : `<button class="primary-action" data-view="documents">צפייה במסמכים</button>`
        }
      </div>
      ${state.showApprovalModal ? renderApprovalModal() : ""}
      ${state.showChangeModal ? renderChangeRecommendationModal() : ""}
      ${state.showDiscardModal ? renderDiscardChangesModal() : ""}
    </section>
  `;

  bindNavigation();
  document.querySelector("[data-decision]")?.addEventListener("click", (event) => {
    decide(event.currentTarget.dataset.decision);
  });
  document.querySelector("[data-change-recommendation]")?.addEventListener("click", () => {
    openChangeModal();
  });
  document.querySelector("[data-discard-change]")?.addEventListener("click", () => {
    openDiscardModal();
  });
  bindChangeModal();
  bindDiscardModal();
  document.querySelector("[data-modal-summary]")?.addEventListener("click", () => setView("summary"));
  document.querySelector("[data-modal-list]")?.addEventListener("click", () => setView("list"));
}

function renderApprovalModal() {
  return `
    <div class="modal-backdrop" role="presentation">
      <section class="approval-modal" role="dialog" aria-modal="true" aria-labelledby="approval-title">
        <h2 id="approval-title">ההמלצה אושרה!</h2>
        <div class="modal-check" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5 10 17l9-10"></path>
          </svg>
        </div>
        <div class="modal-actions">
          <button class="secondary-action" data-modal-summary>סיכום המלצה</button>
          <button class="primary-action" data-modal-list>חזרה לרשימה</button>
        </div>
      </section>
    </div>
  `;
}

function renderChangeRecommendationModal() {
  return `
    <div class="modal-backdrop change-backdrop" role="presentation">
      <section class="approval-modal change-modal" role="dialog" aria-modal="true" aria-labelledby="change-title">
        <h2 id="change-title">האם אתה בטוח שברצונך<br />לשנות את המלצת ה AI?</h2>
        <div class="change-modal-actions">
          <button class="change-cancel" data-change-cancel>ביטול</button>
          <button class="change-confirm" data-change-confirm>אישור</button>
        </div>
      </section>
    </div>
  `;
}

function renderDiscardChangesModal() {
  return `
    <div class="modal-backdrop change-backdrop" role="presentation">
      <section class="approval-modal change-modal" role="dialog" aria-modal="true" aria-labelledby="discard-title">
        <h2 id="discard-title">האם אתה בטוח שאתה רוצה<br />לבטל את השינויים?</h2>
        <div class="change-modal-actions">
          <button class="change-cancel" data-discard-cancel>ביטול</button>
          <button class="change-confirm" data-discard-confirm>אישור</button>
        </div>
      </section>
    </div>
  `;
}

function renderDocumentView() {
  const item = selectedCase();

  app.innerHTML = `
    <section class="page">
      ${renderCaseHeader(item)}
      ${renderSummaryCards(item, "full")}
      <div class="actions">
        <button class="secondary-action neutral-action" data-view="recommendation">חזרה להמלצה</button>
        <button class="secondary-action change-action" data-change-recommendation>שינוי המלצה</button>
        <button class="primary-action" data-decision="${item.recommendation}">אישור ההמלצה</button>
      </div>
      ${state.showApprovalModal ? renderApprovalModal() : ""}
      ${state.showChangeModal ? renderChangeRecommendationModal() : ""}
      ${state.showDiscardModal ? renderDiscardChangesModal() : ""}
    </section>
  `;

  bindNavigation();
  document.querySelector("[data-decision]")?.addEventListener("click", (event) => {
    decide(event.currentTarget.dataset.decision);
  });
  document.querySelector("[data-change-recommendation]")?.addEventListener("click", () => {
    openChangeModal();
  });
  bindChangeModal();
  document.querySelector("[data-modal-summary]")?.addEventListener("click", () => setView("summary"));
  document.querySelector("[data-modal-list]")?.addEventListener("click", () => setView("list"));
}

function renderSummaryView() {
  const item = selectedCase();
  const aiRecommendation = item.originalRecommendation || item.recommendation;
  const fromReviewedBoard = state.summarySource === "reviewed-board";

  app.innerHTML = `
    <section class="page summary-page">
      <div class="case-top">
        <button class="back-link" data-view="${fromReviewedBoard ? "list" : "recommendation"}">${
          fromReviewedBoard ? "חזרה לרשימה" : "חזרה למקרה"
        }</button>
        <h1 class="case-title">מספר מקרה - ${item.id}</h1>
      </div>

      <article class="decision-summary-card">
        <header>
          <span class="source-pill">${renderIcon("invoice")} סיכום החלטה</span>
          <h2>סיכום המלצה והחלטת בודק</h2>
        </header>

        <div class="summary-detail-grid">
          <div class="summary-detail">
            <span>מספר מקרה</span>
            <strong>${item.id}</strong>
          </div>
          <div class="summary-detail">
            <span>המלצת AI</span>
            <strong class="${aiRecommendation}">${recommendationText(aiRecommendation)}</strong>
          </div>
          <div class="summary-detail">
            <span>החלטת הבודק</span>
            <strong class="${item.decision || item.recommendation}">${reviewerDecisionText(item)}</strong>
          </div>
          <div class="summary-detail">
            <span>תשלום</span>
            <strong>${item.invoice.amount}</strong>
          </div>
          <div class="summary-detail">
            <span>בית חולים</span>
            <strong>${item.hospital}</strong>
          </div>
          <div class="summary-detail">
            <span>תאריך</span>
            <strong>${item.invoice.date}</strong>
          </div>
          <div class="summary-detail wide">
            <span>הערת הבודק</span>
            <strong>${item.reason}</strong>
          </div>
        </div>
      </article>

      <div class="actions">
        <button class="primary-action" data-view="${fromReviewedBoard ? "recommendation" : "list"}">${
          fromReviewedBoard ? "צפייה בהמלצה" : "חזרה לרשימה"
        }</button>
      </div>
    </section>
  `;

  bindNavigation();
}

function bindNavigation() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });
}

function bindChangeModal() {
  document.querySelector("[data-change-cancel]")?.addEventListener("click", closeChangeModal);
  document.querySelector("[data-change-confirm]")?.addEventListener("click", changeRecommendation);
}

function bindDiscardModal() {
  document.querySelector("[data-discard-cancel]")?.addEventListener("click", closeDiscardModal);
  document.querySelector("[data-discard-confirm]")?.addEventListener("click", discardRecommendationChange);
}

function render() {
  if (state.view === "recommendation") {
    renderRecommendationView();
    return;
  }

  if (state.view === "documents") {
    renderDocumentView();
    return;
  }

  if (state.view === "summary") {
    renderSummaryView();
    return;
  }

  renderList();
}

render();
