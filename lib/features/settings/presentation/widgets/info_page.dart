import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/game_scene.dart';
import '../../../auth/presentation/widgets/auth_style.dart';

const _badgeColors = [
  Color(0xFF8E6BD9),
  Color(0xFFFF9F43),
  Color(0xFF2F9BD6),
  Color(0xFF5DB84A),
  Color(0xFFE5484D),
  Color(0xFFFF79C6),
];

/// A game-style page made of white section cards, used for Terms and Privacy.
class InfoPage extends StatelessWidget {
  const InfoPage({
    super.key,
    required this.title,
    required this.sections,
    this.footer,
  });

  final String title;
  final List<(String, String)> sections;
  final String? footer;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Column(
            children: [
              AuthTopBar(title: title, onBack: () => context.pop()),
              Expanded(
                child: Center(
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 520),
                    child: ListView(
                      padding: const EdgeInsets.all(20),
                      children: [
                        for (var i = 0; i < sections.length; i++)
                          Padding(
                            padding: const EdgeInsets.only(bottom: 12),
                            child: AuthCard(
                              child: Row(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Container(
                                    width: 36,
                                    height: 36,
                                    alignment: Alignment.center,
                                    decoration: BoxDecoration(
                                      color:
                                          _badgeColors[i % _badgeColors.length],
                                      shape: BoxShape.circle,
                                      border: Border.all(
                                        color: Colors.white,
                                        width: 2.5,
                                      ),
                                    ),
                                    child: Text(
                                      '${i + 1}',
                                      style: const TextStyle(
                                        color: Colors.white,
                                        fontWeight: FontWeight.w900,
                                      ),
                                    ),
                                  ),
                                  const SizedBox(width: 14),
                                  Expanded(
                                    child: Column(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          sections[i].$1,
                                          style: const TextStyle(
                                            fontSize: 16,
                                            fontWeight: FontWeight.w900,
                                            color: GameColors.ink,
                                          ),
                                        ),
                                        const SizedBox(height: 6),
                                        Text(
                                          sections[i].$2,
                                          style: const TextStyle(
                                            height: 1.45,
                                            color: Color(0xFF5B6B7B),
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        if (footer != null)
                          Center(
                            child: Text(
                              footer!,
                              style: const TextStyle(
                                color: GameColors.ink,
                                fontSize: 12,
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
