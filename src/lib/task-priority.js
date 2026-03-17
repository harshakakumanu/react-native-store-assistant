export function rankTaskPriority(task) {
  let score = 0;

  if (task.type === 'fulfillment') score += 40;
  if (task.type === 'approval') score += 40;
  if (task.ageMinutes > 15) score += 20;
  if (task.blocksCustomerFlow) score += 25;

  if (score >= 70) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}
