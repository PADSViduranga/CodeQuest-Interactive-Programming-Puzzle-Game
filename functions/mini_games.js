/**
 * The mini-games that can earn XP. Anything else is refused, so a modified
 * client cannot invent new game ids to farm XP. Keep in step with
 * lib/data/game_catalog.dart (a test checks that they match).
 */
const MINI_GAME_IDS = [
  'predict_output',
  'true_false_blitz',
  'big_o_sprint',
  'git_quest',
  'status_code_match',
  'code_review_duel',
  'error_decoder',
  'naming_judge',
  'operator_match',
  'word_scramble',
  'keyword_hangman',
  'binary_blitz',
  'syntax_speedrun',
  'code_match',
  'data_type_sorter',
  'bug_hunt',
  'block_builder',
  'flowchart_fixer',
  'query_builder',
  'request_builder',
  'log_detective',
  'code_maze',
  'logic_gates_lab',
  'sort_showdown',
  'recursion_tower',
  'variable_tracer',
  'stack_attack',
  'tree_traversal',
  'regex_rush',
  'write_the_code',
];

const KNOWN = new Set(MINI_GAME_IDS);

/** True only for a string that is one of the real mini-game ids. */
function isMiniGameId(id) {
  return typeof id === 'string' && KNOWN.has(id);
}

module.exports = { MINI_GAME_IDS, isMiniGameId };
