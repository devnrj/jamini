import { type Nakshatra, nakshatraList } from './Nakshatra';

type SaptashalkhaGraph = Record<Nakshatra, [Nakshatra, Nakshatra, Nakshatra]>;

const saptashalkha: SaptashalkhaGraph = {
  Ashwini: ["Rohini", "Hasta", "Jyeshtha"],
  Bharani: ["Anuradha", "Magha", "Krittika"],
  Krittika: ["Bharani", "Shravana", "Vishakha"],
  Rohini: ["Ashwini", "Abhijit", "Swati"],
  Mrigashira: ["Revati", "Uttara Ashadha", "Chitra"],
  Ardra: ["Uttara Bhadrapada", "Purva Ashadha", "Hasta"],
  Punarvasu: ["Purva Bhadrapada", "Mula", "Uttara Phalguni"],
  Pushya: ["Shatabhisha", "Jyeshtha", "Purva Phalguni"],
  Ashlesha: ["Dhanishta", "Anuradha", "Magha"],
  Magha: ["Ashlesha", "Bharani", "Shravana"],
  "Purva Phalguni": ["Pushya", "Ashwini", "Abhijit"],
  "Uttara Phalguni": ["Punarvasu", "Revati", "Uttara Ashadha"],
  Hasta: ["Ardra", "Uttara Bhadrapada", "Purva Ashadha"],
  Chitra: ["Mrigashira", "Purva Bhadrapada", "Mula"],
  Swati: ["Rohini", "Shatabhisha", "Jyeshtha"],
  Vishakha: ["Krittika", "Dhanishta", "Anuradha"],
  Anuradha: ["Bharani", "Ashlesha", "Vishakha"],
  Jyeshtha: ["Swati", "Pushya", "Ashwini"],
  Mula: ["Chitra", "Punarvasu", "Revati"],
  "Purva Ashadha": ["Hasta", "Ardra", "Uttara Bhadrapada"],
  "Uttara Ashadha": ["Uttara Phalguni", "Mrigashira", "Purva Bhadrapada"],
  Abhijit: ["Purva Phalguni", "Rohini", "Shatabhisha"],
  Shravana: ["Magha", "Krittika", "Dhanishta"],
  Dhanishta: ["Shravana", "Vishakha", "Ashlesha"],
  Shatabhisha: ["Abhijit", "Swati", "Pushya"],
  "Purva Bhadrapada": ["Uttara Ashadha", "Chitra", "Punarvasu"],
  "Uttara Bhadrapada": ["Purva Ashadha", "Hasta", "Ardra"],
  Revati: ["Mula", "Mrigashira", "Uttara Phalguni"],
};

function getNthNakshatra(janmaNakshatra: Nakshatra, nth: number): Nakshatra {
  const startIndex = nakshatraList.indexOf(janmaNakshatra);

  if (startIndex === -1) {
    throw new Error(`Invalid nakshatra: ${janmaNakshatra}`);
  }

  // nth = 1 means Janma itself
  const index = (startIndex + (nth - 1)) % nakshatraList.length;
  return nakshatraList[index];
}

export interface SaptashalkhaResults {
  janamSambandhitNakshatra: {
    Vipatta: Nakshatra;
    Pratyari: Nakshatra;
    Vadh: Nakshatra;
    Anjunam: Nakshatra;
    Trijanam: Nakshatra;
    Vainashik: Nakshatra;
  };
  suryaSeVedhitNakshatras: [Nakshatra, Nakshatra, Nakshatra];
  commonNakshatras: Nakshatra[];
  isCompatible: boolean;
}

export function calculateSaptashalakha(
  janamNakshatra: Nakshatra,
  gocharSuryaNakshatra: Nakshatra
): SaptashalkhaResults {
  // Calculate janam sambandhit nakshatras
  const janamSambandhitNakshatra = {
    Vipatta: getNthNakshatra(janamNakshatra, 3),
    Pratyari: getNthNakshatra(janamNakshatra, 5),
    Vadh: getNthNakshatra(janamNakshatra, 7),
    Anjunam: getNthNakshatra(janamNakshatra, 10),
    Trijanam: getNthNakshatra(janamNakshatra, 19),
    Vainashik: getNthNakshatra(janamNakshatra, 22),
  };

  // Get nakshatras connected to gochar surya nakshatra
  const suryaSeVedhitNakshatras = saptashalkha[gocharSuryaNakshatra];

  // Find common nakshatras
  const commonNakshatras: Nakshatra[] = [];
  Object.values(janamSambandhitNakshatra).forEach((nakshatra) => {
    if (suryaSeVedhitNakshatras.includes(nakshatra)) {
      commonNakshatras.push(nakshatra);
    }
  });

  const isCompatible = commonNakshatras.length === 0;

  return {
    janamSambandhitNakshatra,
    suryaSeVedhitNakshatras,
    commonNakshatras,
    isCompatible,
  };
}
