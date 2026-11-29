import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/router/app_routes.dart';
import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../domain/learning_options.dart';

class ChooseLanguageScreen extends ConsumerStatefulWidget {
  const ChooseLanguageScreen({super.key});

  @override
  ConsumerState<ChooseLanguageScreen> createState() =>
      _ChooseLanguageScreenState();
}

class _ChooseLanguageScreenState extends ConsumerState<ChooseLanguageScreen> {
  String? _selected;
  bool _saving = false;

  Future<void> _continue() async {
    final user = ref.read(authStateProvider).value;
    if (user == null || _selected == null) return;
    setState(() => _saving = true);
    try {
      await ref
          .read(profileRepositoryProvider)
          .updateSelection(user.uid, language: _selected);
      if (mounted) context.push('/choose-level');
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final canContinue = _selected != null && !_saving;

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
                        onTap: () => context.go(AppRoutes.start),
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
                        'Pick your language',
                        style: TextStyle(
                          fontSize: 26,
                          fontWeight: FontWeight.w900,
                          color: GameColors.title,
                          shadows: _outline,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                const Align(
                  alignment: Alignment.centerLeft,
                  child: Text(
                    'Step 1 of 2 · you can change it later',
                    style: TextStyle(
                      color: GameColors.ink,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                Expanded(
                  child: GridView.count(
                    crossAxisCount: 2,
                    mainAxisSpacing: 14,
                    crossAxisSpacing: 14,
                    childAspectRatio: 1.7,
                    children: [
                      for (final l in languageOptions)
                        _LanguageCard(
                          option: l,
                          selected: _selected == l.id,
                          onTap: () => setState(() => _selected = l.id),
                        ),
                    ],
                  ),
                ),
                const SizedBox(height: 8),
                Opacity(
                  opacity: canContinue ? 1 : 0.5,
                  child: ChunkyButton(
                    label: _saving ? 'Saving...' : 'Continue',
                    faceColor: GameColors.yellow,
                    edgeColor: GameColors.yellowEdge,
                    labelColor: GameColors.ink,
                    onPressed: () {
                      if (canContinue) _continue();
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

/// Dark outline around the yellow title, like the Farm Flip logo.
const _outline = [
  Shadow(color: GameColors.titleOutline, offset: Offset(-2, -2)),
  Shadow(color: GameColors.titleOutline, offset: Offset(2, -2)),
  Shadow(color: GameColors.titleOutline, offset: Offset(-2, 2)),
  Shadow(color: GameColors.titleOutline, offset: Offset(2, 2)),
  Shadow(color: GameColors.titleOutline, offset: Offset(0, 3)),
  Shadow(color: GameColors.titleOutline, offset: Offset(0, -3)),
  Shadow(color: GameColors.titleOutline, offset: Offset(3, 0)),
  Shadow(color: GameColors.titleOutline, offset: Offset(-3, 0)),
];

class _LanguageCard extends StatelessWidget {
  const _LanguageCard({
    required this.option,
    required this.selected,
    required this.onTap,
  });

  final LanguageOption option;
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
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(
                width: 50,
                height: 50,
                decoration: BoxDecoration(
                  color: GameColors.cream,
                  borderRadius: BorderRadius.circular(14),
                ),
                alignment: Alignment.center,
                child: Text(
                  option.short,
                  style: const TextStyle(
                    fontFamily: 'monospace',
                    fontWeight: FontWeight.w900,
                    color: GameColors.ink,
                  ),
                ),
              ),
              const SizedBox(height: 8),
              Text(
                option.name,
                style: const TextStyle(
                  fontWeight: FontWeight.w900,
                  color: GameColors.ink,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
