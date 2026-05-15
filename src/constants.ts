export const DEFAULT_VACCINATIONS = [
  // 1. Newborn (At Birth)
  { id: 'bcg', name: 'BCG', disease: 'Tuberculosis', months: 0 },
  { id: 'hepb_birth', name: 'Hepatitis B (Birth dose)', disease: 'Hepatitis B', months: 0 },
  { id: 'opv0', name: 'OPV (0-dose)', disease: 'Polio', months: 0 },

  // 2. The First 6 Months (Primary Series)
  // 6 Weeks
  { id: 'penta1', name: 'Pentavalent 1', disease: 'DPT, HepB, Hib', months: 1.5 },
  { id: 'ipv1', name: 'IPV 1', disease: 'Polio', months: 1.5 },
  { id: 'rota1', name: 'Rotavirus 1', disease: 'Diarrhea', months: 1.5 },
  { id: 'pcv1', name: 'PCV 1', disease: 'Pneumonia', months: 1.5 },
  { id: 'opv1', name: 'OPV 1', disease: 'Polio', months: 1.5 },

  // 10 Weeks
  { id: 'penta2', name: 'Pentavalent 2', disease: 'DPT, HepB, Hib', months: 2.5 },
  { id: 'rota2', name: 'Rotavirus 2', disease: 'Diarrhea', months: 2.5 },
  { id: 'pcv2', name: 'PCV 2', disease: 'Pneumonia', months: 2.5 },
  { id: 'opv2', name: 'OPV 2', disease: 'Polio', months: 2.5 },

  // 14 Weeks
  { id: 'penta3', name: 'Pentavalent 3', disease: 'DPT, HepB, Hib', months: 3.5 },
  { id: 'ipv2', name: 'IPV 2', disease: 'Polio', months: 3.5 },
  { id: 'rota3', name: 'Rotavirus 3', disease: 'Diarrhea', months: 3.5 },
  { id: 'pcv3', name: 'PCV 3', disease: 'Pneumonia', months: 3.5 },
  { id: 'opv3', name: 'OPV 3', disease: 'Polio', months: 3.5 },

  // 3. 6 Months to 1 Year
  { id: 'hepb3', name: 'Hepatitis B (3rd dose)', disease: 'Hepatitis B', months: 6 },
  { id: 'flu1', name: 'Flu Shot (Annual)', disease: 'Influenza', months: 6 },
  { id: 'mmr1', name: 'MMR (1st dose)', disease: 'Measles, Mumps, Rubella', months: 9 },
  { id: 'typhoid', name: 'Typhoid Conjugate', disease: 'Typhoid', months: 10 },

  // 4. 1 Year to 2 Years (The "Booster" Phase)
  { id: 'hepa1', name: 'Hepatitis A (1st dose)', disease: 'Hepatitis A', months: 12 },
  { id: 'mmr2', name: 'MMR (2nd dose)', disease: 'Measles, Mumps, Rubella', months: 15 },
  { id: 'vaci1', name: 'Varicella (1st dose)', disease: 'Chickenpox', months: 15 },
  { id: 'pcv_b', name: 'PCV Booster', disease: 'Pneumonia', months: 15 },
  { id: 'dtp_b1', name: 'DTP Booster 1', disease: 'DPT', months: 17 },
  { id: 'hib_b', name: 'Hib Booster', disease: 'Hib', months: 17 },
  { id: 'ipv_b', name: 'IPV Booster', disease: 'Polio', months: 17 },
  { id: 'hepa2', name: 'Hepatitis A (2nd dose)', disease: 'Hepatitis A', months: 18.5 },
  { id: 'vaci2', name: 'Varicella (2nd dose)', disease: 'Chickenpox', months: 18.5 },

  // 5. Childhood & Adolescence
  { id: 'dtp_b2', name: 'DTP Booster 2', disease: 'DPT', months: 60 },
  { id: 'opv_b', name: 'OPV Booster', disease: 'Polio', months: 60 },
  { id: 'mmr3', name: 'MMR (3rd dose)', disease: 'Measles, Mumps, Rubella', months: 60 },
  { id: 'tdap', name: 'Tdap Booster', disease: 'Tetanus, Diphtheria, Pertussis', months: 132 },
  { id: 'hpv1', name: 'HPV (1st dose)', disease: 'Cervical Cancer', months: 132 },
  { id: 'td', name: 'Td (Final Booster)', disease: 'Tetanus, Diphtheria', months: 192 },
];

export const DEFAULT_MILESTONES = [
  { id: 'smile', name: 'Starts to smile at people', category: 'Social/Emotional', months: 2 },
  { id: 'head', name: 'Holds head up', category: 'Physical', months: 2 },
  { id: 'coo', name: 'Coos, makes gurgling sounds', category: 'Language', months: 2 },
  { id: 'babble', name: 'Babbles with expression', category: 'Language', months: 4 },
  { id: 'reach', name: 'Reaches for toy with one hand', category: 'Motor', months: 4 },
  { id: 'roll', name: 'Rolls from tummy to back', category: 'Physical', months: 4 },
  { id: 'sit', name: 'Sits without support', category: 'Physical', months: 6 },
  { id: 'crawl', name: 'Starts to crawl', category: 'Physical', months: 9 },
  { id: 'stand', name: 'Stands holding on', category: 'Physical', months: 9 },
  { id: 'wave', name: 'Waves bye-bye', category: 'Social', months: 9 },
  { id: 'walk', name: 'Walks well', category: 'Physical', months: 12 },
  { id: 'say1', name: 'Says "mama" or "dada"', category: 'Language', months: 12 },
];
