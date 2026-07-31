export const START_YEAR = 2027;
export const END_YEAR = 2037;
export const ANNUAL_BUDGET = 300;

export const indicators = {
  public_finances: {
    label: "Financat publike",
    baseline: 55
  },
  public_services: {
    label: "Shërbimet publike",
    baseline: 42
  },
  institutional_trust: {
    label: "Besimi tek institucionet",
    baseline: 32
  },
  long_term_resilience: {
    label: "Qëndrueshmëria afatgjatë",
    baseline: 38
  }
};

export const conditions = {
  corruption_control: {
    label: "Kontrolli i korrupsionit",
    value: 35,
    weight: 0.35,
    lossLabel: "Korrupsioni"
  },
  administrative_capacity: {
    label: "Kapaciteti administrativ",
    value: 45,
    weight: 0.40,
    lossLabel: "Administratë e dobët"
  },
  political_stability: {
    label: "Stabiliteti politik",
    value: 55,
    weight: 0.25,
    lossLabel: "Paqëndrueshmëri politike"
  }
};

export const ministries = [
  { id: "finance", name: "Financat", capacity: 72 },
  { id: "justice", name: "Drejtësia", capacity: 58 },
  { id: "interior", name: "Punët e Brendshme", capacity: 60 },
  { id: "education", name: "Arsimi", capacity: 62 },
  { id: "health", name: "Shëndetësia", capacity: 57 },
  { id: "environment", name: "Mjedisi", capacity: 45 },
  { id: "economy", name: "Ekonomia", capacity: 66 },
  { id: "infrastructure", name: "Infrastruktura", capacity: 63 },
  { id: "digital", name: "Digjitalizimi", capacity: 68 },
  { id: "social", name: "Mbrojtja Sociale", capacity: 55 },
  { id: "local", name: "Qeverisja Vendore", capacity: 48 },
  { id: "culture", name: "Kultura", capacity: 52 },
  { id: "foreign", name: "Punët e Jashtme", capacity: 64 },
  { id: "agriculture", name: "Bujqësia", capacity: 54 },
  { id: "housing", name: "Strehimi", capacity: 50 }
];

export const formations = {
  "4-3-3": {
    id: "4-3-3",
    name: "Qeveri e Balancuar 4-3-3",
    description: "Katër institucione mbrojtëse, tre koordinuese dhe tre prioritete zhvillimore.",
    slots: [
      { id: "gk", label: "Stabiliteti fiskal", role: "goalkeeper", x: 50, y: 88 },
      { id: "def1", label: "Mbrojtje 1", role: "defence", x: 15, y: 68 },
      { id: "def2", label: "Mbrojtje 2", role: "defence", x: 38, y: 66 },
      { id: "def3", label: "Mbrojtje 3", role: "defence", x: 62, y: 66 },
      { id: "def4", label: "Mbrojtje 4", role: "defence", x: 85, y: 68 },
      { id: "mid1", label: "Koordinim 1", role: "midfield", x: 25, y: 43 },
      { id: "mid2", label: "Koordinim 2", role: "midfield", x: 50, y: 38 },
      { id: "mid3", label: "Koordinim 3", role: "midfield", x: 75, y: 43 },
      { id: "att1", label: "Zhvillim 1", role: "attack", x: 20, y: 17 },
      { id: "att2", label: "Zhvillim 2", role: "attack", x: 50, y: 12 },
      { id: "att3", label: "Zhvillim 3", role: "attack", x: 80, y: 17 }
    ],
    defaultFormation: {
      gk: "finance",
      def1: "justice",
      def2: "interior",
      def3: "environment",
      def4: "social",
      mid1: "education",
      mid2: "digital",
      mid3: "infrastructure",
      att1: "economy",
      att2: "health",
      att3: "local"
    }
  },

  "4-4-2": {
    id: "4-4-2",
    name: "Qeveri Sociale 4-4-2",
    description: "Një mesfushë më e gjerë, e fokusuar te shërbimet publike, koordinimi dhe politikat sociale.",
    slots: [
      { id: "gk", label: "Stabiliteti fiskal", role: "goalkeeper", x: 50, y: 88 },
      { id: "def1", label: "Mbrojtje 1", role: "defence", x: 15, y: 68 },
      { id: "def2", label: "Mbrojtje 2", role: "defence", x: 38, y: 66 },
      { id: "def3", label: "Mbrojtje 3", role: "defence", x: 62, y: 66 },
      { id: "def4", label: "Mbrojtje 4", role: "defence", x: 85, y: 68 },
      { id: "mid1", label: "Koordinim 1", role: "midfield", x: 13, y: 40 },
      { id: "mid2", label: "Koordinim 2", role: "midfield", x: 38, y: 38 },
      { id: "mid3", label: "Koordinim 3", role: "midfield", x: 62, y: 38 },
      { id: "mid4", label: "Koordinim 4", role: "midfield", x: 87, y: 40 },
      { id: "att1", label: "Zhvillim 1", role: "attack", x: 35, y: 15 },
      { id: "att2", label: "Zhvillim 2", role: "attack", x: 65, y: 15 }
    ],
    defaultFormation: {
      gk: "finance",
      def1: "justice",
      def2: "interior",
      def3: "environment",
      def4: "local",
      mid1: "education",
      mid2: "health",
      mid3: "social",
      mid4: "digital",
      att1: "economy",
      att2: "housing"
    }
  },

  "3-4-3": {
    id: "3-4-3",
    name: "Qeveri Zhvillimore 3-4-3",
    description: "Më shumë institucione vendosen në role zhvillimore për të përshpejtuar investimet, rritjen dhe transformimin.",
    slots: [
      { id: "gk", label: "Stabiliteti fiskal", role: "goalkeeper", x: 50, y: 88 },
      { id: "def1", label: "Mbrojtje 1", role: "defence", x: 22, y: 66 },
      { id: "def2", label: "Mbrojtje 2", role: "defence", x: 50, y: 64 },
      { id: "def3", label: "Mbrojtje 3", role: "defence", x: 78, y: 66 },
      { id: "mid1", label: "Koordinim 1", role: "midfield", x: 12, y: 40 },
      { id: "mid2", label: "Koordinim 2", role: "midfield", x: 38, y: 38 },
      { id: "mid3", label: "Koordinim 3", role: "midfield", x: 62, y: 38 },
      { id: "mid4", label: "Koordinim 4", role: "midfield", x: 88, y: 40 },
      { id: "att1", label: "Zhvillim 1", role: "attack", x: 20, y: 15 },
      { id: "att2", label: "Zhvillim 2", role: "attack", x: 50, y: 11 },
      { id: "att3", label: "Zhvillim 3", role: "attack", x: 80, y: 15 }
    ],
    defaultFormation: {
      gk: "finance",
      def1: "justice",
      def2: "interior",
      def3: "environment",
      mid1: "education",
      mid2: "digital",
      mid3: "infrastructure",
      mid4: "local",
      att1: "economy",
      att2: "health",
      att3: "agriculture"
    }
  },

  "5-3-2": {
    id: "5-3-2",
    name: "Qeveri e Reformave 5-3-2",
    description: "Një formacion institucional mbrojtës që prioritizon ligjshmërinë, mbikëqyrjen dhe kapacitetin e zbatimit.",
    slots: [
      { id: "gk", label: "Stabiliteti fiskal", role: "goalkeeper", x: 50, y: 89 },
      { id: "def1", label: "Mbrojtje 1", role: "defence", x: 10, y: 68 },
      { id: "def2", label: "Mbrojtje 2", role: "defence", x: 30, y: 65 },
      { id: "def3", label: "Mbrojtje 3", role: "defence", x: 50, y: 63 },
      { id: "def4", label: "Mbrojtje 4", role: "defence", x: 70, y: 65 },
      { id: "def5", label: "Mbrojtje 5", role: "defence", x: 90, y: 68 },
      { id: "mid1", label: "Koordinim 1", role: "midfield", x: 25, y: 38 },
      { id: "mid2", label: "Koordinim 2", role: "midfield", x: 50, y: 34 },
      { id: "mid3", label: "Koordinim 3", role: "midfield", x: 75, y: 38 },
      { id: "att1", label: "Zhvillim 1", role: "attack", x: 35, y: 14 },
      { id: "att2", label: "Zhvillim 2", role: "attack", x: 65, y: 14 }
    ],
    defaultFormation: {
      gk: "finance",
      def1: "justice",
      def2: "interior",
      def3: "environment",
      def4: "local",
      def5: "social",
      mid1: "education",
      mid2: "digital",
      mid3: "infrastructure",
      att1: "economy",
      att2: "health"
    }
  }
};

export const roleMultipliers = {
  goalkeeper: 1.10,
  defence: 0.90,
  midfield: 1.00,
  attack: 1.20,
  bench: 0.50
};

export const DEFAULT_FORMATION_ID = "4-3-3";

export const policies = [
  {
    id: "justice_reform",
    name: "Reforma në drejtësi",
    description: "Gjykatat, prokuroria, zbatimi i ligjit dhe kapaciteti kundër korrupsionit.",
    annualCost: 80,
    delay: 1,
    yearsToFullEffect: 6,
    mainMinistry: "justice",
    supportingMinistries: ["finance", "interior", "digital"],
    effects: {
      public_finances: 4,
      public_services: 5,
      institutional_trust: 18,
      long_term_resilience: 4
    },
    systemEffects: {
      corruption_control: 20,
      administrative_capacity: 5,
      political_stability: -3
    }
  },
  {
    id: "education",
    name: "Investim në arsim",
    description: "Shkollat, mësuesit, arsimi profesional dhe kapitali njerëzor.",
    annualCost: 120,
    delay: 2,
    yearsToFullEffect: 8,
    mainMinistry: "education",
    supportingMinistries: ["finance", "social", "local"],
    effects: {
      public_finances: -4,
      public_services: 18,
      institutional_trust: 5,
      long_term_resilience: 16
    },
    systemEffects: {
      corruption_control: 0,
      administrative_capacity: 4,
      political_stability: 1
    }
  },
  {
    id: "health",
    name: "Kujdesi shëndetësor parësor",
    description: "Parandalimi, personeli, aksesi dhe shërbimet bazë të shëndetit publik.",
    annualCost: 100,
    delay: 0,
    yearsToFullEffect: 5,
    mainMinistry: "health",
    supportingMinistries: ["finance", "education", "digital"],
    effects: {
      public_finances: -5,
      public_services: 21,
      institutional_trust: 8,
      long_term_resilience: 9
    },
    systemEffects: {
      corruption_control: 0,
      administrative_capacity: 2,
      political_stability: 2
    }
  },
  {
    id: "digital",
    name: "Shërbime publike digjitale",
    description: "Procese transparente, regjistra të ndërveprueshëm dhe shërbime online.",
    annualCost: 45,
    delay: 1,
    yearsToFullEffect: 4,
    mainMinistry: "digital",
    supportingMinistries: ["finance", "justice", "local"],
    effects: {
      public_finances: 8,
      public_services: 12,
      institutional_trust: 7,
      long_term_resilience: 4
    },
    systemEffects: {
      corruption_control: 9,
      administrative_capacity: 15,
      political_stability: 1
    }
  },
  {
    id: "nature",
    name: "Mbrojtja e natyrës",
    description: "Zonat e mbrojtura, restaurimi dhe qëndrueshmëria ekologjike afatgjatë.",
    annualCost: 35,
    delay: 1,
    yearsToFullEffect: 9,
    mainMinistry: "environment",
    supportingMinistries: ["justice", "local", "economy"],
    effects: {
      public_finances: -1,
      public_services: 2,
      institutional_trust: 4,
      long_term_resilience: 24
    },
    systemEffects: {
      corruption_control: 2,
      administrative_capacity: 1,
      political_stability: 0
    }
  }
];