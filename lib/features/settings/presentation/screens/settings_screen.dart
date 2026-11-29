import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/game_panels.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../providers/settings_provider.dart';

class SettingsScreen extends ConsumerWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final settings = ref.watch(settingsProvider);
    final notifier = ref.read(settingsProvider.notifier);
    final user = ref.watch(authStateProvider).value;

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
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
                  const Expanded(child: GameRibbon('Settings')),
                  const SizedBox(width: 44),
                ],
              ),
              const SizedBox(height: 22),
              const _Section('Gameplay', GameTone.blue),
              _SwitchRow(
                title: 'Sound effects',
                subtitle: 'Taps, wins and level ups',
                icon: Icons.volume_up_rounded,
                tone: GameTone.blue,
                value: settings.sound,
                onChanged: notifier.setSound,
              ),
              _SwitchRow(
                title: 'Haptics',
                subtitle: 'Vibrate on answers',
                icon: Icons.vibration_rounded,
                tone: GameTone.purple,
                value: settings.haptics,
                onChanged: notifier.setHaptics,
              ),
              _SwitchRow(
                title: 'Dark mode',
                subtitle: 'Switch between dark and light',
                icon: Icons.dark_mode_rounded,
                tone: GameTone.orange,
                value: settings.darkMode,
                onChanged: notifier.setDarkMode,
              ),
              const SizedBox(height: 14),
              const _Section('Account', GameTone.green),
              _TapRow(
                title: 'Terms of service',
                icon: Icons.description_rounded,
                tone: GameTone.blue,
                trailing: Icons.chevron_right,
                onTap: () => context.push('/terms'),
              ),
              _TapRow(
                title: 'Privacy policy',
                icon: Icons.shield_rounded,
                tone: GameTone.purple,
                trailing: Icons.chevron_right,
                onTap: () => context.push('/privacy'),
              ),
              _TapRow(
                title: 'Log out',
                icon: Icons.logout_rounded,
                tone: GameTone.orange,
                trailing: Icons.logout,
                onTap: () => ref.read(authRepositoryProvider).signOut(),
              ),
              if (user != null && !user.isGuest)
                _TapRow(
                  title: 'Delete account',
                  subtitle: 'Erase all your data',
                  icon: Icons.delete_forever_rounded,
                  tone: GameTone.red,
                  trailing: Icons.chevron_right,
                  danger: true,
                  onTap: () => context.push('/delete-account'),
                ),
              const SizedBox(height: 120),
            ],
          ),
        ),
      ),
    );
  }
}

class _Section extends StatelessWidget {
  const _Section(this.text, this.tone);

  final String text;
  final GameTone tone;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(bottom: 14),
    child: GameRibbon(text.toUpperCase(), tone: tone),
  );
}

class _IconDot extends StatelessWidget {
  const _IconDot(this.icon, this.tone);

  final IconData icon;
  final GameTone tone;

  @override
  Widget build(BuildContext context) => Container(
    width: 42,
    height: 42,
    decoration: BoxDecoration(
      shape: BoxShape.circle,
      color: tone.face,
      border: Border.all(color: Colors.white, width: 3),
      boxShadow: [BoxShadow(color: tone.edge, offset: const Offset(0, 3))],
    ),
    child: Icon(icon, color: Colors.white, size: 22),
  );
}

class _RowBox extends StatelessWidget {
  const _RowBox({required this.child, this.danger = false});

  final Widget child;
  final bool danger;

  @override
  Widget build(BuildContext context) => Container(
    margin: const EdgeInsets.only(bottom: 12),
    decoration: BoxDecoration(
      color: danger
          ? const Color(0xFFFFE3E3)
          : Colors.white.withValues(alpha: 0.92),
      borderRadius: BorderRadius.circular(18),
      boxShadow: const [
        BoxShadow(color: Color(0x22000000), offset: Offset(0, 4)),
      ],
    ),
    child: Material(
      type: MaterialType.transparency,
      borderRadius: BorderRadius.circular(18),
      child: child,
    ),
  );
}

class _SwitchRow extends StatelessWidget {
  const _SwitchRow({
    required this.title,
    required this.subtitle,
    required this.icon,
    required this.tone,
    required this.value,
    required this.onChanged,
  });

  final String title;
  final String subtitle;
  final IconData icon;
  final GameTone tone;
  final bool value;
  final ValueChanged<bool> onChanged;

  @override
  Widget build(BuildContext context) => _RowBox(
    child: SwitchListTile(
      secondary: _IconDot(icon, tone),
      title: Text(
        title,
        style: const TextStyle(
          fontWeight: FontWeight.w800,
          color: GameColors.ink,
        ),
      ),
      subtitle: Text(
        subtitle,
        style: const TextStyle(color: GameColors.ink, fontSize: 12),
      ),
      value: value,
      activeTrackColor: GameTone.green.face,
      activeThumbColor: Colors.white,
      onChanged: onChanged,
    ),
  );
}

class _TapRow extends StatelessWidget {
  const _TapRow({
    required this.title,
    required this.icon,
    required this.tone,
    required this.trailing,
    required this.onTap,
    this.subtitle,
    this.danger = false,
  });

  final String title;
  final String? subtitle;
  final IconData icon;
  final GameTone tone;
  final IconData trailing;
  final VoidCallback onTap;
  final bool danger;

  @override
  Widget build(BuildContext context) {
    final color = danger ? const Color(0xFFC0392B) : GameColors.ink;
    return _RowBox(
      danger: danger,
      child: ListTile(
        onTap: onTap,
        leading: _IconDot(icon, tone),
        title: Text(
          title,
          style: TextStyle(fontWeight: FontWeight.w800, color: color),
        ),
        subtitle: subtitle == null
            ? null
            : Text(
                subtitle!,
                style: const TextStyle(color: GameColors.ink, fontSize: 12),
              ),
        trailing: Icon(trailing, color: color),
      ),
    );
  }
}
