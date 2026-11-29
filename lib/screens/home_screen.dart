import 'package:go_router/go_router.dart';

import '../core/router/app_routes.dart';
import '../core/widgets/splash_overlay.dart';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../core/widgets/game_scene.dart';
import '../data/game_catalog.dart';
import '../features/profile/presentation/providers/profile_provider.dart';
import '../integration/game_module_adapter.dart';
import '../models/game_definition.dart';
import '../services/player_progress.dart';

const _outline = [
  Shadow(offset: Offset(-2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(-2, 2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, 3), color: GameColors.titleOutline),
];

const _grey = Color(0xFF5B6B7B);
const _purple = Color(0xFF8E6BD9);
const _purpleEdge = Color(0xFF5E3FB0);
const _orange = Color(0xFFFF9F43);
const _orangeEdge = Color(0xFFD9761A);
const _blue = Color(0xFF2F9BD6);
const _blueEdge = Color(0xFF1E6FA0);
const _green = Color(0xFF5DB84A);
const _greenEdge = Color(0xFF3F8A2F);
const _red = Color(0xFFE5484D);
const _pink = Color(0xFFFF79C6);
const _pinkEdge = Color(0xFFC24A94);

class GameHomeScreen extends ConsumerStatefulWidget {
  const GameHomeScreen({super.key});

  @override
  ConsumerState<GameHomeScreen> createState() => _GameHomeScreenState();
}

class _GameHomeScreenState extends ConsumerState<GameHomeScreen> {
  final TextEditingController searchController = TextEditingController();
  String selectedCategory = 'All';
  String query = '';

  static const categories = ['All', 'Code', 'Algorithms', 'Web', 'Tools'];
  static const faces = [_purple, _orange, _blue, _green, _pink];
  static const edges = [
    _purpleEdge,
    _orangeEdge,
    _blueEdge,
    _greenEdge,
    _pinkEdge,
  ];

  @override
  void initState() {
    super.initState();
    final profile = ref.read(playerProfileProvider).value;
    if (profile != null) {
      PlayerProgress.instance.sync(profile.totalXp, profile.level);
    }
  }

  @override
  void dispose() {
    searchController.dispose();
    super.dispose();
  }

  List<GameDefinition> get filteredGames => GameCatalog.games.where((game) {
    final matchesCategory =
        selectedCategory == 'All' || game.category == selectedCategory;
    final search = query.trim().toLowerCase();
    final matchesSearch =
        search.isEmpty ||
        game.title.toLowerCase().contains(search) ||
        game.description.toLowerCase().contains(search) ||
        game.category.toLowerCase().contains(search);
    return matchesCategory && matchesSearch;
  }).toList();

  @override
  Widget build(BuildContext context) {
    ref.listen(playerProfileProvider, (_, next) {
      final profile = next.value;
      if (profile != null) {
        PlayerProgress.instance.sync(profile.totalXp, profile.level);
      }
    });
    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1240),
              child: CustomScrollView(
                slivers: [
                  SliverPadding(
                    padding: const EdgeInsets.fromLTRB(20, 18, 20, 12),
                    sliver: SliverToBoxAdapter(child: _header()),
                  ),
                  SliverPadding(
                    padding: const EdgeInsets.fromLTRB(20, 0, 20, 18),
                    sliver: SliverToBoxAdapter(child: _profilePanel()),
                  ),
                  SliverPadding(
                    padding: const EdgeInsets.fromLTRB(20, 0, 20, 24),
                    sliver: SliverToBoxAdapter(child: _featuredChallenge()),
                  ),
                  SliverPadding(
                    padding: const EdgeInsets.fromLTRB(20, 0, 20, 14),
                    sliver: SliverToBoxAdapter(child: _searchAndCategories()),
                  ),
                  SliverPadding(
                    padding: const EdgeInsets.fromLTRB(20, 0, 20, 10),
                    sliver: SliverToBoxAdapter(
                      child: Row(
                        children: [
                          const Expanded(
                            child: Text(
                              'CHOOSE YOUR NEXT RUN',
                              style: TextStyle(
                                color: GameColors.ink,
                                fontSize: 12,
                                fontWeight: FontWeight.w900,
                                letterSpacing: 1.4,
                              ),
                            ),
                          ),
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 10,
                              vertical: 4,
                            ),
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(20),
                            ),
                            child: Text(
                              '${filteredGames.length} GAMES',
                              style: const TextStyle(
                                color: _blueEdge,
                                fontSize: 12,
                                fontWeight: FontWeight.w900,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  if (filteredGames.isEmpty)
                    const SliverFillRemaining(
                      hasScrollBody: false,
                      child: Center(
                        child: Text(
                          'No games match that search.',
                          style: TextStyle(
                            color: GameColors.ink,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                    )
                  else
                    SliverPadding(
                      padding: const EdgeInsets.fromLTRB(20, 0, 20, 34),
                      sliver: SliverLayoutBuilder(
                        builder: (context, constraints) {
                          final width = constraints.crossAxisExtent;
                          final columns = width >= 980
                              ? 4
                              : width >= 650
                              ? 3
                              : width >= 390
                              ? 2
                              : 1;
                          return SliverGrid(
                            delegate: SliverChildBuilderDelegate(
                              (context, index) =>
                                  _gameCard(filteredGames[index], index),
                              childCount: filteredGames.length,
                            ),
                            gridDelegate:
                                SliverGridDelegateWithFixedCrossAxisCount(
                                  crossAxisCount: columns,
                                  crossAxisSpacing: 14,
                                  mainAxisSpacing: 14,
                                  mainAxisExtent: 194,
                                ),
                          );
                        },
                      ),
                    ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _round(Widget child, Color face, Color edge, double size) => Container(
    width: size,
    height: size,
    alignment: Alignment.center,
    decoration: BoxDecoration(
      color: face,
      shape: BoxShape.circle,
      border: Border.all(color: Colors.white, width: 3),
      boxShadow: [BoxShadow(color: edge, offset: const Offset(0, 3))],
    ),
    child: child,
  );

  Widget _header() => Row(
    children: [
      _round(
        const Icon(Icons.code_rounded, color: Colors.white),
        _purple,
        _purpleEdge,
        50,
      ),
      const SizedBox(width: 12),
      const Expanded(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'CODE QUEST',
              style: TextStyle(
                color: GameColors.title,
                fontSize: 22,
                fontWeight: FontWeight.w900,
                letterSpacing: 1.2,
                shadows: _outline,
              ),
            ),
            Text(
              'ARCADE  /  PLAYER HUB',
              style: TextStyle(
                color: GameColors.ink,
                fontSize: 10,
                fontWeight: FontWeight.w800,
                letterSpacing: 1.3,
              ),
            ),
          ],
        ),
      ),
      Tooltip(
        message: 'Daily challenges',
        child: GestureDetector(
          onTap: () => _openGame(GameCatalog.games[1]),
          child: _round(
            const Icon(Icons.calendar_month_outlined, color: Colors.white),
            _blue,
            _blueEdge,
            46,
          ),
        ),
      ),
      const SizedBox(width: 10),
      GestureDetector(
        onTap: () => runWithSplash(
          context,
          SplashKind.profile,
          () => context.go(AppRoutes.profile),
        ),
        child: _round(
          const Icon(Icons.person, color: Colors.white),
          _orange,
          _orangeEdge,
          46,
        ),
      ),
    ],
  );

  Widget _card({required Widget child, EdgeInsets? padding}) => Container(
    padding: padding ?? const EdgeInsets.all(20),
    decoration: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(24),
      boxShadow: const [
        BoxShadow(
          color: Color(0x33000000),
          blurRadius: 12,
          offset: Offset(0, 5),
        ),
      ],
    ),
    child: child,
  );

  static const _tiny = TextStyle(
    color: _grey,
    fontWeight: FontWeight.w900,
    fontSize: 10,
    letterSpacing: 1,
  );

  Widget _profilePanel() => _card(
    child: AnimatedBuilder(
      animation: PlayerProgress.instance,
      builder: (context, _) => LayoutBuilder(
        builder: (context, constraints) {
          final player = PlayerProgress.instance;
          final compact = constraints.maxWidth < 570;
          final identity = Row(
            children: [
              _round(
                const Icon(Icons.terminal, size: 29, color: Colors.white),
                _purple,
                _purpleEdge,
                60,
              ),
              const SizedBox(width: 14),
              const Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'PLAYER 01',
                      style: TextStyle(
                        color: _grey,
                        fontSize: 11,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 1.2,
                      ),
                    ),
                    SizedBox(height: 3),
                    Text(
                      'Code Explorer',
                      style: TextStyle(
                        fontSize: 19,
                        fontWeight: FontWeight.w900,
                        color: GameColors.ink,
                      ),
                    ),
                  ],
                ),
              ),
              const Spacer(),
              _stat(Icons.bolt, 'LVL ${player.level}', _purple),
            ],
          );
          final xpText = Text(
            '${player.xp} / ${player.xpForNext} XP',
            style: const TextStyle(
              color: GameColors.ink,
              fontSize: 11,
              fontWeight: FontWeight.w900,
            ),
          );
          final progress = Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  const Expanded(child: Text('NEXT LEVEL', style: _tiny)),
                  if (!compact) xpText,
                  const SizedBox(width: 12),
                  _stat(Icons.monetization_on, '${player.coins}', _orange),
                ],
              ),
              if (compact) ...[
                const SizedBox(height: 5),
                Align(alignment: Alignment.centerRight, child: xpText),
              ],
              const SizedBox(height: 9),
              ClipRRect(
                borderRadius: BorderRadius.circular(20),
                child: LinearProgressIndicator(
                  value: player.levelProgress,
                  minHeight: 12,
                  backgroundColor: const Color(0xFFE6ECF3),
                  valueColor: const AlwaysStoppedAnimation(Color(0xFFFFB400)),
                ),
              ),
              const SizedBox(height: 10),
              Row(
                children: [
                  const Expanded(
                    child: Text('CHALLENGES CLEARED', style: _tiny),
                  ),
                  Text(
                    '${player.completedGames.length} / ${GameCatalog.games.length}',
                    style: const TextStyle(
                      color: _purpleEdge,
                      fontWeight: FontWeight.w900,
                      fontSize: 11,
                    ),
                  ),
                ],
              ),
            ],
          );
          return Column(
            children: [
              identity,
              SizedBox(height: compact ? 17 : 20),
              progress,
            ],
          );
        },
      ),
    ),
  );

  Widget _featuredChallenge() => GestureDetector(
    onTap: () => _openGame(GameCatalog.games[2]),
    child: Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: GameColors.yellow,
        borderRadius: BorderRadius.circular(22),
        boxShadow: const [
          BoxShadow(color: GameColors.yellowEdge, offset: Offset(0, 5)),
        ],
      ),
      child: Row(
        children: [
          _round(
            const Icon(
              Icons.local_fire_department,
              color: Colors.white,
              size: 28,
            ),
            _orange,
            _orangeEdge,
            54,
          ),
          const SizedBox(width: 14),
          const Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'DAILY CHALLENGE  •  +80 XP',
                  style: TextStyle(
                    color: _orangeEdge,
                    fontSize: 10,
                    fontWeight: FontWeight.w900,
                    letterSpacing: .9,
                  ),
                ),
                SizedBox(height: 5),
                Text(
                  'Big O Sprint',
                  style: TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.w900,
                    color: GameColors.ink,
                  ),
                ),
                Text(
                  'Can you spot the runtime?',
                  style: TextStyle(
                    color: GameColors.ink,
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ],
            ),
          ),
          const Icon(Icons.arrow_forward_rounded, color: GameColors.ink),
        ],
      ),
    ),
  );

  Widget _searchAndCategories() {
    OutlineInputBorder border(Color c) => OutlineInputBorder(
      borderRadius: BorderRadius.circular(16),
      borderSide: BorderSide(color: c, width: 2),
    );
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        TextField(
          controller: searchController,
          onChanged: (value) => setState(() => query = value),
          style: const TextStyle(
            color: GameColors.ink,
            fontWeight: FontWeight.w700,
          ),
          decoration: InputDecoration(
            hintText: 'Search games, concepts...',
            hintStyle: const TextStyle(color: Color(0xFF9AA7B5)),
            prefixIcon: const Icon(Icons.search, color: _purple),
            filled: true,
            fillColor: Colors.white,
            border: border(Colors.white),
            enabledBorder: border(Colors.white),
            focusedBorder: border(_purple),
          ),
        ),
        const SizedBox(height: 13),
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: categories.map((category) {
              final selected = selectedCategory == category;
              return Padding(
                padding: const EdgeInsets.only(right: 8),
                child: ChoiceChip(
                  label: Text(category),
                  selected: selected,
                  onSelected: (_) =>
                      setState(() => selectedCategory = category),
                  selectedColor: GameColors.yellow,
                  backgroundColor: Colors.white,
                  checkmarkColor: GameColors.ink,
                  side: BorderSide(
                    color: selected ? GameColors.yellowEdge : Colors.white,
                    width: 2,
                  ),
                  labelStyle: const TextStyle(
                    color: GameColors.ink,
                    fontWeight: FontWeight.w900,
                  ),
                ),
              );
            }).toList(),
          ),
        ),
      ],
    );
  }

  Widget _gameCard(GameDefinition game, int index) {
    final face = faces[index % faces.length];
    final edge = edges[index % edges.length];
    final diff = _difficultyColor(game.difficulty);
    return InkWell(
      borderRadius: BorderRadius.circular(20),
      onTap: () => _openGame(game),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(20),
          boxShadow: [BoxShadow(color: edge, offset: const Offset(0, 4))],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                _round(
                  Icon(_gameIcon(game.id), color: Colors.white),
                  face,
                  edge,
                  44,
                ),
                const Spacer(),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 9,
                    vertical: 4,
                  ),
                  decoration: BoxDecoration(
                    color: diff,
                    borderRadius: BorderRadius.circular(30),
                  ),
                  child: Text(
                    game.difficulty.toUpperCase(),
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 9,
                      fontWeight: FontWeight.w900,
                      letterSpacing: .5,
                    ),
                  ),
                ),
              ],
            ),
            const Spacer(),
            Text(
              game.title,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w900,
                color: GameColors.ink,
              ),
            ),
            const SizedBox(height: 5),
            Text(
              game.description,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(color: _grey, fontSize: 11, height: 1.35),
            ),
            const SizedBox(height: 10),
            Row(
              children: [
                Text(
                  game.category.toUpperCase(),
                  style: TextStyle(
                    color: edge,
                    fontSize: 9,
                    fontWeight: FontWeight.w900,
                    letterSpacing: .8,
                  ),
                ),
                const Spacer(),
                Container(
                  padding: const EdgeInsets.fromLTRB(4, 2, 10, 2),
                  decoration: BoxDecoration(
                    color: GameColors.yellow,
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: const Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(
                        Icons.play_arrow_rounded,
                        color: GameColors.ink,
                        size: 17,
                      ),
                      Text(
                        ' PLAY',
                        style: TextStyle(
                          color: GameColors.ink,
                          fontSize: 10,
                          fontWeight: FontWeight.w900,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _stat(IconData icon, String label, Color color) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
    decoration: BoxDecoration(
      color: color,
      borderRadius: BorderRadius.circular(20),
    ),
    child: Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 16, color: Colors.white),
        const SizedBox(width: 4),
        Text(
          label,
          style: const TextStyle(
            color: Colors.white,
            fontSize: 12,
            fontWeight: FontWeight.w900,
          ),
        ),
      ],
    ),
  );

  Color _difficultyColor(String difficulty) {
    switch (difficulty) {
      case 'Hard':
        return _red;
      case 'Medium':
        return _orange;
      default:
        return _green;
    }
  }

  IconData _gameIcon(String id) {
    switch (id) {
      case 'predict_output':
      case 'log_detective':
      case 'error_decoder':
        return Icons.terminal;
      case 'true_false_blitz':
        return Icons.bolt;
      case 'big_o_sprint':
      case 'sort_showdown':
        return Icons.speed;
      case 'git_quest':
      case 'tree_traversal':
        return Icons.account_tree;
      case 'status_code_match':
      case 'request_builder':
      case 'query_builder':
        return Icons.http;
      case 'code_review_duel':
      case 'bug_hunt':
        return Icons.gpp_maybe;
      case 'naming_judge':
        return Icons.badge_outlined;
      case 'operator_match':
      case 'logic_gates_lab':
        return Icons.memory;
      case 'word_scramble':
      case 'keyword_hangman':
        return Icons.extension;
      case 'binary_blitz':
        return Icons.numbers;
      case 'syntax_speedrun':
      case 'write_the_code':
        return Icons.code;
      case 'data_type_sorter':
      case 'code_match':
        return Icons.category;
      case 'block_builder':
      case 'flowchart_fixer':
      case 'code_maze':
        return Icons.account_tree_outlined;
      case 'recursion_tower':
      case 'stack_attack':
        return Icons.layers;
      case 'variable_tracer':
        return Icons.data_object;
      case 'regex_rush':
        return Icons.text_fields;
      default:
        return Icons.videogame_asset;
    }
  }

  void _openGame(GameDefinition game) {
    runWithSplash(context, SplashKind.play, () {
      if (!mounted) return;
      Navigator.of(context).push(
        MaterialPageRoute<void>(
          builder: (_) => GameModuleAdapter.buildGameScreen(game),
        ),
      );
    });
  }
}
