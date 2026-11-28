'use strict';

const TYPE = /^[a-z][a-z0-9_]{0,29}$/;

/**
 * Counts one puzzle attempt of [type] in a copy of [stats]:
 * attempts_<type> always goes up, correct_<type> only when [correct].
 * An odd or missing type leaves the counters alone.
 */
function recordAttempt(stats, type, correct) {
  const next = stats && typeof stats === 'object' ? { ...stats } : {};
  if (typeof type !== 'string' || !TYPE.test(type)) return next;
  const read = (key) => (Number.isFinite(next[key]) ? next[key] : 0);
  next[`attempts_${type}`] = read(`attempts_${type}`) + 1;
  if (correct) next[`correct_${type}`] = read(`correct_${type}`) + 1;
  return next;
}

module.exports = { recordAttempt };
