import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_motion.dart';
import '../../../../core/widgets/game_panels.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../data/profile_edit_service.dart';
import '../widgets/avatar_circle.dart';

class EditProfileScreen extends ConsumerStatefulWidget {
  const EditProfileScreen({super.key});

  @override
  ConsumerState<EditProfileScreen> createState() => _EditProfileScreenState();
}

class _EditProfileScreenState extends ConsumerState<EditProfileScreen> {
  final _name = TextEditingController();
  String _avatar = 'mito_1';
  bool _loading = true;
  bool _saving = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _name.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    try {
      final p = await ref.read(profileEditServiceProvider).load();
      if (!mounted) return;
      setState(() {
        _name.text = p.displayName;
        _avatar = p.avatarId;
        _loading = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _loading = false;
        _error = 'Could not load your profile.';
      });
    }
  }

  Future<void> _save() async {
    final name = _name.text.trim();
    if (name.length < 2 || name.length > 20) {
      setState(() => _error = 'Pick a name between 2 and 20 characters.');
      return;
    }
    setState(() {
      _saving = true;
      _error = null;
    });
    try {
      await ref
          .read(profileEditServiceProvider)
          .save(displayName: name, avatarId: _avatar);
      if (mounted) context.pop();
    } catch (_) {
      if (mounted) {
        setState(() => _error = 'Could not save. Check your connection.');
      }
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: _loading
              ? const GameLoader()
              : ListView(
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
                        const Expanded(
                          child: GameRibbon(
                            'Edit profile',
                            tone: GameTone.blue,
                          ),
                        ),
                        const SizedBox(width: 44),
                      ],
                    ),
                    const SizedBox(height: 22),
                    Center(
                      child: Container(
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          border: Border.all(color: Colors.white, width: 4),
                          boxShadow: [
                            BoxShadow(
                              color: GameColors.yellow.withValues(alpha: 0.8),
                              blurRadius: 22,
                            ),
                          ],
                        ),
                        child: AvatarCircle(avatarId: _avatar, size: 104),
                      ),
                    ),
                    const SizedBox(height: 24),
                    const GameRibbon('Choose your Mito', tone: GameTone.purple),
                    const SizedBox(height: 14),
                    GameCard(
                      child: Wrap(
                        alignment: WrapAlignment.center,
                        spacing: 14,
                        runSpacing: 14,
                        children: [
                          for (final a in avatarOptions)
                            GestureDetector(
                              onTap: _saving
                                  ? null
                                  : () => setState(() => _avatar = a.id),
                              child: Opacity(
                                opacity: _avatar == a.id ? 1 : 0.55,
                                child: AvatarCircle(
                                  avatarId: a.id,
                                  size: 60,
                                  selected: _avatar == a.id,
                                ),
                              ),
                            ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 22),
                    TextField(
                      controller: _name,
                      enabled: !_saving,
                      maxLength: 20,
                      style: const TextStyle(
                        color: GameColors.ink,
                        fontWeight: FontWeight.w800,
                      ),
                      decoration: InputDecoration(
                        labelText: 'Display name',
                        labelStyle: const TextStyle(
                          color: GameColors.ink,
                          fontWeight: FontWeight.w700,
                        ),
                        counterStyle: const TextStyle(
                          color: GameColors.ink,
                          fontWeight: FontWeight.w700,
                        ),
                        filled: true,
                        fillColor: Colors.white.withValues(alpha: 0.95),
                        border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(16),
                          borderSide: const BorderSide(
                            color: GameColors.yellowEdge,
                            width: 2,
                          ),
                        ),
                        enabledBorder: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(16),
                          borderSide: const BorderSide(
                            color: GameColors.yellowEdge,
                            width: 2,
                          ),
                        ),
                        focusedBorder: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(16),
                          borderSide: BorderSide(
                            color: GameTone.purple.face,
                            width: 3,
                          ),
                        ),
                      ),
                    ),
                    if (_error != null) ...[
                      const SizedBox(height: 4),
                      Center(
                        child: Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 12,
                            vertical: 6,
                          ),
                          decoration: BoxDecoration(
                            color: const Color(0xFFFFE3E3),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Text(
                            _error!,
                            style: const TextStyle(
                              color: Color(0xFFC0392B),
                              fontWeight: FontWeight.w800,
                            ),
                          ),
                        ),
                      ),
                    ],
                    const SizedBox(height: 22),
                    ChunkyButton(
                      label: _saving ? 'Saving...' : 'Save',
                      faceColor: GameColors.yellow,
                      edgeColor: GameColors.yellowEdge,
                      labelColor: GameColors.ink,
                      onPressed: () {
                        if (!_saving) _save();
                      },
                    ),
                    const SizedBox(height: 120),
                  ],
                ),
        ),
      ),
    );
  }
}
