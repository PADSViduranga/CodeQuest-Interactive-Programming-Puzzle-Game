import 'package:flutter/material.dart';

import '../../../../core/theme/app_colors.dart';
import '../../domain/levels.dart';

/// The player's level and how far they are toward the next one.
class LevelBar extends StatelessWidget {
  const LevelBar({super.key, required this.totalXp});

  final int totalXp;

  @override
  Widget build(BuildContext context) {
    final p = levelProgressFor(totalXp);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'LEVEL ${p.level}',
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w800,
                letterSpacing: 1.4,
                color: AppColors.textSecondary,
              ),
            ),
            Text(
              p.xpForNext == 0
                  ? 'Max level'
                  : '${groupThousands(p.xpIntoLevel)} / ${groupThousands(p.xpForNext)} XP',
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w700,
                color: AppColors.textSecondary,
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: LinearProgressIndicator(
            value: p.fraction,
            minHeight: 10,
            backgroundColor: AppColors.border,
            color: AppColors.primary,
          ),
        ),
      ],
    );
  }
}

/// 1000 -> "1,000".
String groupThousands(int n) =>
    n.toString().replaceAllMapped(RegExp(r'\B(?=(\d{3})+(?!\d))'), (_) => ',');
