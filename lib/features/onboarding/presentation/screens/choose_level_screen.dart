import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../auth/presentation/widgets/auth_style.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../domain/learning_options.dart';

const _faces = [
  Color(0xFF5DB84A),
  Color(0xFF2F9BD6),
  Color(0xFF8E6BD9),
  Color(0xFFFF9F43),
];
const _edges = [
  Color(0xFF3F8A2F),
  Color(0xFF1E6FA0),
  Color(0xFF5E3FB0),
  Color(0xFFD9761A),
];
const _ringGreen = Color(0xFF5DB84A);
const _ringGreenEdge = Color(0xFF3F8A2F);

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
          child: Column(
            children: [
              AuthTopBar(
                title: 'Choose your level',
                onBack: () => context.pop(),
              ),
              const Padding(
                padding: EdgeInsets.fromLTRB(20, 10, 20, 0),
                child: Align(
                  alignment: Alignment.centerLeft,
                  child: Text(
                    'Step 2 of 2 · unlocks matching puzzles',
                    style: TextStyle(
                      color: GameColors.ink,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ),
              ),
              Expanded(
                child: ListView(
                  padding: const EdgeInsets.fromLTRB(20, 14, 20, 16),
                  children: [
                    for (var i = 0; i < levelOptions.length; i++) ...[
                      _LevelCard(
                        option: levelOptions[i],
                        face: _faces[i % _faces.length],
                        edge: _edges[i % _edges.length],
                        selected: _selected == levelOptions[i].id,
                        onTap: () =>
                            setState(() => _selected = levelOptions[i].id),
                      ),
                      const SizedBox(height: 14),
                    ],
                  ],
                ),
              ),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.fromLTRB(20, 14, 20, 16),
                decoration: const BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.vertical(top: Radius.circular(26)),
                  boxShadow: [
                    BoxShadow(color: Color(0x33000000), blurRadius: 12),
                  ],
                ),
                child: ChunkyButton(
                  label: _saving ? 'Saving...' : 'Start my quest',
                  faceColor: canStart
                      ? GameColors.yellow
                      : const Color(0xFFD5DEE8),
                  edgeColor: canStart
                      ? GameColors.yellowEdge
                      : const Color(0xFFB7C4D2),
                  labelColor: canStart
                      ? GameColors.ink
                      : const Color(0xFF8FA3B8),
                  onPressed: () {
                    if (canStart) _start();
                  },
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _LevelCard extends StatelessWidget {
  const _LevelCard({
    required this.option,
    required this.face,
    required this.edge,
    required this.selected,
    required this.onTap,
  });

  final LevelOption option;
  final Color face;
  final Color edge;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(20),
          border: selected ? Border.all(color: _ringGreen, width: 4) : null,
          boxShadow: [
            BoxShadow(
              color: selected ? _ringGreenEdge : edge,
              offset: const Offset(0, 5),
            ),
          ],
        ),
        child: Row(
          children: [
            Container(
              width: 56,
              height: 56,
              decoration: BoxDecoration(
                color: face,
                shape: BoxShape.circle,
                border: Border.all(color: Colors.white, width: 3),
                boxShadow: [BoxShadow(color: edge, offset: const Offset(0, 3))],
              ),
              child: Icon(option.icon, color: Colors.white, size: 28),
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
                      fontWeight: FontWeight.w700,
                      color: Color(0xFF5B6B7B),
                    ),
                  ),
                ],
              ),
            ),
            if (selected)
              const Icon(
                Icons.check_circle_rounded,
                color: _ringGreen,
                size: 28,
              ),
          ],
        ),
      ),
    );
  }
}
