import {
  ministries,
  formations,
  roleMultipliers,
  policies
} from "./data.js";

export function ministryById(id) {
  return ministries.find(ministry => ministry.id === id);
}

export function slotById(formationId, id) {
  return formations[formationId]?.slots.find(slot => slot.id === id);
}

export function ministryPosition(formationId, formation, ministryId) {
  const entry = Object.entries(formation).find(
    ([, assignedMinistry]) => assignedMinistry === ministryId
  );

  if (!entry) return { role: "bench", slotId: null };

  const [slotId] = entry;
  const slot = slotById(formationId, slotId);

  return {
    role: slot?.role || "bench",
    slotId
  };
}

export function ministryEffectiveStrength(formationId, formation, ministryId) {
  const ministry = ministryById(ministryId);
  if (!ministry) return 0;

  const position = ministryPosition(formationId, formation, ministryId);
  const roleMultiplier = roleMultipliers[position.role] || roleMultipliers.bench;

  return (ministry.capacity / 100) * roleMultiplier;
}

export function supportingCoverage(formationId, formation, supportingMinistries) {
  if (!supportingMinistries.length) return 1;

  const total = supportingMinistries.reduce((sum, ministryId) => {
    return sum + ministryEffectiveStrength(formationId, formation, ministryId);
  }, 0);

  return total / supportingMinistries.length;
}

export function policyTeamEffectiveness(formationId, formation, policy) {
  const mainStrength = ministryEffectiveStrength(
    formationId,
    formation,
    policy.mainMinistry
  );

  const supportStrength = supportingCoverage(
    formationId,
    formation,
    policy.supportingMinistries
  );

  return Math.max(
    0,
    Math.min(1.25, mainStrength * 0.65 + supportStrength * 0.35)
  );
}

export function overallTeamMultiplier(formationId, formation, selectedPolicyIds) {
  const selectedPolicies = policies.filter(policy =>
    selectedPolicyIds.has(policy.id)
  );

  if (!selectedPolicies.length) return 1;

  const total = selectedPolicies.reduce((sum, policy) => {
    return sum + policyTeamEffectiveness(formationId, formation, policy);
  }, 0);

  return total / selectedPolicies.length;
}

export function policyCoverageLabel(effectiveness) {
  if (effectiveness >= 0.9) return "Mbështetje shumë e lartë";
  if (effectiveness >= 0.7) return "Mbështetje e lartë";
  if (effectiveness >= 0.5) return "Mbështetje mesatare";
  return "Mbështetje e ulët";
}

export function validateFormation(formation) {
  const assignments = Object.values(formation).filter(Boolean);
  const duplicates = assignments.filter(
    (value, index) => assignments.indexOf(value) !== index
  );

  return {
    isValid: duplicates.length === 0,
    duplicates: [...new Set(duplicates)]
  };
}
export function substituteMinistries(formation) {
  const starters = new Set(Object.values(formation).filter(Boolean));
  return ministries.filter(ministry => !starters.has(ministry.id));
}
