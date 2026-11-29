import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../domain/learning_options.dart';

class ChooseLevelScreen extends ConsumerStatefulWidget {
  const ChooseLevelScreen({super.key});

  @override
  ConsumerState<ChooseLevelScreen> createState() => _ChooseLevelScreenState();
}

class _ChooseLevelScreenState extends ConsumerState<ChooseLevelScreen> {
  String? _selected;
  bool _saving = false;

  Future<void> _start() async {
    final user = ref.read(authStateProvider).value;
    if (user == null || _selected == null) return;
    setState(() => _saving = true);
    try {
      await ref
          .read(profileRepositoryProvider)
          .updateSelection(user.uid, level: _selected);
      // The router sends the player home once both choices are saved.
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final canStart = _selected != null && !_saving;

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(20, 12, 20, 20),
            child: Column(
              children: [
                Row(
                  children: [
                    Material(
                      color: GameColors.yellow,
                      shape: const CircleBorder(),
                      child: InkWell(
                        customBorder: const CircleBorder(),
                        onTap: () => context.pop(),
                        child: const SizedBox(
                          width: 44,
                          height: 44,
                          child: Icon(
                            Icons.arrow_back_rounded,
                            color: GameColors.ink,
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 14),
                    const Expanded(
                      child: Text(
                        'Choose your level',
                        style: TextStyle(
                          fontSize: 26,
                          fontWeight: FontWeight.w900,
                          color: GameColors.title,
                          shadows: gameTitleShadows,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                const Align(
                  alignment: Alignment.centerLeft,
                  child: Text(
                    'Step 2 of 2 · unlocks matching puzzles',
                    style: TextStyle(
                      color: GameColors.ink,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                Expanded(
                  child: ListView(
                    children: [
                      for (final l in levelOptions) ...[
                        _LevelCard(
                          option: l,
                          selected: _selected == l.id,
                          onTap: () => setState(() => _selected = l.id),
                        ),
                        const SizedBox(height: 14),
                      ],
                    ],
                  ),
                ),
                const SizedBox(height: 8),
                Opacity(
                  opacity: canStart ? 1 : 0.55,
                  child: ChunkyButton(
                    label: _saving ? 'Saving...' : 'Start my quest',
                    faceColor: GameColors.yellow,
                    edgeColor: GameColors.yellowEdge,
                    labelColor: GameColors.ink,
                    onPressed: () {
                      if (canStart) _start();
                    },
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _LevelCard extends StatelessWidget {
  const _LevelCard({
    required this.option,
    required this.selected,
    required this.onTap,
  });

  final LevelOption option;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Material(
      type: MaterialType.transparency,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(18),
        child: Ink(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: GameColors.yellow,
            borderRadius: BorderRadius.circular(18),
            border: selected ? Border.all(color: Colors.white, width: 4) : null,
            boxShadow: [
              const BoxShadow(
                color: GameColors.yellowEdge,
                offset: Offset(0, 5),
              ),
              if (selected)
                BoxShadow(
                  color: GameColors.yellow.withValues(alpha: 0.8),
                  blurRadius: 20,
                ),
            ],
          ),
          child: Row(
            children: [
              Container(
                width: 52,
                height: 52,
                decoration: BoxDecoration(
                  color: GameColors.cream,
                  borderRadius: BorderRadius.circular(15),
                ),
                child: Icon(option.icon, color: GameColors.ink, size: 28),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      option.name,
                      style: const TextStyle(
                        fontFamily: gameMono,
                        fontSize: 17,
                        fontWeight: FontWeight.w900,
                        color: GameColors.ink,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      option.description,
                      style: const TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                        color: GameColors.ink,
                      ),
                    ),
                  ],
                ),
              ),
              if (selected)
                const Icon(
                  Icons.check_circle_rounded,
                  color: Colors.white,
                  size: 28,
                ),
            ],
          ),
        ),
      ),
    );
  }
}
