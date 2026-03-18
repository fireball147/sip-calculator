/* global CustomFunctions */

/**
 * Calculates final corpus for a SIP investment plan.
 * Phase 1 accumulates via monthly SIP contributions with compounding.
 * Phase 2 (optional) models withdrawals with continued corpus growth.
 * @customfunction
 * @param {number} monthlySIP Monthly investment amount (e.g. 28000)
 * @param {number} years Number of years to invest in Phase 1 (e.g. 10)
 * @param {number} annualCAGR Expected annual CAGR as decimal (e.g. 0.12 for 12%)
 * @param {number} [withdrawalYears] Phase 2 withdrawal duration in years (e.g. 15)
 * @param {number} [monthlyWithdrawal] Starting monthly withdrawal amount (e.g. 28000)
 * @param {number} [withdrawalCAGR] Phase 2 corpus growth rate as decimal (e.g. 0.10)
 * @param {number} [withdrawalGrowth] Annual withdrawal growth rate as decimal (e.g. 0.05)
 * @param {boolean} [useNominal] FALSE (default) = effective rate ((1+r)^(1/12)-1), TRUE = nominal rate (r/12)
 * @returns {number} Final corpus value after accumulation and optional withdrawal phases
 */
function sipvalue(monthlySIP, years, annualCAGR,
                  withdrawalYears, monthlyWithdrawal,
                  withdrawalCAGR, withdrawalGrowth,
                  useNominal) {

  withdrawalYears = withdrawalYears || 0;
  monthlyWithdrawal = monthlyWithdrawal || 0;
  withdrawalCAGR = withdrawalCAGR || 0;
  withdrawalGrowth = withdrawalGrowth || 0;
  useNominal = useNominal || false;

  function toMonthlyRate(annualRate) {
    return useNominal
      ? annualRate / 12
      : Math.pow(1 + annualRate, 1 / 12) - 1;
  }

  let rate = toMonthlyRate(annualCAGR);
  let corpus = 0;

  for (let m = 0; m < years * 12; m++) {
    corpus = (corpus + monthlySIP) * (1 + rate);
  }

  if (withdrawalYears > 0 && monthlyWithdrawal > 0) {
    rate = toMonthlyRate(withdrawalCAGR);
    for (let m = 0; m < withdrawalYears * 12; m++) {
      const yr = Math.floor(m / 12);
      const withdrawal = monthlyWithdrawal * Math.pow(1 + withdrawalGrowth, yr);
      corpus = (corpus - withdrawal) * (1 + rate);
    }
  }

  return corpus;
}

CustomFunctions.associate("SIPVALUE", sipvalue);
