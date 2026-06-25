const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// ─────────────────────────────────────────────────────────────────────────────
// TIMETABLES DATA
// ─────────────────────────────────────────────────────────────────────────────
const timetables = {

  // ═══════════════════════════════════════════════
  // D2 CS A — SECTION A1 (Group D2 A1)
  // ═══════════════════════════════════════════════
  "CSE(15)_D2CSA1": { schedule: [
    // MONDAY
    { day:"Monday", start:"09:00", end:"10:00", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G18", type:"Lecture" },
    { day:"Monday", start:"10:30", end:"12:30", subject:"OS Lab", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"SL-I LAB", type:"Lab" },
    { day:"Monday", start:"11:30", end:"12:30", subject:"OS Lab", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"SL-I LAB", type:"Lab" },
    { day:"Monday", start:"13:30", end:"14:30", subject:"Database Management Systems", faculty:"Pf. Jasmine Kaur (JK)", room:"G16", type:"Lecture" },
    { day:"Monday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G15", type:"Lecture" },
    { day:"Monday", start:"15:30", end:"16:30", subject:"Computer Networks", faculty:"Pf. Daljit Singh (DS)", room:"G15", type:"Lecture" },
    // TUESDAY
    { day:"Tuesday", start:"08:30", end:"10:30", subject:"DBMS Lab", faculty:"Pf. Jasmine Kaur (JK)", room:"SL-IV LAB", type:"Lab" },
    { day:"Tuesday", start:"09:30", end:"11:30", subject:"DBMS Lab", faculty:"Pf. Jasmine Kaur (JK)", room:"SL-IV LAB", type:"Lab" },
    { day:"Tuesday", start:"10:30", end:"12:30", subject:"AI Lab", faculty:"Pf. Jasdeep Kaur (JSK)", room:"SL-II LAB", type:"Lab" },
    { day:"Tuesday", start:"11:30", end:"13:30", subject:"AI Lab", faculty:"Pf. Jasdeep Kaur (JSK)", room:"SL-II LAB", type:"Lab" },
    { day:"Tuesday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G12", type:"Lecture" },
    { day:"Tuesday", start:"15:30", end:"16:30", subject:"EVS", faculty:"Pf. Komalpreet (App. Sci.)", room:"G17", type:"Lecture" },
    // WEDNESDAY
    { day:"Wednesday", start:"08:30", end:"09:30", subject:"EVS", faculty:"Pf. Komalpreet (App. Sci.)", room:"G13", type:"Lecture" },
    { day:"Wednesday", start:"09:30", end:"10:30", subject:"Computer Networks", faculty:"Pf. Daljit Singh (DS)", room:"G14", type:"Lecture" },
    { day:"Wednesday", start:"10:30", end:"12:30", subject:"DAT Lab", faculty:"Pf. Sita Rani (SR)", room:"SL-III LAB", type:"Lab" },
    { day:"Wednesday", start:"11:30", end:"13:30", subject:"DAT Lab", faculty:"Pf. Sita Rani (SR)", room:"SL-III LAB", type:"Lab" },
    { day:"Wednesday", start:"13:30", end:"14:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G18", type:"Lecture" },
    { day:"Wednesday", start:"14:30", end:"15:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G17", type:"Lecture" },
    { day:"Wednesday", start:"15:30", end:"16:30", subject:"DBMS", faculty:"Pf. Jasmine Kaur (JK)", room:"G17", type:"Lecture" },
    // THURSDAY
    { day:"Thursday", start:"08:30", end:"09:30", subject:"Computer Networks", faculty:"Pf. Daljit Singh (DS)", room:"G17", type:"Lecture" },
    { day:"Thursday", start:"09:30", end:"10:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G17", type:"Lecture" },
    { day:"Thursday", start:"10:30", end:"11:30", subject:"Mentoring Class", faculty:"", room:"G16", type:"Lecture" },
    { day:"Thursday", start:"11:30", end:"12:30", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G16", type:"Lecture" },
    { day:"Thursday", start:"13:30", end:"14:30", subject:"DBMS", faculty:"Pf. Jasmine Kaur (JK)", room:"G14", type:"Lecture" },
    { day:"Thursday", start:"14:30", end:"16:30", subject:"CN Lab", faculty:"Pf. Satinderpal Singh (SPS)", room:"H/W LAB", type:"Lab" },
    { day:"Thursday", start:"15:30", end:"17:30", subject:"CN Lab", faculty:"Pf. Satinderpal Singh (SPS)", room:"H/W LAB", type:"Lab" },
    // FRIDAY
    { day:"Friday", start:"09:30", end:"10:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G12", type:"Lecture" },
    { day:"Friday", start:"10:30", end:"11:30", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G12", type:"Lecture" },
    { day:"Friday", start:"11:30", end:"12:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G12", type:"Lecture" },
    { day:"Friday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"S214", type:"Lecture" },
    { day:"Friday", start:"14:30", end:"15:30", subject:"Computer Networks", faculty:"Pf. Daljit Singh (DS)", room:"G15", type:"Lecture" },
  ]},

  // ═══════════════════════════════════════════════
  // D2 CS A — SECTION A2 (Group D2 A2)
  // ═══════════════════════════════════════════════
  "CSE(15)_D2CSA2": { schedule: [
    // MONDAY
    { day:"Monday", start:"09:00", end:"10:00", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G18", type:"Lecture" },
    { day:"Monday", start:"10:30", end:"12:30", subject:"DAT Lab", faculty:"Pf. Sita Rani (SR)", room:"R LAB", type:"Lab" },
    { day:"Monday", start:"11:30", end:"13:30", subject:"DAT Lab", faculty:"Pf. Sita Rani (SR)", room:"R LAB", type:"Lab" },
    { day:"Monday", start:"13:30", end:"14:30", subject:"Database Management Systems", faculty:"Pf. Jasmine Kaur (JK)", room:"G16", type:"Lecture" },
    { day:"Monday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G15", type:"Lecture" },
    { day:"Monday", start:"15:30", end:"16:30", subject:"Computer Networks", faculty:"Pf. Daljit Singh (DS)", room:"G15", type:"Lecture" },
    // TUESDAY
    { day:"Tuesday", start:"08:30", end:"10:30", subject:"OS Lab", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"R LAB", type:"Lab" },
    { day:"Tuesday", start:"09:30", end:"11:30", subject:"OS Lab", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"R LAB", type:"Lab" },
    { day:"Tuesday", start:"10:30", end:"12:30", subject:"CN Lab", faculty:"Pf. Satinderpal Singh (SPS)", room:"OS LAB", type:"Lab" },
    { day:"Tuesday", start:"11:30", end:"13:30", subject:"CN Lab", faculty:"Pf. Satinderpal Singh (SPS)", room:"OS LAB", type:"Lab" },
    { day:"Tuesday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G12", type:"Lecture" },
    { day:"Tuesday", start:"14:30", end:"15:30", subject:"Computer Networks", faculty:"Pf. Daljit Singh (DS)", room:"G14", type:"Lecture" },
    { day:"Tuesday", start:"15:30", end:"16:30", subject:"EVS", faculty:"Pf. Komalpreet (App. Sci.)", room:"G17", type:"Lecture" },
    // WEDNESDAY
    { day:"Wednesday", start:"08:30", end:"09:30", subject:"EVS", faculty:"Pf. Komalpreet (App. Sci.)", room:"G13", type:"Lecture" },
    { day:"Wednesday", start:"09:30", end:"10:30", subject:"Computer Networks", faculty:"Pf. Daljit Singh (DS)", room:"G14", type:"Lecture" },
    { day:"Wednesday", start:"10:30", end:"12:30", subject:"DBMS Lab", faculty:"Pf. Jasmine Kaur (JK)", room:"OS LAB", type:"Lab" },
    { day:"Wednesday", start:"11:30", end:"13:30", subject:"DBMS Lab", faculty:"Pf. Jasmine Kaur (JK)", room:"OS LAB", type:"Lab" },
    { day:"Wednesday", start:"13:30", end:"14:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G18", type:"Lecture" },
    { day:"Wednesday", start:"14:30", end:"15:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G17", type:"Lecture" },
    { day:"Wednesday", start:"15:30", end:"16:30", subject:"DBMS", faculty:"Pf. Jasmine Kaur (JK)", room:"G17", type:"Lecture" },
    // THURSDAY
    { day:"Thursday", start:"08:30", end:"09:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G14", type:"Lecture" },
    { day:"Thursday", start:"09:30", end:"10:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G17", type:"Lecture" },
    { day:"Thursday", start:"10:30", end:"11:30", subject:"Mentoring Class", faculty:"", room:"G16", type:"Lecture" },
    { day:"Thursday", start:"11:30", end:"12:30", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G16", type:"Lecture" },
    { day:"Thursday", start:"13:30", end:"14:30", subject:"DBMS", faculty:"Pf. Jasmine Kaur (JK)", room:"G14", type:"Lecture" },
    { day:"Thursday", start:"14:30", end:"16:30", subject:"AI Lab", faculty:"Pf. Jasdeep Kaur (JSK)", room:"SL-II LAB", type:"Lab" },
    { day:"Thursday", start:"15:30", end:"17:30", subject:"AI Lab", faculty:"Pf. Jasdeep Kaur (JSK)", room:"SL-II LAB", type:"Lab" },
    // FRIDAY
    { day:"Friday", start:"09:30", end:"10:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G12", type:"Lecture" },
    { day:"Friday", start:"10:30", end:"11:30", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G12", type:"Lecture" },
    { day:"Friday", start:"11:30", end:"12:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G12", type:"Lecture" },
    { day:"Friday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"S214", type:"Lecture" },
    { day:"Friday", start:"14:30", end:"15:30", subject:"Computer Networks", faculty:"Pf. Daljit Singh (DS)", room:"G15", type:"Lecture" },
  ]},

  // ═══════════════════════════════════════════════
  // D2 CS B — SECTION B1 (Group D2 B1)
  // ═══════════════════════════════════════════════
  "CSE(15)_D2CSB1": { schedule: [
    // MONDAY
    { day:"Monday", start:"09:30", end:"11:30", subject:"DBMS Lab", faculty:"Pf. Amanpreet Singh Brar (ASB)", room:"SL-III LAB", type:"Lab" },
    { day:"Monday", start:"10:30", end:"12:30", subject:"DBMS Lab", faculty:"Pf. Amanpreet Singh Brar (ASB)", room:"SL-III LAB", type:"Lab" },
    { day:"Monday", start:"11:30", end:"12:30", subject:"Computer Networks", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"G17", type:"Lecture" },
    { day:"Monday", start:"13:30", end:"14:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G15", type:"Lecture" },
    { day:"Monday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. PreetKamal Singh (PKS)", room:"G14", type:"Lecture" },
    { day:"Monday", start:"15:30", end:"16:30", subject:"Mentoring Class", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"G13", type:"Lecture" },
    // TUESDAY
    { day:"Tuesday", start:"08:30", end:"09:30", subject:"EVS", faculty:"Pf. Komalpreet (App. Sci.)", room:"G13", type:"Lecture" },
    { day:"Tuesday", start:"10:30", end:"12:30", subject:"CN Lab", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"H/W LAB", type:"Lab" },
    { day:"Tuesday", start:"11:30", end:"13:30", subject:"CN Lab", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"H/W LAB", type:"Lab" },
    { day:"Tuesday", start:"13:30", end:"14:30", subject:"Artificial Intelligence", faculty:"Pf. Aashish (AS)", room:"S213", type:"Lecture" },
    { day:"Tuesday", start:"14:30", end:"15:30", subject:"DBMS", faculty:"Pf. Amanpreet Singh Brar (ASB)", room:"S213", type:"Lecture" },
    { day:"Tuesday", start:"15:30", end:"16:30", subject:"Computer Networks", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"G14", type:"Lecture" },
    // WEDNESDAY
    { day:"Wednesday", start:"08:30", end:"10:30", subject:"AI Lab", faculty:"Pf. Aashish (AS)", room:"DBMS LAB", type:"Lab" },
    { day:"Wednesday", start:"09:30", end:"11:30", subject:"AI Lab", faculty:"Pf. Aashish (AS)", room:"DBMS LAB", type:"Lab" },
    { day:"Wednesday", start:"10:30", end:"11:30", subject:"DBMS", faculty:"Pf. Amanpreet Singh Brar (ASB)", room:"G13", type:"Lecture" },
    { day:"Wednesday", start:"11:30", end:"12:30", subject:"Artificial Intelligence", faculty:"Pf. Aashish (AS)", room:"G15", type:"Lecture" },
    { day:"Wednesday", start:"13:30", end:"14:30", subject:"Discrete Mathematics", faculty:"Pf. PreetKamal Singh (PKS)", room:"S213", type:"Lecture" },
    { day:"Wednesday", start:"14:30", end:"15:30", subject:"Operating Systems", faculty:"Pf. Kuljit Kaur (KK)", room:"G12", type:"Lecture" },
    { day:"Wednesday", start:"15:30", end:"16:30", subject:"Discrete Mathematics", faculty:"Pf. PreetKamal Singh (PKS)", room:"S213", type:"Lecture" },
    // THURSDAY
    { day:"Thursday", start:"08:30", end:"10:30", subject:"DAT Lab", faculty:"Pf. Sita Rani (SR)", room:"SL-IV LAB", type:"Lab" },
    { day:"Thursday", start:"09:30", end:"11:30", subject:"DAT Lab", faculty:"Pf. Sita Rani (SR)", room:"SL-IV LAB", type:"Lab" },
    { day:"Thursday", start:"10:30", end:"11:30", subject:"Operating Systems", faculty:"Pf. Kuljit Kaur (KK)", room:"S214", type:"Lecture" },
    { day:"Thursday", start:"11:30", end:"12:30", subject:"Discrete Mathematics", faculty:"Pf. PreetKamal Singh (PKS)", room:"G14", type:"Lecture" },
    { day:"Thursday", start:"13:30", end:"14:30", subject:"EVS", faculty:"Pf. Komalpreet (App. Sci.)", room:"S218", type:"Lecture" },
    { day:"Thursday", start:"14:30", end:"16:30", subject:"CN Lab", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"H/W LAB", type:"Lab" },
    { day:"Thursday", start:"15:30", end:"17:30", subject:"CN Lab", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"H/W LAB", type:"Lab" },
    // FRIDAY
    { day:"Friday", start:"08:30", end:"09:30", subject:"Artificial Intelligence", faculty:"Pf. Aashish (AS)", room:"G17", type:"Lecture" },
    { day:"Friday", start:"09:30", end:"10:30", subject:"Operating Systems", faculty:"Pf. Kuljit Kaur (KK)", room:"G15", type:"Lecture" },
    { day:"Friday", start:"10:30", end:"11:30", subject:"Computer Networks", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"G18", type:"Lecture" },
    { day:"Friday", start:"11:30", end:"12:30", subject:"Computer Networks", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"G14", type:"Lecture" },
    { day:"Friday", start:"13:30", end:"14:30", subject:"DBMS", faculty:"Pf. Amanpreet Singh Brar (ASB)", room:"S213", type:"Lecture" },
    { day:"Friday", start:"14:30", end:"16:30", subject:"OS Lab", faculty:"Pf. Kuljit Kaur (KK)", room:"SL-I LAB", type:"Lab" },
    { day:"Friday", start:"15:30", end:"17:30", subject:"OS Lab", faculty:"Pf. Kuljit Kaur (KK)", room:"SL-I LAB", type:"Lab" },
  ]},

  // ═══════════════════════════════════════════════
  // D2 CS B — SECTION B2 (Group D2 B2)
  // ═══════════════════════════════════════════════
  "CSE(15)_D2CSB2": { schedule: [
    // MONDAY
    { day:"Monday", start:"09:30", end:"11:30", subject:"OS Lab", faculty:"Pf. Kuljit Kaur (KK)", room:"SL-IV LAB", type:"Lab" },
    { day:"Monday", start:"10:30", end:"12:30", subject:"OS Lab", faculty:"Pf. Kuljit Kaur (KK)", room:"SL-IV LAB", type:"Lab" },
    { day:"Monday", start:"11:30", end:"12:30", subject:"Computer Networks", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"G17", type:"Lecture" },
    { day:"Monday", start:"13:30", end:"14:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G15", type:"Lecture" },
    { day:"Monday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. PreetKamal Singh (PKS)", room:"G14", type:"Lecture" },
    { day:"Monday", start:"15:30", end:"16:30", subject:"Mentoring Class", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G13", type:"Lecture" },
    // TUESDAY
    { day:"Tuesday", start:"08:30", end:"09:30", subject:"EVS", faculty:"Pf. Komalpreet (App. Sci.)", room:"G13", type:"Lecture" },
    { day:"Tuesday", start:"10:30", end:"12:30", subject:"AI Lab", faculty:"Pf. Aashish (AS)", room:"SL-IV LAB", type:"Lab" },
    { day:"Tuesday", start:"11:30", end:"13:30", subject:"AI Lab", faculty:"Pf. Aashish (AS)", room:"SL-IV LAB", type:"Lab" },
    { day:"Tuesday", start:"13:30", end:"14:30", subject:"Artificial Intelligence", faculty:"Pf. Aashish (AS)", room:"S213", type:"Lecture" },
    { day:"Tuesday", start:"14:30", end:"15:30", subject:"DBMS", faculty:"Pf. Amanpreet Singh Brar (ASB)", room:"S213", type:"Lecture" },
    { day:"Tuesday", start:"15:30", end:"16:30", subject:"Computer Networks", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"G16", type:"Lecture" },
    // WEDNESDAY
    { day:"Wednesday", start:"08:30", end:"10:30", subject:"DBMS Lab", faculty:"Pf. Amanpreet Singh Brar (ASB)", room:"SL-I LAB", type:"Lab" },
    { day:"Wednesday", start:"09:30", end:"11:30", subject:"DBMS Lab", faculty:"Pf. Amanpreet Singh Brar (ASB)", room:"SL-I LAB", type:"Lab" },
    { day:"Wednesday", start:"10:30", end:"11:30", subject:"DBMS", faculty:"Pf. Amanpreet Singh Brar (ASB)", room:"G13", type:"Lecture" },
    { day:"Wednesday", start:"11:30", end:"12:30", subject:"Artificial Intelligence", faculty:"Pf. Aashish (AS)", room:"G15", type:"Lecture" },
    { day:"Wednesday", start:"13:30", end:"14:30", subject:"Discrete Mathematics", faculty:"Pf. PreetKamal Singh (PKS)", room:"S213", type:"Lecture" },
    { day:"Wednesday", start:"14:30", end:"15:30", subject:"Operating Systems", faculty:"Pf. Kuljit Kaur (KK)", room:"G12", type:"Lecture" },
    { day:"Wednesday", start:"15:30", end:"16:30", subject:"Discrete Mathematics", faculty:"Pf. PreetKamal Singh (PKS)", room:"G16", type:"Lecture" },
    // THURSDAY
    { day:"Thursday", start:"08:30", end:"10:30", subject:"CN Lab", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"SL-I LAB", type:"Lab" },
    { day:"Thursday", start:"09:30", end:"11:30", subject:"CN Lab", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"SL-I LAB", type:"Lab" },
    { day:"Thursday", start:"10:30", end:"11:30", subject:"Operating Systems", faculty:"Pf. Kuljit Kaur (KK)", room:"S214", type:"Lecture" },
    { day:"Thursday", start:"11:30", end:"12:30", subject:"Discrete Mathematics", faculty:"Pf. PreetKamal Singh (PKS)", room:"G14", type:"Lecture" },
    { day:"Thursday", start:"13:30", end:"14:30", subject:"EVS", faculty:"Pf. Komalpreet (App. Sci.)", room:"S218", type:"Lecture" },
    { day:"Thursday", start:"14:30", end:"16:30", subject:"AI Lab", faculty:"Pf. Jasdeep Kaur (JSK)", room:"SL-II LAB", type:"Lab" },
    { day:"Thursday", start:"15:30", end:"17:30", subject:"AI Lab", faculty:"Pf. Jasdeep Kaur (JSK)", room:"SL-II LAB", type:"Lab" },
    // FRIDAY
    { day:"Friday", start:"08:30", end:"09:30", subject:"Artificial Intelligence", faculty:"Pf. Aashish (AS)", room:"G17", type:"Lecture" },
    { day:"Friday", start:"09:30", end:"10:30", subject:"Operating Systems", faculty:"Pf. Kuljit Kaur (KK)", room:"G15", type:"Lecture" },
    { day:"Friday", start:"10:30", end:"11:30", subject:"Discrete Mathematics", faculty:"Pf. PreetKamal Singh (PKS)", room:"OS LAB", type:"Lecture" },
    { day:"Friday", start:"11:30", end:"12:30", subject:"Computer Networks", faculty:"Pf. Hardeep Singh Kang (HSK)", room:"G14", type:"Lecture" },
    { day:"Friday", start:"13:30", end:"14:30", subject:"DBMS", faculty:"Pf. Amanpreet Singh Brar (ASB)", room:"S213", type:"Lecture" },
    { day:"Friday", start:"14:30", end:"16:30", subject:"DAT Lab", faculty:"Pf. Sita Rani (SR)", room:"SL-II LAB", type:"Lab" },
    { day:"Friday", start:"15:30", end:"17:30", subject:"DAT Lab", faculty:"Pf. Sita Rani (SR)", room:"SL-II LAB", type:"Lab" },
  ]},

  // ═══════════════════════════════════════════════
  // D2 CS C — SECTION C1 (Group D2 C1)
  // ═══════════════════════════════════════════════
  "CSE(15)_D2CSC1": { schedule: [
    // MONDAY
    { day:"Monday", start:"08:30", end:"09:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G12", type:"Lecture" },
    { day:"Monday", start:"09:30", end:"10:30", subject:"DBMS", faculty:"Pf. Khushi Dhunna (KH)", room:"G13", type:"Lecture" },
    { day:"Monday", start:"10:30", end:"11:30", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G16", type:"Lecture" },
    { day:"Monday", start:"12:30", end:"14:30", subject:"AI Lab", faculty:"Pf. Jasdeep Kaur (JSK)", room:"SL-II LAB", type:"Lab" },
    { day:"Monday", start:"13:30", end:"15:30", subject:"AI Lab", faculty:"Pf. Jasdeep Kaur (JSK)", room:"SL-II LAB", type:"Lab" },
    { day:"Monday", start:"14:30", end:"15:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"S214", type:"Lecture" },
    { day:"Monday", start:"15:30", end:"16:30", subject:"EVS", faculty:"Pf. Shreya (App. Sci.)", room:"S218", type:"Lecture" },
    // TUESDAY
    { day:"Tuesday", start:"09:30", end:"10:30", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G15", type:"Lecture" },
    { day:"Tuesday", start:"10:30", end:"11:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"G18", type:"Lecture" },
    { day:"Tuesday", start:"11:30", end:"12:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"G12", type:"Lecture" },
    { day:"Tuesday", start:"13:30", end:"14:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G13", type:"Lecture" },
    { day:"Tuesday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"G12", type:"Lecture" },
    { day:"Tuesday", start:"15:30", end:"16:30", subject:"EVS", faculty:"Pf. Shreya (App. Sci.)", room:"G13", type:"Lecture" },
    // WEDNESDAY
    { day:"Wednesday", start:"09:30", end:"11:30", subject:"CN Lab", faculty:"Pf. Amit Jain (AJ)", room:"H/W LAB", type:"Lab" },
    { day:"Wednesday", start:"10:30", end:"12:30", subject:"CN Lab", faculty:"Pf. Amit Jain (AJ)", room:"H/W LAB", type:"Lab" },
    { day:"Wednesday", start:"11:30", end:"12:30", subject:"DBMS", faculty:"Pf. Khushi Dhunna (KH)", room:"G14", type:"Lecture" },
    { day:"Wednesday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G13", type:"Lecture" },
    { day:"Wednesday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"G18", type:"Lecture" },
    { day:"Wednesday", start:"15:30", end:"16:30", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G18", type:"Lecture" },
    // THURSDAY
    { day:"Thursday", start:"09:30", end:"10:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"G18", type:"Lecture" },
    { day:"Thursday", start:"10:30", end:"11:30", subject:"Mentoring Class", faculty:"Pf. Diana Nagpal (DN)", room:"R LAB", type:"Lecture" },
    { day:"Thursday", start:"11:30", end:"12:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G17", type:"Lecture" },
    { day:"Thursday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G17", type:"Lecture" },
    { day:"Thursday", start:"14:30", end:"16:30", subject:"DBMS Lab", faculty:"Pf. Khushi Dhunna (KH)", room:"SL-IV LAB", type:"Lab" },
    { day:"Thursday", start:"15:30", end:"17:30", subject:"DBMS Lab", faculty:"Pf. Khushi Dhunna (KH)", room:"SL-IV LAB", type:"Lab" },
    // FRIDAY
    { day:"Friday", start:"09:30", end:"11:30", subject:"CN Lab", faculty:"Pf. Daljit Singh (DS)", room:"H/W LAB", type:"Lab" },
    { day:"Friday", start:"10:30", end:"12:30", subject:"CN Lab", faculty:"Pf. Daljit Singh (DS)", room:"H/W LAB", type:"Lab" },
    { day:"Friday", start:"12:30", end:"14:30", subject:"DAT Lab", faculty:"Pf. Kapil Sharma (KPS)", room:"DBMS LAB", type:"Lab" },
    { day:"Friday", start:"13:30", end:"15:30", subject:"DAT Lab", faculty:"Pf. Kapil Sharma (KPS)", room:"DBMS LAB", type:"Lab" },
    { day:"Friday", start:"14:30", end:"15:30", subject:"DBMS", faculty:"Pf. Khushi Dhunna (KH)", room:"S218", type:"Lecture" },
  ]},

  // ═══════════════════════════════════════════════
  // D2 CS C — SECTION C2 (Group D2 C2)
  // ═══════════════════════════════════════════════
  "CSE(15)_D2CSC2": { schedule: [
    // MONDAY
    { day:"Monday", start:"08:30", end:"09:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G12", type:"Lecture" },
    { day:"Monday", start:"09:30", end:"10:30", subject:"DBMS", faculty:"Pf. Khushi Dhunna (KH)", room:"G13", type:"Lecture" },
    { day:"Monday", start:"10:30", end:"11:30", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G16", type:"Lecture" },
    { day:"Monday", start:"12:30", end:"14:30", subject:"CN Lab", faculty:"Pf. Amit Jain (AJ)", room:"SL-III LAB", type:"Lab" },
    { day:"Monday", start:"13:30", end:"15:30", subject:"CN Lab", faculty:"Pf. Amit Jain (AJ)", room:"SL-III LAB", type:"Lab" },
    { day:"Monday", start:"14:30", end:"15:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"S214", type:"Lecture" },
    { day:"Monday", start:"15:30", end:"16:30", subject:"EVS", faculty:"Pf. Shreya (App. Sci.)", room:"S218", type:"Lecture" },
    // TUESDAY
    { day:"Tuesday", start:"09:30", end:"10:30", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G15", type:"Lecture" },
    { day:"Tuesday", start:"10:30", end:"11:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"G13", type:"Lecture" },
    { day:"Tuesday", start:"11:30", end:"12:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"G12", type:"Lecture" },
    { day:"Tuesday", start:"13:30", end:"14:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G13", type:"Lecture" },
    { day:"Tuesday", start:"14:30", end:"15:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"G18", type:"Lecture" },
    { day:"Tuesday", start:"15:30", end:"16:30", subject:"EVS", faculty:"Pf. Shreya (App. Sci.)", room:"G13", type:"Lecture" },
    // WEDNESDAY
    { day:"Wednesday", start:"09:30", end:"11:30", subject:"AI Lab", faculty:"Pf. Jasdeep Kaur (JSK)", room:"R LAB", type:"Lab" },
    { day:"Wednesday", start:"10:30", end:"12:30", subject:"AI Lab", faculty:"Pf. Jasdeep Kaur (JSK)", room:"R LAB", type:"Lab" },
    { day:"Wednesday", start:"11:30", end:"12:30", subject:"DBMS", faculty:"Pf. Khushi Dhunna (KH)", room:"G14", type:"Lecture" },
    { day:"Wednesday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G13", type:"Lecture" },
    { day:"Wednesday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"G18", type:"Lecture" },
    { day:"Wednesday", start:"15:30", end:"16:30", subject:"Artificial Intelligence", faculty:"Pf. Jasdeep Kaur (JSK)", room:"G18", type:"Lecture" },
    // THURSDAY
    { day:"Thursday", start:"09:30", end:"10:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"G18", type:"Lecture" },
    { day:"Thursday", start:"10:30", end:"11:30", subject:"Mentoring Class", faculty:"Pf. Shailja (SH), Pf. Nancy (NY)", room:"G17", type:"Lecture" },
    { day:"Thursday", start:"11:30", end:"12:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G17", type:"Lecture" },
    { day:"Thursday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"G17", type:"Lecture" },
    { day:"Thursday", start:"14:30", end:"16:30", subject:"OS Lab", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"SL-III LAB", type:"Lab" },
    { day:"Thursday", start:"15:30", end:"17:30", subject:"OS Lab", faculty:"Pf. Harkomalpreet Kaur (HK)", room:"SL-III LAB", type:"Lab" },
    // FRIDAY
    { day:"Friday", start:"09:30", end:"11:30", subject:"DAT Lab", faculty:"Pf. Kapil Sharma (KPS)", room:"SL-III LAB", type:"Lab" },
    { day:"Friday", start:"10:30", end:"12:30", subject:"DAT Lab", faculty:"Pf. Kapil Sharma (KPS)", room:"SL-III LAB", type:"Lab" },
    { day:"Friday", start:"12:30", end:"14:30", subject:"DBMS Lab", faculty:"Pf. Khushi Dhunna (KH)", room:"SL-III LAB", type:"Lab" },
    { day:"Friday", start:"13:30", end:"15:30", subject:"DBMS Lab", faculty:"Pf. Khushi Dhunna (KH)", room:"SL-III LAB", type:"Lab" },
    { day:"Friday", start:"14:30", end:"15:30", subject:"DBMS", faculty:"Pf. Khushi Dhunna (KH)", room:"S218", type:"Lecture" },
  ]},

  // ═══════════════════════════════════════════════
  // D2 CS D — SECTION D1 (Group D2 D1)
  // ═══════════════════════════════════════════════
  "CSE(15)_D2CSD1": { schedule: [
    // MONDAY
    { day:"Monday", start:"08:30", end:"10:30", subject:"DAT Lab", faculty:"Pf. Kapil Sharma (KPS)", room:"PL LAB", type:"Lab" },
    { day:"Monday", start:"09:30", end:"11:30", subject:"DAT Lab", faculty:"Pf. Kapil Sharma (KPS)", room:"PL LAB", type:"Lab" },
    { day:"Monday", start:"10:30", end:"11:30", subject:"DBMS", faculty:"Dr. Kiranjyoti (KJ)", room:"S213", type:"Lecture" },
    { day:"Monday", start:"11:30", end:"12:30", subject:"Artificial Intelligence", faculty:"Pf. Diana Nagpal (DN)", room:"S218", type:"Lecture" },
    { day:"Monday", start:"13:30", end:"14:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"G18", type:"Lecture" },
    { day:"Monday", start:"14:30", end:"16:30", subject:"OS Lab", faculty:"Pf. Lakhvir Kaur (LKG)", room:"SL-III LAB", type:"Lab" },
    { day:"Monday", start:"15:30", end:"17:30", subject:"OS Lab", faculty:"Pf. Lakhvir Kaur (LKG)", room:"SL-III LAB", type:"Lab" },
    // TUESDAY
    { day:"Tuesday", start:"09:30", end:"10:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"S214", type:"Lecture" },
    { day:"Tuesday", start:"10:30", end:"12:30", subject:"AI Lab", faculty:"Pf. Diana Nagpal (DN)", room:"SL-IV LAB", type:"Lab" },
    { day:"Tuesday", start:"11:30", end:"13:30", subject:"AI Lab", faculty:"Pf. Diana Nagpal (DN)", room:"SL-IV LAB", type:"Lab" },
    { day:"Tuesday", start:"13:30", end:"14:30", subject:"Artificial Intelligence", faculty:"Pf. Diana Nagpal (DN)", room:"G16", type:"Lecture" },
    { day:"Tuesday", start:"14:30", end:"15:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"H/W LAB", type:"Lecture" },
    // WEDNESDAY
    { day:"Wednesday", start:"10:30", end:"12:30", subject:"AI Lab", faculty:"Pf. Diana Nagpal (DN)", room:"SL-IV LAB", type:"Lab" },
    { day:"Wednesday", start:"11:30", end:"13:30", subject:"DBMS", faculty:"Dr. Kiranjyoti (KJ)", room:"G17", type:"Lecture" },
    { day:"Wednesday", start:"13:30", end:"14:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"G17", type:"Lecture" },
    { day:"Wednesday", start:"14:30", end:"15:30", subject:"Operating Systems", faculty:"Pf. Lakhvir Kaur (LKG)", room:"G14", type:"Lecture" },
    { day:"Wednesday", start:"15:30", end:"16:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"S214", type:"Lecture" },
    // THURSDAY
    { day:"Thursday", start:"09:30", end:"10:30", subject:"Artificial Intelligence", faculty:"Pf. Diana Nagpal (DN)", room:"S214", type:"Lecture" },
    { day:"Thursday", start:"10:30", end:"11:30", subject:"DBMS", faculty:"Dr. Kiranjyoti (KJ)", room:"S213", type:"Lecture" },
    { day:"Thursday", start:"11:30", end:"12:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"SL-III LAB", type:"Lecture" },
    { day:"Thursday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Lakhvir Kaur (LKG)", room:"G15", type:"Lecture" },
    { day:"Thursday", start:"14:30", end:"15:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G17", type:"Lecture" },
    // FRIDAY
    { day:"Friday", start:"08:30", end:"10:30", subject:"DBMS Lab", faculty:"Dr. Kiranjyoti (KJ)", room:"DBMS LAB", type:"Lab" },
    { day:"Friday", start:"09:30", end:"11:30", subject:"DBMS Lab", faculty:"Dr. Kiranjyoti (KJ)", room:"DBMS LAB", type:"Lab" },
    { day:"Friday", start:"10:30", end:"11:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"G17", type:"Lecture" },
    { day:"Friday", start:"11:30", end:"12:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G15", type:"Lecture" },
    { day:"Friday", start:"13:30", end:"14:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"G17", type:"Lecture" },
    { day:"Friday", start:"14:30", end:"15:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"G13", type:"Lecture" },
    { day:"Friday", start:"15:30", end:"16:30", subject:"Operating Systems", faculty:"Pf. Lakhvir Kaur (LKG)", room:"G13", type:"Lecture" },
  ]},

  // ═══════════════════════════════════════════════
  // D2 CS D — SECTION D2 (Group D2 D2)
  // ═══════════════════════════════════════════════
  "CSE(15)_D2CSD2": { schedule: [
    // MONDAY
    { day:"Monday", start:"08:30", end:"10:30", subject:"DAT Lab", faculty:"Pf. Kapil Sharma (KPS)", room:"PL LAB", type:"Lab" },
    { day:"Monday", start:"09:30", end:"11:30", subject:"DAT Lab", faculty:"Pf. Kapil Sharma (KPS)", room:"PL LAB", type:"Lab" },
    { day:"Monday", start:"10:30", end:"11:30", subject:"DBMS", faculty:"Dr. Kiranjyoti (KJ)", room:"S213", type:"Lecture" },
    { day:"Monday", start:"11:30", end:"12:30", subject:"Artificial Intelligence", faculty:"Pf. Diana Nagpal (DN)", room:"S218", type:"Lecture" },
    { day:"Monday", start:"13:30", end:"14:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"G18", type:"Lecture" },
    { day:"Monday", start:"14:30", end:"16:30", subject:"CN Lab", faculty:"Pf. Palak Sood (PLS)", room:"SL-II LAB", type:"Lab" },
    { day:"Monday", start:"15:30", end:"17:30", subject:"CN Lab", faculty:"Pf. Palak Sood (PLS)", room:"SL-II LAB", type:"Lab" },
    // TUESDAY
    { day:"Tuesday", start:"09:30", end:"10:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"S214", type:"Lecture" },
    { day:"Tuesday", start:"10:30", end:"12:30", subject:"DBMS Lab", faculty:"Dr. Kiranjyoti (KJ)", room:"PL LAB", type:"Lab" },
    { day:"Tuesday", start:"11:30", end:"13:30", subject:"DBMS Lab", faculty:"Dr. Kiranjyoti (KJ)", room:"PL LAB", type:"Lab" },
    { day:"Tuesday", start:"13:30", end:"14:30", subject:"Artificial Intelligence", faculty:"Pf. Diana Nagpal (DN)", room:"G16", type:"Lecture" },
    { day:"Tuesday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"SL-II LAB", type:"Lecture" },
    // WEDNESDAY
    { day:"Wednesday", start:"09:30", end:"11:30", subject:"CN Lab", faculty:"Pf. Palak Sood (PLS)", room:"PL LAB", type:"Lab" },
    { day:"Wednesday", start:"10:30", end:"12:30", subject:"CN Lab", faculty:"Pf. Palak Sood (PLS)", room:"PL LAB", type:"Lab" },
    { day:"Wednesday", start:"11:30", end:"12:30", subject:"DBMS", faculty:"Dr. Kiranjyoti (KJ)", room:"G17", type:"Lecture" },
    { day:"Wednesday", start:"13:30", end:"14:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"G17", type:"Lecture" },
    { day:"Wednesday", start:"14:30", end:"15:30", subject:"Operating Systems", faculty:"Pf. Lakhvir Kaur (LKG)", room:"G14", type:"Lecture" },
    // THURSDAY
    { day:"Thursday", start:"09:30", end:"10:30", subject:"Artificial Intelligence", faculty:"Pf. Diana Nagpal (DN)", room:"S214", type:"Lecture" },
    { day:"Thursday", start:"10:30", end:"11:30", subject:"Mentoring Class", faculty:"Pf. Meetali (MT)", room:"G17", type:"Lecture" },
    { day:"Thursday", start:"11:30", end:"12:30", subject:"Computer Networks", faculty:"Pf. Palak Sood (PLS)", room:"H/W LAB", type:"Lecture" },
    { day:"Thursday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Lakhvir Kaur (LKG)", room:"G15", type:"Lecture" },
    { day:"Thursday", start:"14:30", end:"15:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G17", type:"Lecture" },
    // FRIDAY
    { day:"Friday", start:"08:30", end:"10:30", subject:"OS Lab", faculty:"Pf. Lakhvir Kaur (LKG)", room:"SL-I LAB", type:"Lab" },
    { day:"Friday", start:"09:30", end:"11:30", subject:"OS Lab", faculty:"Pf. Lakhvir Kaur (LKG)", room:"SL-I LAB", type:"Lab" },
    { day:"Friday", start:"10:30", end:"11:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"G17", type:"Lecture" },
    { day:"Friday", start:"11:30", end:"12:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G15", type:"Lecture" },
    { day:"Friday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. Manpreet Kaur Mand (MKM)", room:"S214", type:"Lecture" },
    { day:"Friday", start:"15:30", end:"16:30", subject:"Operating Systems", faculty:"Pf. Lakhvir Kaur (LKG)", room:"G13", type:"Lecture" },
  ]},

  // ═══════════════════════════════════════════════
  // D2 CS E — SECTION E1 (Group D2 E1)
  // ═══════════════════════════════════════════════
  "CSE(15)_D2CSE1": { schedule: [
    // MONDAY
    { day:"Monday", start:"08:30", end:"09:30", subject:"EVS", faculty:"Pf. Sumanpreet (App. Sci.)", room:"G16", type:"Lecture" },
    { day:"Monday", start:"09:30", end:"10:30", subject:"DBMS", faculty:"Pf. Jasmine Kaur (JK)", room:"G16", type:"Lecture" },
    { day:"Monday", start:"10:30", end:"11:30", subject:"Computer Networks", faculty:"Pf. Satinderpal Singh (SPS)", room:"S214", type:"Lecture" },
    { day:"Monday", start:"11:30", end:"12:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G12", type:"Lecture" },
    { day:"Monday", start:"13:30", end:"15:30", subject:"AI Lab", faculty:"Pf. Kawaljeet Kaur (KWK)", room:"SL-IV LAB", type:"Lab" },
    { day:"Monday", start:"14:30", end:"16:30", subject:"AI Lab", faculty:"Pf. Kawaljeet Kaur (KWK)", room:"SL-IV LAB", type:"Lab" },
    { day:"Monday", start:"15:30", end:"16:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"S214", type:"Lecture" },
    // TUESDAY
    { day:"Tuesday", start:"08:30", end:"09:30", subject:"Artificial Intelligence", faculty:"Pf. Kawaljeet Kaur (KWK)", room:"G17", type:"Lecture" },
    { day:"Tuesday", start:"09:30", end:"10:30", subject:"Computer Networks", faculty:"Pf. Satinderpal Singh (SPS)", room:"G14", type:"Lecture" },
    { day:"Tuesday", start:"10:30", end:"11:30", subject:"Operating Systems", faculty:"Pf. Harshim (HSM)", room:"G16", type:"Lecture" },
    { day:"Tuesday", start:"11:30", end:"12:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G14", type:"Lecture" },
    // WEDNESDAY
    { day:"Wednesday", start:"08:30", end:"09:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"S218", type:"Lecture" },
    { day:"Wednesday", start:"09:30", end:"10:30", subject:"DBMS", faculty:"Pf. Jasmine Kaur (JK)", room:"S214", type:"Lecture" },
    { day:"Wednesday", start:"10:30", end:"11:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G15", type:"Lecture" },
    { day:"Wednesday", start:"11:30", end:"12:30", subject:"Artificial Intelligence", faculty:"Pf. Kawaljeet Kaur (KWK)", room:"G16", type:"Lecture" },
    { day:"Wednesday", start:"13:30", end:"14:30", subject:"Computer Networks", faculty:"Pf. Satinderpal Singh (SPS)", room:"G14", type:"Lecture" },
    { day:"Wednesday", start:"14:30", end:"16:30", subject:"OS Lab", faculty:"Pf. Harshim (HSM)", room:"SL-III LAB", type:"Lab" },
    { day:"Wednesday", start:"15:30", end:"17:30", subject:"OS Lab", faculty:"Pf. Harshim (HSM)", room:"SL-III LAB", type:"Lab" },
    // THURSDAY
    { day:"Thursday", start:"08:30", end:"09:30", subject:"Computer Networks", faculty:"Pf. Satinderpal Singh (SPS)", room:"G18", type:"Lecture" },
    { day:"Thursday", start:"09:30", end:"10:30", subject:"Artificial Intelligence", faculty:"Pf. Kawaljeet Kaur (KWK)", room:"G12", type:"Lecture" },
    { day:"Thursday", start:"10:30", end:"11:30", subject:"DBMS", faculty:"Pf. Jasmine Kaur (JK)", room:"G13", type:"Lecture" },
    { day:"Thursday", start:"11:30", end:"12:30", subject:"Operating Systems", faculty:"Pf. Harshim (HSM)", room:"G15", type:"Lecture" },
    { day:"Thursday", start:"13:30", end:"14:30", subject:"Mentoring Class", faculty:"Pf. Daljit Singh (DS)", room:"G16", type:"Lecture" },
    { day:"Thursday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G13", type:"Lecture" },
    { day:"Thursday", start:"15:30", end:"16:30", subject:"EVS", faculty:"Pf. Sumanpreet (App. Sci.)", room:"G14", type:"Lecture" },
    // FRIDAY
    { day:"Friday", start:"08:30", end:"10:30", subject:"CN Lab", faculty:"Pf. Satinderpal Singh (SPS)", room:"OS LAB", type:"Lab" },
    { day:"Friday", start:"09:30", end:"11:30", subject:"CN Lab", faculty:"Pf. Satinderpal Singh (SPS)", room:"OS LAB", type:"Lab" },
    { day:"Friday", start:"10:30", end:"12:30", subject:"DBMS Lab", faculty:"Pf. Jasmine Kaur (JK)", room:"PL LAB", type:"Lab" },
    { day:"Friday", start:"11:30", end:"13:30", subject:"DBMS Lab", faculty:"Pf. Jasmine Kaur (JK)", room:"PL LAB", type:"Lab" },
    { day:"Friday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Harshim (HSM)", room:"G15", type:"Lecture" },
    { day:"Friday", start:"14:30", end:"16:30", subject:"DAT Lab", faculty:"Pf. Shailja (SH)", room:"SL-IV LAB", type:"Lab" },
    { day:"Friday", start:"15:30", end:"17:30", subject:"DAT Lab", faculty:"Pf. Shailja (SH)", room:"SL-IV LAB", type:"Lab" },
  ]},

  // ═══════════════════════════════════════════════
  // D2 CS E — SECTION E2 (Group D2 E2)
  // ═══════════════════════════════════════════════
  "CSE(15)_D2CSE2": { schedule: [
    // MONDAY
    { day:"Monday", start:"08:30", end:"09:30", subject:"EVS", faculty:"Pf. Sumanpreet (App. Sci.)", room:"G16", type:"Lecture" },
    { day:"Monday", start:"09:30", end:"10:30", subject:"DBMS", faculty:"Pf. Jasmine Kaur (JK)", room:"G16", type:"Lecture" },
    { day:"Monday", start:"10:30", end:"11:30", subject:"Computer Networks", faculty:"Pf. Satinderpal Singh (SPS)", room:"S214", type:"Lecture" },
    { day:"Monday", start:"11:30", end:"12:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G12", type:"Lecture" },
    { day:"Monday", start:"13:30", end:"15:30", subject:"CN Lab", faculty:"Pf. Satinderpal Singh (SPS)", room:"H/W LAB", type:"Lab" },
    { day:"Monday", start:"14:30", end:"16:30", subject:"CN Lab", faculty:"Pf. Satinderpal Singh (SPS)", room:"H/W LAB", type:"Lab" },
    { day:"Monday", start:"15:30", end:"16:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"S214", type:"Lecture" },
    // TUESDAY
    { day:"Tuesday", start:"08:30", end:"09:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G18", type:"Lecture" },
    { day:"Tuesday", start:"09:30", end:"10:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G18", type:"Lecture" },
    { day:"Tuesday", start:"10:30", end:"11:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G14", type:"Lecture" },
    { day:"Tuesday", start:"11:30", end:"12:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G14", type:"Lecture" },
    // WEDNESDAY
    { day:"Wednesday", start:"08:30", end:"09:30", subject:"Computer Networks", faculty:"Pf. Satinderpal Singh (SPS)", room:"OS LAB", type:"Lecture" },
    { day:"Wednesday", start:"09:30", end:"10:30", subject:"DBMS", faculty:"Pf. Jasmine Kaur (JK)", room:"S214", type:"Lecture" },
    { day:"Wednesday", start:"10:30", end:"11:30", subject:"BEE", faculty:"Pf. Satwinderjit Kaur (App. Sci.)", room:"G15", type:"Lecture" },
    { day:"Wednesday", start:"11:30", end:"12:30", subject:"Artificial Intelligence", faculty:"Pf. Kawaljeet Kaur (KWK)", room:"G16", type:"Lecture" },
    { day:"Wednesday", start:"13:30", end:"14:30", subject:"Computer Networks", faculty:"Pf. Satinderpal Singh (SPS)", room:"G14", type:"Lecture" },
    { day:"Wednesday", start:"14:30", end:"16:30", subject:"DAT Lab", faculty:"Pf. Shailja (SH)", room:"SL-II LAB", type:"Lab" },
    { day:"Wednesday", start:"15:30", end:"17:30", subject:"DAT Lab", faculty:"Pf. Shailja (SH)", room:"SL-II LAB", type:"Lab" },
    // THURSDAY
    { day:"Thursday", start:"08:30", end:"09:30", subject:"Computer Networks", faculty:"Pf. Satinderpal Singh (SPS)", room:"G18", type:"Lecture" },
    { day:"Thursday", start:"09:30", end:"10:30", subject:"Artificial Intelligence", faculty:"Pf. Kawaljeet Kaur (KWK)", room:"G12", type:"Lecture" },
    { day:"Thursday", start:"10:30", end:"11:30", subject:"DBMS", faculty:"Pf. Jasmine Kaur (JK)", room:"G13", type:"Lecture" },
    { day:"Thursday", start:"11:30", end:"12:30", subject:"Operating Systems", faculty:"Pf. Harshim (HSM)", room:"G15", type:"Lecture" },
    { day:"Thursday", start:"13:30", end:"14:30", subject:"Mentoring Class", faculty:"Pf. Satinderpal Singh (SPS)", room:"G16", type:"Lecture" },
    { day:"Thursday", start:"14:30", end:"15:30", subject:"Discrete Mathematics", faculty:"Pf. Shailja (SH)", room:"G13", type:"Lecture" },
    { day:"Thursday", start:"15:30", end:"16:30", subject:"EVS", faculty:"Pf. Sumanpreet (App. Sci.)", room:"G14", type:"Lecture" },
    // FRIDAY
    { day:"Friday", start:"08:30", end:"10:30", subject:"AI Lab", faculty:"Pf. Kawaljeet Kaur (KWK)", room:"PL LAB", type:"Lab" },
    { day:"Friday", start:"09:30", end:"11:30", subject:"AI Lab", faculty:"Pf. Kawaljeet Kaur (KWK)", room:"PL LAB", type:"Lab" },
    { day:"Friday", start:"10:30", end:"12:30", subject:"OS Lab", faculty:"Pf. Harshim (HSM)", room:"DBMS LAB", type:"Lab" },
    { day:"Friday", start:"11:30", end:"13:30", subject:"OS Lab", faculty:"Pf. Harshim (HSM)", room:"DBMS LAB", type:"Lab" },
    { day:"Friday", start:"13:30", end:"14:30", subject:"Operating Systems", faculty:"Pf. Harshim (HSM)", room:"G15", type:"Lecture" },
    { day:"Friday", start:"14:30", end:"16:30", subject:"DBMS Lab", faculty:"Pf. Jasmine Kaur (JK)", room:"DBMS LAB", type:"Lab" },
    { day:"Friday", start:"15:30", end:"17:30", subject:"DBMS Lab", faculty:"Pf. Jasmine Kaur (JK)", room:"DBMS LAB", type:"Lab" },
  ]},

};

// ─────────────────────────────────────────────────────────────────────────────
// WRITE TO FIRESTORE
// ─────────────────────────────────────────────────────────────────────────────
async function seedAll() {
  const entries = Object.entries(timetables);
  console.log(`\n🚀 Seeding ${entries.length} timetable sections...\n`);

  for (const [docId, data] of entries) {
    try {
      await db.collection('timetables').doc(docId).set({
        ...data,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        source: 'GNDEC Official FET Timetable Jan-Jun 2026',
      });
      console.log(`  ✅ ${docId} — ${data.schedule.length} slots`);
    } catch (err) {
      console.error(`  ❌ ${docId} failed:`, err.message);
    }
  }

  console.log('\n✅ All timetables seeded successfully!');
  console.log('\nSections added:');
  entries.forEach(([id, d]) => {
    console.log(`  ${id}: ${d.schedule.length} entries`);
  });
  process.exit(0);
}

seedAll();
