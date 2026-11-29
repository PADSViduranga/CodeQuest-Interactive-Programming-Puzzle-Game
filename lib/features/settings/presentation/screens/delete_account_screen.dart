import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/error/failures.dart';
import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../auth/presentation/widgets/auth_style.dart';
import '../../../profile/presentation/providers/profile_provider.dart';

const _red = Color(0xFFE5484D);
const _redEdge = Color(0xFFA82A30);

class DeleteAccountScreen extends ConsumerStatefulWidget {
  const DeleteAccountScreen({super.key});

  @override
  ConsumerState<DeleteAccountScreen> createState() =>
      _DeleteAccountScreenState();
}

class _DeleteAccountScreenState extends ConsumerState<DeleteAccountScreen> {
  final _formKey = GlobalKey<FormState>();
  final _password = TextEditingController();
  bool _understood = false;
  bool _loading = false;
  String? _error;

  @override
  void dispose() {
    _password.dispose();
    super.dispose();
  }

  Future<void> _delete() async {
    if (!_formKey.currentState!.validate()) return;
    if (!_understood) {
      setState(() => _error = 'Please confirm that you understand.');
      return;
    }
    final user = ref.read(authStateProvider).value;
    if (user == null) return;

    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final auth = ref.read(authRepositoryProvider);
      await auth.reauthenticate(_password.text);
      await ref.read(profileRepositoryProvider).deleteProfile(user.uid);
      await auth.deleteAccount();
      // The router sends the player to the login screen automatically.
    } on AuthFailure catch (e) {
      if (mounted) setState(() => _error = e.message);
    } catch (_) {
      if (mounted) {
        setState(() => _error = 'Could not delete the account. Try again.');
      }
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Column(
            children: [
              AuthTopBar(title: 'Delete account', onBack: () => context.pop()),
              Expanded(
                child: Center(
                  child: SingleChildScrollView(
                    padding: const EdgeInsets.fromLTRB(20, 14, 20, 24),
                    child: ConstrainedBox(
                      constraints: const BoxConstraints(maxWidth: 400),
                      child: AuthCard(
                        child: Form(
                          key: _formKey,
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.stretch,
                            children: [
                              Center(
                                child: Container(
                                  width: 78,
                                  height: 78,
                                  decoration: BoxDecoration(
                                    shape: BoxShape.circle,
                                    color: _red,
                                    border: Border.all(
                                      color: Colors.white,
                                      width: 4,
                                    ),
                                    boxShadow: const [
                                      BoxShadow(
                                        color: _redEdge,
                                        offset: Offset(0, 4),
                                      ),
                                    ],
                                  ),
                                  child: const Icon(
                                    Icons.warning_amber_rounded,
                                    size: 38,
                                    color: Colors.white,
                                  ),
                                ),
                              ),
                              const SizedBox(height: 16),
                              const Text(
                                'Delete your account?',
                                textAlign: TextAlign.center,
                                style: TextStyle(
                                  fontSize: 22,
                                  fontWeight: FontWeight.w900,
                                  color: GameColors.ink,
                                ),
                              ),
                              const SizedBox(height: 8),
                              const Text(
                                'This permanently removes your XP, streak, badges and progress. It cannot be undone.',
                                textAlign: TextAlign.center,
                                style: TextStyle(
                                  color: Color(0xFF5B6B7B),
                                  fontWeight: FontWeight.w700,
                                ),
                              ),
                              const SizedBox(height: 20),
                              TextFormField(
                                controller: _password,
                                obscureText: true,
                                style: authInputStyle,
                                decoration: authField('Confirm your password'),
                                validator: (v) => (v == null || v.isEmpty)
                                    ? 'Enter your password'
                                    : null,
                              ),
                              const SizedBox(height: 8),
                              CheckboxListTile(
                                contentPadding: EdgeInsets.zero,
                                controlAffinity:
                                    ListTileControlAffinity.leading,
                                value: _understood,
                                activeColor: _red,
                                side: const BorderSide(color: _red, width: 2),
                                onChanged: (v) =>
                                    setState(() => _understood = v ?? false),
                                title: const Text(
                                  'I understand this is permanent',
                                  style: TextStyle(
                                    color: GameColors.ink,
                                    fontWeight: FontWeight.w700,
                                  ),
                                ),
                              ),
                              if (_error != null) ...[
                                AuthMessage(_error!),
                                const SizedBox(height: 12),
                              ],
                              ChunkyButton(
                                label: _loading
                                    ? 'Deleting...'
                                    : 'Delete my account',
                                faceColor: _red,
                                edgeColor: _redEdge,
                                labelColor: Colors.white,
                                onPressed: () {
                                  if (!_loading) _delete();
                                },
                              ),
                              const SizedBox(height: 12),
                              ChunkyButton(
                                label: 'Keep my account',
                                faceColor: GameColors.yellow,
                                edgeColor: GameColors.yellowEdge,
                                labelColor: GameColors.ink,
                                onPressed: () {
                                  if (!_loading) context.pop();
                                },
                              ),
                            ],
                          ),
                        ),
                      ),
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
