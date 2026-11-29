import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/router/app_routes.dart';
import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../auth/presentation/widgets/auth_style.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../domain/learning_options.dart';

const _faces = [
  Color(0xFF8E6BD9),
  Color(0xFFFF9F43),
  Color(0xFF2F9BD6),
  Color(0xFF5DB84A),
  Color(0xFFE5484D),
  Color(0xFFFF79C6),
];
const _edges = [
  Color(0xFF5E3FB0),
  Color(0xFFD9761A),
  Color(0xFF1E6FA0),
  Color(0xFF3F8A2F),
  Color(0xFFA82A30),
  Color(0xFFC24A94),
];
const _ringGreen = Color(0xFF5DB84A);
const _ringGreenEdge = Color(0xFF3F8A2F);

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
          child: Column(
            children: [
              AuthTopBar(
                title: 'Pick your language',
                onBack: () => context.go(AppRoutes.start),
              ),
              const Padding(
                padding: EdgeInsets.fromLTRB(20, 10, 20, 0),
                child: Align(
                  alignment: Alignment.centerLeft,
                  child: Text(
                    'Step 1 of 2 · you can change it later',
                    style: TextStyle(
                      color: GameColors.ink,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ),
              ),
              Expanded(
                child: GridView.count(
                  crossAxisCount: 2,
                  mainAxisSpacing: 14,
                  crossAxisSpacing: 14,
                  childAspectRatio: 1.25,
                  padding: const EdgeInsets.fromLTRB(20, 14, 20, 16),
                  children: [
                    for (var i = 0; i < languageOptions.length; i++)
                      _LanguageCard(
                        option: languageOptions[i],
                        face: _faces[i % _faces.length],
                        edge: _edges[i % _edges.length],
                        selected: _selected == languageOptions[i].id,
                        onTap: () =>
                            setState(() => _selected = languageOptions[i].id),
                      ),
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
                  label: _saving ? 'Saving...' : 'Continue',
                  faceColor: canContinue
                      ? GameColors.yellow
                      : const Color(0xFFD5DEE8),
                  edgeColor: canContinue
                      ? GameColors.yellowEdge
                      : const Color(0xFFB7C4D2),
                  labelColor: canContinue
                      ? GameColors.ink
                      : const Color(0xFF8FA3B8),
                  onPressed: () {
                    if (canContinue) _continue();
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

class _LanguageCard extends StatelessWidget {
  const _LanguageCard({
    required this.option,
    required this.face,
    required this.edge,
    required this.selected,
    required this.onTap,
  });

  final LanguageOption option;
  final Color face;
  final Color edge;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Stack(
        children: [
          Positioned.fill(
            child: Container(
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(20),
                border: selected
                    ? Border.all(color: _ringGreen, width: 4)
                    : null,
                boxShadow: [
                  BoxShadow(
                    color: selected ? _ringGreenEdge : edge,
                    offset: const Offset(0, 5),
                  ),
                ],
              ),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Container(
                    width: 56,
                    height: 56,
                    alignment: Alignment.center,
                    decoration: BoxDecoration(
                      color: face,
                      shape: BoxShape.circle,
                      border: Border.all(color: Colors.white, width: 3),
                      boxShadow: [
                        BoxShadow(color: edge, offset: const Offset(0, 3)),
                      ],
                    ),
                    child: Text(
                      option.short,
                      style: const TextStyle(
                        fontFamily: 'monospace',
                        fontWeight: FontWeight.w900,
                        fontSize: 16,
                        color: Colors.white,
                      ),
                    ),
                  ),
                  const SizedBox(height: 10),
                  Text(
                    option.name,
                    style: const TextStyle(
                      fontWeight: FontWeight.w900,
                      fontSize: 15,
                      color: GameColors.ink,
                    ),
                  ),
                ],
              ),
            ),
          ),
          if (selected)
            const Positioned(
              top: 8,
              right: 8,
              child: Icon(
                Icons.check_circle_rounded,
                color: _ringGreen,
                size: 26,
              ),
            ),
        ],
      ),
    );
  }
}
