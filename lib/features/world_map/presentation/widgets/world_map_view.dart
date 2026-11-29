import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_motion.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../domain/stage.dart';
import '../providers/world_provider.dart';

class WorldMapView extends ConsumerWidget {
  const WorldMapView({super.key, required this.totalXp});

  final int totalXp;

  static const _offsets = [0.0, -0.55, 0.0, 0.55];
  static const _itemHeight = 128.0;
  static const _nodeWidth = 96.0;
  static const _circleCenterY = 50.0;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final stages = ref.watch(stagesProvider).value;
    if (stages == null) {
      return const GameLoader();
    }
    return LayoutBuilder(
      builder: (context, c) {
        final w = c.maxWidth;
        final centers = [
          for (var i = 0; i < stages.length; i++)
            Offset(
              w / 2 + _offsets[i % _offsets.length] * (w - _nodeWidth) / 2,
              i * _itemHeight + _circleCenterY,
            ),
        ];
        final reached = [
          for (var i = 0; i < stages.length - 1; i++)
            stageStateFor(totalXp, stages, i + 1) != StageState.locked,
        ];
        return SingleChildScrollView(
          padding: const EdgeInsets.only(top: 8, bottom: 24),
          child: SizedBox(
            height: stages.length * _itemHeight,
            child: Stack(
              children: [
                Positioned.fill(
                  child: CustomPaint(painter: _PathPainter(centers, reached)),
                ),
                for (var i = 0; i < stages.length; i++)
                  Positioned(
                    left: centers[i].dx - _nodeWidth / 2,
                    top: i * _itemHeight + 12,
                    width: _nodeWidth,
                    child: _StageNode(
                      stage: stages[i],
                      state: stageStateFor(totalXp, stages, i),
                      onTap: () => _openStage(
                        context,
                        stages[i],
                        stageStateFor(totalXp, stages, i),
                      ),
                    ),
                  ),
              ],
            ),
          ),
        );
      },
    );
  }

  void _openStage(BuildContext context, Stage stage, StageState state) {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: GameColors.cream,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (sheetContext) => Padding(
        padding: const EdgeInsets.fromLTRB(24, 20, 24, 28),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              stage.isBoss ? 'BOSS STAGE' : 'STAGE',
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w800,
                letterSpacing: 1.2,
                color: stage.isBoss
                    ? const Color(0xFFD9412F)
                    : GameColors.titleOutline,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              stage.title,
              style: const TextStyle(
                fontSize: 24,
                fontWeight: FontWeight.w900,
                color: GameColors.ink,
              ),
            ),
            const SizedBox(height: 4),
            Text(stage.subtitle, style: const TextStyle(color: GameColors.ink)),
            const SizedBox(height: 20),
            if (state == StageState.locked)
              Text(
                'Earn ${stage.unlockXp - totalXp} more XP to unlock this stage.',
                style: const TextStyle(
                  color: Color(0xFF9A6B00),
                  fontWeight: FontWeight.w700,
                ),
              )
            else ...[
              ChunkyButton(
                label: 'Read lesson',
                faceColor: Colors.white,
                edgeColor: const Color(0xFFE6D9AE),
                labelColor: GameColors.ink,
                onPressed: () {
                  Navigator.of(sheetContext).pop();
                  context.push('/lesson/${stage.id}');
                },
              ),
              const SizedBox(height: 12),
              ChunkyButton(
                label: 'Start stage',
                faceColor: GameColors.yellow,
                edgeColor: GameColors.yellowEdge,
                labelColor: GameColors.ink,
                onPressed: () {
                  Navigator.of(sheetContext).pop();
                  context.push('/play/${stage.id}');
                },
              ),
              if (kDebugMode)
                TextButton(
                  onPressed: () {
                    Navigator.of(sheetContext).pop();
                    context.push(_previewRewards());
                  },
                  child: const Text(
                    'Preview rewards (debug)',
                    style: TextStyle(color: GameColors.ink),
                  ),
                ),
            ],
          ],
        ),
      ),
    );
  }
}

/// Dotted winding path between the stage circles: green up to the stage you
/// have reached, grey beyond it.
class _PathPainter extends CustomPainter {
  const _PathPainter(this.centers, this.reached);

  final List<Offset> centers;
  final List<bool> reached;

  @override
  void paint(Canvas canvas, Size size) {
    for (var i = 0; i < centers.length - 1; i++) {
      final a = centers[i];
      final b = centers[i + 1];
      final midY = (a.dy + b.dy) / 2;
      final path = Path()
        ..moveTo(a.dx, a.dy)
        ..cubicTo(a.dx, midY, b.dx, midY, b.dx, b.dy);
      final paint = Paint()
        ..style = PaintingStyle.stroke
        ..strokeCap = StrokeCap.round
        ..strokeWidth = 7
        ..color = reached[i]
            ? const Color(0xFF5DB84A)
            : const Color(0xFFB7C7D6);
      for (final m in path.computeMetrics()) {
        for (var d = 0.0; d < m.length; d += 15) {
          canvas.drawPath(m.extractPath(d, d + 0.1), paint);
        }
      }
    }
  }

  @override
  bool shouldRepaint(_PathPainter old) => true;
}

class _StageNode extends StatelessWidget {
  const _StageNode({
    required this.stage,
    required this.state,
    required this.onTap,
  });

  final Stage stage;
  final StageState state;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final Color face;
    final Color edge;
    final IconData icon;
    switch (state) {
      case StageState.done:
        face = const Color(0xFF5DB84A);
        edge = const Color(0xFF3F8A2F);
        icon = Icons.check_rounded;
      case StageState.current:
        face = stage.isBoss ? const Color(0xFFD9412F) : GameColors.yellow;
        edge = stage.isBoss ? const Color(0xFF8E2A1E) : GameColors.yellowEdge;
        icon = stage.isBoss
            ? Icons.local_fire_department_rounded
            : Icons.play_arrow_rounded;
      case StageState.locked:
        face = const Color(0xFFB7C7D6);
        edge = const Color(0xFF8FA3B8);
        icon = Icons.lock_rounded;
    }
    final isCurrent = state == StageState.current;
    final size = isCurrent ? 76.0 : 64.0;
    final iconColor = (isCurrent && !stage.isBoss)
        ? GameColors.ink
        : Colors.white;

    return GestureDetector(
      onTap: onTap,
      behavior: HitTestBehavior.opaque,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          SizedBox(
            height: 76,
            child: Center(
              child: Container(
                width: size,
                height: size,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: face,
                  border: Border.all(
                    color: Colors.white,
                    width: isCurrent ? 4 : 3,
                  ),
                  boxShadow: [
                    BoxShadow(color: edge, offset: const Offset(0, 5)),
                    if (isCurrent)
                      BoxShadow(
                        color: face.withValues(alpha: 0.6),
                        blurRadius: 24,
                      ),
                  ],
                ),
                child: Icon(icon, size: isCurrent ? 38 : 30, color: iconColor),
              ),
            ),
          ),
          const SizedBox(height: 6),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.9),
              borderRadius: BorderRadius.circular(10),
            ),
            child: Text(
              stage.title,
              textAlign: TextAlign.center,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w800,
                color: state == StageState.locked
                    ? const Color(0xFF6F8398)
                    : GameColors.ink,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Debug helper: opens stage complete, then level up, then a badge.
String _previewRewards() {
  final badge = Uri(
    path: '/badge',
    queryParameters: {'name': 'On Fire', 'desc': 'Play 7 days in a row.'},
  ).toString();
  final level = Uri(
    path: '/level-up',
    queryParameters: {'level': '2', 'next': badge},
  ).toString();
  return Uri(
    path: '/stage-complete',
    queryParameters: {
      'stars': '3',
      'xp': '60',
      'accuracy': '83',
      'combo': '4',
      'next': level,
    },
  ).toString();
}
