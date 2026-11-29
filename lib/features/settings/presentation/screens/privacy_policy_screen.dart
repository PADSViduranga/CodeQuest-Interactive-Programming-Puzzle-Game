import 'package:flutter/material.dart';

import '../widgets/info_page.dart';

class PrivacyPolicyScreen extends StatelessWidget {
  const PrivacyPolicyScreen({super.key});

  static const _sections = [
    (
      'What we collect',
      'Your email, display name, game progress and anonymous play analytics.',
    ),
    (
      'How we use it',
      'To save your XP, power the leaderboard and improve our puzzles.',
    ),
    (
      'Your control',
      'You can edit your profile or delete your account and data at any time in Settings.',
    ),
    (
      'Security',
      'Answers are checked on our servers and are never stored on your device.',
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return const InfoPage(
      title: 'Privacy policy',
      sections: _sections,
      footer: 'Last updated 25 Nov 2026',
    );
  }
}
