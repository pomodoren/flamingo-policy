export const START_YEAR = 2027;
export const END_YEAR = 2037;
export const ANNUAL_BUDGET = 300;

export const indicators = {
  public_finances: {
    label: "Public finances",
    baseline: 55
  },
  public_services: {
    label: "Public services",
    baseline: 42
  },
  institutional_trust: {
    label: "Institutional trust",
    baseline: 32
  },
  long_term_resilience: {
    label: "Long-term resilience",
    baseline: 38
  }
};

export const conditions = {
  corruption_control: {
    label: "Corruption control",
    value: 35,
    weight: 0.35,
    lossLabel: "Corruption"
  },
  administrative_capacity: {
    label: "Administrative capacity",
    value: 45,
    weight: 0.40,
    lossLabel: "Weak administration"
  },
  political_stability: {
    label: "Political stability",
    value: 55,
    weight: 0.25,
    lossLabel: "Political instability"
  }
};

export const ministries = [
  { id: "finance", name: "Finance", capacity: 72 },
  { id: "justice", name: "Justice", capacity: 58 },
  { id: "interior", name: "Interior", capacity: 60 },
  { id: "education", name: "Education", capacity: 62 },
  { id: "health", name: "Health", capacity: 57 },
  { id: "environment", name: "Environment", capacity: 45 },
  { id: "economy", name: "Economy", capacity: 66 },
  { id: "infrastructure", name: "Infrastructure", capacity: 63 },
  { id: "digital", name: "Digitalisation", capacity: 68 },
  { id: "social", name: "Social Protection", capacity: 55 },
  { id: "local", name: "Local Government", capacity: 48 },
  { id: "culture", name: "Culture", capacity: 52 },
  { id: "foreign", name: "Foreign Affairs", capacity: 64 },
  { id: "agriculture", name: "Agriculture", capacity: 54 },
  { id: "housing", name: "Housing", capacity: 50 }
];

export const formations = {
  "4-3-3": {
    id: "4-3-3",
    name: "Balanced 4-3-3",
    description: "Four protective institutions, three coordinators and three transformation priorities.",
    slots: [
      { id: "gk", label: "Goalkeeper", role: "goalkeeper", x: 50, y: 88 },
      { id: "def1", label: "Defence 1", role: "defence", x: 15, y: 68 },
      { id: "def2", label: "Defence 2", role: "defence", x: 38, y: 66 },
      { id: "def3", label: "Defence 3", role: "defence", x: 62, y: 66 },
      { id: "def4", label: "Defence 4", role: "defence", x: 85, y: 68 },
      { id: "mid1", label: "Midfield 1", role: "midfield", x: 25, y: 43 },
      { id: "mid2", label: "Midfield 2", role: "midfield", x: 50, y: 38 },
      { id: "mid3", label: "Midfield 3", role: "midfield", x: 75, y: 43 },
      { id: "att1", label: "Attack 1", role: "attack", x: 20, y: 17 },
      { id: "att2", label: "Attack 2", role: "attack", x: 50, y: 12 },
      { id: "att3", label: "Attack 3", role: "attack", x: 80, y: 17 }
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
    name: "Social 4-4-2",
    description: "A wider midfield focused on public services, coordination and social delivery.",
    slots: [
      { id: "gk", label: "Goalkeeper", role: "goalkeeper", x: 50, y: 88 },
      { id: "def1", label: "Defence 1", role: "defence", x: 15, y: 68 },
      { id: "def2", label: "Defence 2", role: "defence", x: 38, y: 66 },
      { id: "def3", label: "Defence 3", role: "defence", x: 62, y: 66 },
      { id: "def4", label: "Defence 4", role: "defence", x: 85, y: 68 },
      { id: "mid1", label: "Midfield 1", role: "midfield", x: 13, y: 40 },
      { id: "mid2", label: "Midfield 2", role: "midfield", x: 38, y: 38 },
      { id: "mid3", label: "Midfield 3", role: "midfield", x: 62, y: 38 },
      { id: "mid4", label: "Midfield 4", role: "midfield", x: 87, y: 40 },
      { id: "att1", label: "Attack 1", role: "attack", x: 35, y: 15 },
      { id: "att2", label: "Attack 2", role: "attack", x: 65, y: 15 }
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
    name: "Development 3-4-3",
    description: "More institutions are pushed forward to accelerate investment, growth and transformation.",
    slots: [
      { id: "gk", label: "Goalkeeper", role: "goalkeeper", x: 50, y: 88 },
      { id: "def1", label: "Defence 1", role: "defence", x: 22, y: 66 },
      { id: "def2", label: "Defence 2", role: "defence", x: 50, y: 64 },
      { id: "def3", label: "Defence 3", role: "defence", x: 78, y: 66 },
      { id: "mid1", label: "Midfield 1", role: "midfield", x: 12, y: 40 },
      { id: "mid2", label: "Midfield 2", role: "midfield", x: 38, y: 38 },
      { id: "mid3", label: "Midfield 3", role: "midfield", x: 62, y: 38 },
      { id: "mid4", label: "Midfield 4", role: "midfield", x: 88, y: 40 },
      { id: "att1", label: "Attack 1", role: "attack", x: 20, y: 15 },
      { id: "att2", label: "Attack 2", role: "attack", x: 50, y: 11 },
      { id: "att3", label: "Attack 3", role: "attack", x: 80, y: 15 }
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
    name: "Reform 5-3-2",
    description: "A protective institutional formation prioritising legality, oversight and implementation capacity.",
    slots: [
      { id: "gk", label: "Goalkeeper", role: "goalkeeper", x: 50, y: 89 },
      { id: "def1", label: "Defence 1", role: "defence", x: 10, y: 68 },
      { id: "def2", label: "Defence 2", role: "defence", x: 30, y: 65 },
      { id: "def3", label: "Defence 3", role: "defence", x: 50, y: 63 },
      { id: "def4", label: "Defence 4", role: "defence", x: 70, y: 65 },
      { id: "def5", label: "Defence 5", role: "defence", x: 90, y: 68 },
      { id: "mid1", label: "Midfield 1", role: "midfield", x: 25, y: 38 },
      { id: "mid2", label: "Midfield 2", role: "midfield", x: 50, y: 34 },
      { id: "mid3", label: "Midfield 3", role: "midfield", x: 75, y: 38 },
      { id: "att1", label: "Attack 1", role: "attack", x: 35, y: 14 },
      { id: "att2", label: "Attack 2", role: "attack", x: 65, y: 14 }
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
    name: "Justice reform",
    description: "Courts, prosecution, enforcement and anti-corruption capacity.",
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
    name: "Education investment",
    description: "Schools, teachers, vocational education and human capital.",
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
    name: "Primary healthcare",
    description: "Prevention, staffing, access and basic public health services.",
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
    name: "Digital public services",
    description: "Transparent workflows, interoperable registers and online services.",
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
    name: "Nature protection",
    description: "Protected areas, restoration and long-term ecological resilience.",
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