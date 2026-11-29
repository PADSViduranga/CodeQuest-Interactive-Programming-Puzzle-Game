import 'dart:math' as math;

import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import 'mito_logo.dart';

enum SplashKind {
  map,
  daily,
  ranks,
  progress,
  profile,
  achievements,
  editProfile,
  settings,
  minigames,
  home,
  play,
  login,
  register,
  logout,
}

bool _splashActive = false;

/// Shows a full-screen splash for about two seconds. [action] runs halfway
/// through, while the splash still covers the screen, so the next page is
/// ready when the splash fades away.
void runWithSplash(BuildContext context, SplashKind kind, VoidCallback action) {
  if (_splashActive) return;
  final overlay = Overlay.maybeOf(context, rootOverlay: true);
  if (overlay == null) {
    action();
    return;
  }
  _splashActive = true;
  late OverlayEntry entry;
  entry = OverlayEntry(
    builder: (_) => _SplashView(
      kind: kind,
      onMid: action,
      onDone: () {
        entry.remove();
        _splashActive = false;
      },
    ),
  );
  overlay.insert(entry);
}

class _Info {
  const _Info(this.title, this.sub, this.icon, this.color);
  final String title;
  final String sub;
  final IconData icon;
  final Color color;
}

_Info _infoFor(SplashKind k) {
  switch (k) {
    case SplashKind.map:
      return const _Info(
        'Adventure Map',
        'Unrolling the map',
        Icons.map_rounded,
        Color(0xFF58B947),
      );
    case SplashKind.daily:
      return const _Info(
        'Daily Challenge',
        'Warming up your streak',
        Icons.local_fire_department_rounded,
        Color(0xFFFF9A3D),
      );
    case SplashKind.ranks:
      return const _Info(
        'Rankings',
        'Counting the points',
        Icons.emoji_events_rounded,
        Color(0xFFFF9A3D),
      );
    case SplashKind.progress:
      return const _Info(
        'Your Progress',
        'Drawing your chart',
        Icons.bar_chart_rounded,
        Color(0xFF3A9AD9),
      );
    case SplashKind.profile:
      return const _Info(
        'Your Profile',
        'Getting your badge ready',
        Icons.person_rounded,
        Color(0xFF8B66D9),
      );
    case SplashKind.achievements:
      return const _Info(
        'Achievements',
        'Polishing your trophies',
        Icons.emoji_events_rounded,
        Color(0xFFFF9A3D),
      );
    case SplashKind.editProfile:
      return const _Info(
        'Edit Profile',
        'Finding your pencil',
        Icons.edit_rounded,
        Color(0xFF3A9AD9),
      );
    case SplashKind.settings:
      return const _Info(
        'Settings',
        'Tightening the bolts',
        Icons.settings_rounded,
        Color(0xFF8B66D9),
      );
    case SplashKind.minigames:
      return const _Info(
        'Mini-games',
        'Loading the arcade',
        Icons.sports_esports_rounded,
        Color(0xFF8B66D9),
      );
    case SplashKind.home:
      return const _Info(
        'Home',
        'Heading back',
        Icons.home_rounded,
        Color(0xFFF5A300),
      );
    case SplashKind.play:
      return const _Info(
        'Get ready!',
        'Loading your game',
        Icons.play_arrow_rounded,
        Color(0xFFF5A300),
      );
    case SplashKind.login:
      return const _Info(
        'Log in',
        'Unlocking the gate',
        Icons.login_rounded,
        Color(0xFF3A9AD9),
      );
    case SplashKind.register:
      return const _Info(
        'Create account',
        'Setting up your seat',
        Icons.person_add_alt_1_rounded,
        Color(0xFF58B947),
      );
    case SplashKind.logout:
      return const _Info(
        'See you soon!',
        'Logging you out',
        Icons.logout_rounded,
        Color(0xFFE5484D),
      );
  }
}

class _SplashView extends StatefulWidget {
  const _SplashView({
    required this.kind,
    required this.onMid,
    required this.onDone,
  });

  final SplashKind kind;
  final VoidCallback onMid;
  final VoidCallback onDone;

  @override
  State<_SplashView> createState() => _SplashViewState();
}

class _SplashViewState extends State<_SplashView>
    with TickerProviderStateMixin {
  static const _brown = Color(0xFF4A2F00);

  late final AnimationController _c = AnimationController(
    vsync: this,
    duration: Duration(
      milliseconds: widget.kind == SplashKind.logout ? 2400 : 2000,
    ),
  );
  late final AnimationController _loop = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 900),
  )..repeat();

  bool _midDone = false;

  @override
  void initState() {
    super.initState();
    _c.addListener(() {
      if (!_midDone && _c.value >= 0.5) {
        _midDone = true;
        try {
          widget.onMid();
        } catch (e, s) {
          debugPrint('Splash action failed: $e\n$s');
        }
      }
    });
    _c.forward().whenComplete(() {
      if (!_midDone) {
        _midDone = true;
        try {
          widget.onMid();
        } catch (e, s) {
          debugPrint('Splash action failed: $e\n$s');
        }
      }
      widget.onDone();
    });
  }

  @override
  void dispose() {
    _c.dispose();
    _loop.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final info = _infoFor(widget.kind);
    final logout = widget.kind == SplashKind.logout;
    return Material(
      type: MaterialType.transparency,
      child: AnimatedBuilder(
        animation: Listenable.merge([_c, _loop]),
        builder: (context, _) {
          final t = _c.value;
          final fade =
              (math.min(1.0, t / 0.1) * (1 - ((t - 0.9) / 0.1).clamp(0.0, 1.0)))
                  .clamp(0.0, 1.0);
          final dots = '.' * (1 + (t * 8).floor() % 3);
          return Opacity(
            opacity: fade,
            child: Stack(
              children: [
                const Positioned.fill(child: _Sky()),
                SafeArea(
                  child: Center(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        SizedBox(
                          width: 300,
                          height: 240,
                          child: logout ? _doorScene(t) : _propScene(t, info),
                        ),
                        const SizedBox(height: 14),
                        Text(
                          info.title,
                          style: const TextStyle(
                            color: _brown,
                            fontSize: 32,
                            fontWeight: FontWeight.w900,
                            letterSpacing: 1,
                          ),
                        ),
                        const SizedBox(height: 6),
                        Text(
                          '${info.sub}$dots',
                          style: const TextStyle(
                            color: _brown,
                            fontSize: 15,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          );
        },
      ),
    );
  }

  Widget _propScene(double t, _Info info) {
    final pop = Curves.elasticOut.transform((t / 0.25).clamp(0.0, 1.0));
    final bob = math.sin(_loop.value * 2 * math.pi) * 5;
    return Stack(
      children: [
        const Positioned(
          left: 50,
          top: 30,
          child: MitoLogo(size: 140, animate: true),
        ),
        Positioned(
          right: 24,
          top: 24 + bob,
          child: Transform.scale(
            scale: pop,
            child: Container(
              width: 76,
              height: 76,
              decoration: BoxDecoration(
                color: info.color,
                shape: BoxShape.circle,
                border: Border.all(color: Colors.white, width: 5),
                boxShadow: const [
                  BoxShadow(
                    color: Color(0x44000000),
                    blurRadius: 0,
                    offset: Offset(0, 5),
                  ),
                ],
              ),
              child: Icon(info.icon, color: Colors.white, size: 40),
            ),
          ),
        ),
      ],
    );
  }

  // Mito walks into a door that swings open, then the door closes.
  Widget _doorScene(double t) {
    final open =
        Curves.easeOut.transform((t / 0.25).clamp(0.0, 1.0)) *
        (1 - Curves.easeIn.transform(((t - 0.85) / 0.15).clamp(0.0, 1.0)));
    final walk = Curves.easeInOut.transform(((t - 0.2) / 0.6).clamp(0.0, 1.0));
    final x = 6 + 170 * walk;
    final scale = 1 - 0.55 * walk;
    final opacity = 1 - ((t - 0.7) / 0.12).clamp(0.0, 1.0);
    final hop = (walk > 0 && walk < 1)
        ? math.sin(walk * math.pi * 6).abs() * 9
        : 0.0;

    const dark = Color(0xFF3B2410);
    return Stack(
      children: [
        Positioned(
          right: 40,
          top: 0,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
            decoration: BoxDecoration(
              color: const Color(0xFF2FA84F),
              borderRadius: BorderRadius.circular(6),
              border: Border.all(color: dark, width: 3),
            ),
            child: const Text(
              'EXIT',
              style: TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w900,
                fontSize: 13,
                letterSpacing: 2,
              ),
            ),
          ),
        ),
        Positioned(
          right: 20,
          top: 34,
          child: Container(
            width: 120,
            height: 196,
            decoration: BoxDecoration(
              color: dark,
              borderRadius: const BorderRadius.vertical(
                top: Radius.circular(18),
              ),
            ),
            padding: const EdgeInsets.fromLTRB(7, 7, 7, 0),
            child: Container(
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [Color(0xFFFFF7C2), Color(0xFFFFE066)],
                ),
                borderRadius: BorderRadius.vertical(top: Radius.circular(12)),
              ),
            ),
          ),
        ),
        Positioned(
          left: x,
          bottom: 4 + hop,
          child: Opacity(
            opacity: opacity,
            child: Transform.scale(
              scale: scale,
              alignment: Alignment.bottomCenter,
              child: const MitoLogo(size: 100),
            ),
          ),
        ),
        Positioned(
          right: 27,
          top: 41,
          child: Transform(
            alignment: Alignment.centerLeft,
            transform: Matrix4.identity()
              ..setEntry(3, 2, 0.0015)
              ..rotateY(-1.25 * open),
            child: Container(
              width: 106,
              height: 189,
              decoration: BoxDecoration(
                color: const Color(0xFF8B5A2B),
                borderRadius: const BorderRadius.vertical(
                  top: Radius.circular(12),
                ),
                border: Border.all(color: dark, width: 3),
              ),
              child: Stack(
                children: [
                  Positioned(
                    left: 14,
                    right: 14,
                    top: 16,
                    height: 62,
                    child: DecoratedBox(
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(6),
                        border: Border.all(
                          color: const Color(0xFF6B3F1A),
                          width: 3,
                        ),
                      ),
                    ),
                  ),
                  Positioned(
                    left: 14,
                    right: 14,
                    top: 94,
                    height: 62,
                    child: DecoratedBox(
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(6),
                        border: Border.all(
                          color: const Color(0xFF6B3F1A),
                          width: 3,
                        ),
                      ),
                    ),
                  ),
                  Positioned(
                    right: 8,
                    top: 90,
                    child: Container(
                      width: 12,
                      height: 12,
                      decoration: const BoxDecoration(
                        color: AppColors.yellow,
                        shape: BoxShape.circle,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ],
    );
  }
}

/// The sunny sky, sun, clouds and green hills shared by every splash.
class _Sky extends StatelessWidget {
  const _Sky();

  Widget _cloud(double scale) {
    const c = Color(0xE6FFFFFF);
    return SizedBox(
      width: 150 * scale,
      height: 60 * scale,
      child: Stack(
        children: [
          Positioned(
            left: 0,
            bottom: 0,
            child: Container(
              width: 150 * scale,
              height: 34 * scale,
              decoration: BoxDecoration(
                color: c,
                borderRadius: BorderRadius.circular(20 * scale),
              ),
            ),
          ),
          Positioned(
            left: 30 * scale,
            bottom: 12 * scale,
            child: Container(
              width: 50 * scale,
              height: 46 * scale,
              decoration: const BoxDecoration(color: c, shape: BoxShape.circle),
            ),
          ),
          Positioned(
            left: 70 * scale,
            bottom: 12 * scale,
            child: Container(
              width: 40 * scale,
              height: 36 * scale,
              decoration: const BoxDecoration(color: c, shape: BoxShape.circle),
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        Container(
          decoration: const BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: [Color(0xFF8FD3FF), Color(0xFFD4EEFF)],
            ),
          ),
        ),
        Positioned(
          top: 50,
          right: 56,
          child: Container(
            width: 64,
            height: 64,
            decoration: const BoxDecoration(
              color: AppColors.yellow,
              shape: BoxShape.circle,
              boxShadow: [
                BoxShadow(
                  color: Color(0x66FFD43B),
                  blurRadius: 30,
                  spreadRadius: 10,
                ),
              ],
            ),
          ),
        ),
        Positioned(top: 90, left: 40, child: _cloud(1.0)),
        Positioned(top: 170, right: 30, child: _cloud(0.7)),
        Positioned(
          left: -120,
          right: -120,
          bottom: -110,
          height: 300,
          child: Container(
            decoration: const BoxDecoration(
              color: Color(0xFF7CCB5B),
              borderRadius: BorderRadius.vertical(
                top: Radius.elliptical(700, 150),
              ),
            ),
          ),
        ),
        Positioned(
          left: -60,
          right: -200,
          bottom: -150,
          height: 280,
          child: Container(
            decoration: const BoxDecoration(
              color: Color(0xFF58B947),
              borderRadius: BorderRadius.vertical(
                top: Radius.elliptical(700, 130),
              ),
            ),
          ),
        ),
      ],
    );
  }
}
