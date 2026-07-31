import {
  ministries,
  formationSlots,
  roleMultipliers,
  policies
} from "./data.js";

export function ministryById(id) {
  return ministries.find(ministry => ministry.id === id);
}

export function slotById(id) {
  return formationSlots.find(slot => slot.id === id);
}

export function ministryPosition(formation, ministryId) {
  const entry = Object.entries(formation).find(
    ([, assignedMinistry]) => assignedMinistry === ministryId
  );

  if (!entry) return { role: "bench", slotId: null };

  const [slotId] = entry;
  const slot = slotById(slotId);

  return {
    role: slot?.role || "bench",
    slotId
  };
}

export function ministryEffectiveStrength(formation, ministryId) {
  const ministry = ministryById(ministryId);
  if (!ministry) return 0;

  const position = ministryPosition(formation, ministryId);
  const roleMultiplier = roleMultipliers[position.role] || roleMultipliers.bench;

  return (ministry.capacity / 100) * roleMultiplier;
}

export function supportingCoverage(formation, supportingMinistries) {
  if (!supportingMinistries.length) return 1;

  const total = supportingMinistries.reduce((sum, ministryId) => {
    return sum + ministryEffectiveStrength(formation, ministryId);
  }, 0);

  return total / supportingMinistries.length;
}

export function policyTeamEffectiveness(formation, policy) {
  const mainStrength = ministryEffectiveStrength(
    formation,
    policy.mainMinistry
  );

  const supportStrength = supportingCoverage(
    formation,
    policy.supportingMinistries
  );

  return Math.max(
    0,
    Math.min(1.25, mainStrength * 0.65 + supportStrength * 0.35)
  );
}

export function overallTeamMultiplier(formation, selectedPolicyIds) {
  const selectedPolicies = policies.filter(policy =>
    selectedPolicyIds.has(policy.id)
  );

  if (!selectedPolicies.length) return 1;

  const total = selectedPolicies.reduce((sum, policy) => {
    return sum + policyTeamEffectiveness(formation, policy);
  }, 0);

  return total / selectedPolicies.length;
}

export function policyCoverageLabel(effectiveness) {
  if (effectiveness >= 0.9) return "Strong coverage";
  if (effectiveness >= 0.7) return "Good coverage";
  if (effectiveness >= 0.5) return "Partial coverage";
  return "Weak coverage";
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