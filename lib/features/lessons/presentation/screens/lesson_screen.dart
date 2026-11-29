import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_motion.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../auth/presentation/widgets/auth_style.dart';
import '../../../world_map/presentation/providers/world_provider.dart';

const _grey = Color(0xFF5B6B7B);

class LessonScreen extends ConsumerWidget {
  const LessonScreen({super.key, required this.stageId});

  final String stageId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final lessonAsync = ref.watch(lessonProvider(stageId));
    final lesson = lessonAsync.value;

    Widget body;
    if (lessonAsync.isLoading) {
      body = Center(child: GameLoader());
    } else if (lesson == null) {
      body = Center(
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 12),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(20),
          ),
          child: const Text(
            'This lesson is not ready yet.',
            style: TextStyle(
              color: GameColors.ink,
              fontWeight: FontWeight.w800,
            ),
          ),
        ),
      );
    } else {
      body = ListView(
        padding: const EdgeInsets.fromLTRB(20, 14, 20, 24),
        children: [
          AuthCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  lesson.title,
                  style: const TextStyle(
                    fontSize: 26,
                    fontWeight: FontWeight.w900,
                    color: GameColors.ink,
                  ),
                ),
                const SizedBox(height: 10),
                Text(
                  lesson.explanation,
                  style: const TextStyle(
                    fontSize: 15,
                    height: 1.55,
                    fontWeight: FontWeight.w600,
                    color: _grey,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          _CodeBox(lines: lesson.example),
          const SizedBox(height: 12),
          _OutputBox(lines: lesson.output),
          const SizedBox(height: 12),
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: GameColors.cream,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: GameColors.yellow, width: 3),
            ),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Icon(
                  Icons.lightbulb_outline,
                  color: Color(0xFFD9761A),
                  size: 22,
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    lesson.tip,
                    style: const TextStyle(
                      color: GameColors.ink,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),
          ChunkyButton(
            label: 'Got it',
            faceColor: GameColors.yellow,
            edgeColor: GameColors.yellowEdge,
            labelColor: GameColors.ink,
            onPressed: () => context.pop(),
          ),
        ],
      );
    }

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Column(
            children: [
              AuthTopBar(title: 'Lesson', onBack: () => context.pop()),
              Expanded(
                child: Center(
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 560),
                    child: body,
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

class _CodeBox extends StatelessWidget {
  const _CodeBox({required this.lines});

  final List<String> lines;

  @override
  Widget build(BuildContext context) => Container(
    width: double.infinity,
    decoration: BoxDecoration(
      color: const Color(0xFF1E2A3A),
      borderRadius: BorderRadius.circular(18),
      border: Border.all(color: Colors.white, width: 3),
      boxShadow: const [
        BoxShadow(
          color: Color(0x33000000),
          blurRadius: 10,
          offset: Offset(0, 4),
        ),
      ],
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
          decoration: const BoxDecoration(
            color: Color(0xFF16202D),
            borderRadius: BorderRadius.vertical(top: Radius.circular(15)),
          ),
          child: const Row(
            children: [
              CircleAvatar(radius: 5, backgroundColor: Color(0xFFFF5F56)),
              SizedBox(width: 6),
              CircleAvatar(radius: 5, backgroundColor: Color(0xFFFFBD2E)),
              SizedBox(width: 6),
              CircleAvatar(radius: 5, backgroundColor: Color(0xFF27C93F)),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              for (var i = 0; i < lines.length; i++)
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    SizedBox(
                      width: 22,
                      child: Text(
                        '${i + 1}',
                        style: const TextStyle(
                          fontFamily: 'monospace',
                          fontSize: 12,
                          height: 1.7,
                          color: Color(0xFF6272A4),
                        ),
                      ),
                    ),
                    Expanded(
                      child: Text(
                        lines[i],
                        style: const TextStyle(
                          fontFamily: 'monospace',
                          fontSize: 13,
                          height: 1.7,
                          color: Color(0xFFF1FA8C),
                        ),
                      ),
                    ),
                  ],
                ),
            ],
          ),
        ),
      ],
    ),
  );
}

class _OutputBox extends StatelessWidget {
  const _OutputBox({required this.lines});

  final List<String> lines;

  @override
  Widget build(BuildContext context) => Container(
    width: double.infinity,
    padding: const EdgeInsets.all(14),
    decoration: BoxDecoration(
      color: const Color(0xFFE3F7DE),
      borderRadius: BorderRadius.circular(18),
      border: Border.all(color: const Color(0xFF5DB84A), width: 3),
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'OUTPUT',
          style: TextStyle(
            fontSize: 11,
            fontWeight: FontWeight.w900,
            letterSpacing: 1.2,
            color: Color(0xFF3F8A2F),
          ),
        ),
        const SizedBox(height: 6),
        for (final l in lines)
          Text(
            l,
            style: const TextStyle(
              fontFamily: 'monospace',
              fontSize: 13,
              height: 1.6,
              color: GameColors.ink,
              fontWeight: FontWeight.w700,
            ),
          ),
      ],
    ),
  );
}
