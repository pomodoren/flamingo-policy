import {
  START_YEAR,
  ANNUAL_BUDGET,
  indicators,
  conditions,
  policies
} from "./data.js";

export const clamp = (value, min = 0, max = 100) =>
  Math.max(min, Math.min(max, value));

export function policyProgress(policy, year) {
  const elapsed = year - START_YEAR - policy.delay;
  if (elapsed <= 0) return 0;
  return clamp(elapsed / policy.yearsToFullEffect, 0, 1);
}

export function annualPolicyCost(selectedPolicyIds) {
  return policies
    .filter(policy => selectedPolicyIds.has(policy.id))
    .reduce((sum, policy) => sum + policy.annualCost, 0);
}

export function conditionValueAtYear({
  conditionKey,
  year,
  selectedPolicyIds
}) {
  let value = conditions[conditionKey].value;

  for (const policy of policies) {
    if (!selectedPolicyIds.has(policy.id)) continue;
    const progress = policyProgress(policy, year);
    value += (policy.systemEffects[conditionKey] || 0) * progress;
  }

  return clamp(value);
}

export function governanceMultiplier({ year, selectedPolicyIds }) {
  return Object.entries(conditions).reduce((sum, [key, condition]) => {
    return (
      sum +
      (conditionValueAtYear({
        conditionKey: key,
        year,
        selectedPolicyIds
      }) /
        100) *
        condition.weight
    );
  }, 0);
}

export function potentialIndicatorValue({
  indicatorKey,
  year,
  selectedPolicyIds
}) {
  let value = indicators[indicatorKey].baseline;

  for (const policy of policies) {
    if (!selectedPolicyIds.has(policy.id)) continue;
    value +=
      (policy.effects[indicatorKey] || 0) * policyProgress(policy, year);
  }

  return clamp(value);
}

export function achievedIndicatorValue({
  indicatorKey,
  year,
  selectedPolicyIds,
  teamMultiplier
}) {
  const baseline = indicators[indicatorKey].baseline;
  const potential = potentialIndicatorValue({
    indicatorKey,
    year,
    selectedPolicyIds
  });
  const improvement = potential - baseline;
  const governance = governanceMultiplier({ year, selectedPolicyIds });

  return clamp(
    baseline + improvement * governance * teamMultiplier
  );
}

export function scenarioSummary({
  year,
  selectedPolicyIds,
  teamMultiplier
}) {
  const cost = annualPolicyCost(selectedPolicyIds);
  const governance = governanceMultiplier({ year, selectedPolicyIds });

  const governanceAverage =
    Object.keys(conditions).reduce(
      (sum, key) =>
        sum +
        conditionValueAtYear({
          conditionKey: key,
          year,
          selectedPolicyIds
        }),
      0
    ) / Object.keys(conditions).length;

  return {
    cost,
    remainingBudget: ANNUAL_BUDGET - cost,
    governance,
    governanceAverage,
    totalImplementation: governance * teamMultiplier
  };
}