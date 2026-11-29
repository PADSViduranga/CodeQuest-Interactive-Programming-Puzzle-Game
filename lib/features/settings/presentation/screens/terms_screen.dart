import 'package:flutter/material.dart';

import '../widgets/info_page.dart';

class TermsScreen extends StatelessWidget {
  const TermsScreen({super.key});

  static const _sections = [
    (
      'Using CodeQuest',
      'CodeQuest is a learning game. Use it to practise coding and have fun. Do not try to break the app or the servers.',
    ),
    (
      'Your account',
      'Keep your password private. You are responsible for what happens on your account. Guest play is limited to 10 minutes at a time.',
    ),
    (
      'Fair play',
      'Answers are checked on our servers. Cheating, cloning the answer list or using bots to climb the leaderboard can get an account removed.',
    ),
    (
      'Progress and points',
      'XP, levels and badges are kept on our servers. They have no money value and can change if a puzzle is fixed or removed.',
    ),
    (
      'Deleting your data',
      'You can delete your account and all your data at any time from Settings. This cannot be undone.',
    ),
    (
      'Changes',
      'We may update these terms as the app grows. Using the app after a change means you accept it.',
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return const InfoPage(title: 'Terms of service', sections: _sections);
  }
}
