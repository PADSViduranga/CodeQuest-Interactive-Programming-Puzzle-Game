import '../../../../core/widgets/splash_overlay.dart';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/error/failures.dart';
import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../../core/widgets/mito_logo.dart';
import '../providers/auth_provider.dart';

const _outline = [
  Shadow(offset: Offset(-2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(-2, 2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, 3), color: GameColors.titleOutline),
];

const _purple = Color(0xFF8E6BD9);
const _purpleEdge = Color(0xFF5E3FB0);

class LoginScreen extends ConsumerStatefulWidget {
  const LoginScreen({super.key});

  @override
  ConsumerState<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends ConsumerState<LoginScreen> {
  final _formKey = GlobalKey<FormState>();
  final _email = TextEditingController();
  final _password = TextEditingController();
  bool _loading = false;
  bool _obscure = true;
  String? _error;

  @override
  void dispose() {
    _email.dispose();
    _password.dispose();
    super.dispose();
  }

  Future<void> _run(Future<void> Function() action) async {
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      await action();
    } on AuthFailure catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _login() async {
    if (!_formKey.currentState!.validate()) return;
    await _run(
      () => ref
          .read(authRepositoryProvider)
          .signIn(email: _email.text.trim(), password: _password.text),
    );
  }

  Future<void> _guest() =>
      _run(() => ref.read(authRepositoryProvider).signInAsGuest());

  Widget _label(String text) => Padding(
    padding: const EdgeInsets.only(bottom: 6),
    child: Text(
      text.toUpperCase(),
      style: const TextStyle(
        fontSize: 11,
        fontWeight: FontWeight.w900,
        letterSpacing: 1.2,
        color: _purpleEdge,
      ),
    ),
  );

  InputDecoration _field(String hint, {Widget? suffix}) => InputDecoration(
    hintText: hint,
    hintStyle: const TextStyle(color: Color(0xFF9AA7B5)),
    suffixIcon: suffix,
    filled: true,
    fillColor: const Color(0xFFF3F7FB),
    border: OutlineInputBorder(
      borderRadius: BorderRadius.circular(14),
      borderSide: const BorderSide(color: Color(0xFFD5DEE8), width: 2),
    ),
    enabledBorder: OutlineInputBorder(
      borderRadius: BorderRadius.circular(14),
      borderSide: const BorderSide(color: Color(0xFFD5DEE8), width: 2),
    ),
    focusedBorder: OutlineInputBorder(
      borderRadius: BorderRadius.circular(14),
      borderSide: const BorderSide(color: _purple, width: 2.5),
    ),
  );

  @override
  Widget build(BuildContext context) {
    const inputStyle = TextStyle(
      color: GameColors.ink,
      fontWeight: FontWeight.w700,
    );
    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Center(
            child: SingleChildScrollView(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 400),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    const Center(child: MitoLogo(size: 88, animate: true)),
                    const SizedBox(height: 10),
                    const Text(
                      'CodeQuest',
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontSize: 38,
                        fontWeight: FontWeight.w900,
                        color: GameColors.title,
                        shadows: _outline,
                      ),
                    ),
                    const SizedBox(height: 4),
                    const Text(
                      'Solve puzzles. Level up your code.',
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontWeight: FontWeight.w700,
                        color: GameColors.ink,
                      ),
                    ),
                    const SizedBox(height: 20),
                    Container(
                      padding: const EdgeInsets.all(18),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(24),
                        boxShadow: const [
                          BoxShadow(
                            color: Color(0x33000000),
                            blurRadius: 12,
                            offset: Offset(0, 5),
                          ),
                        ],
                      ),
                      child: Form(
                        key: _formKey,
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          crossAxisAlignment: CrossAxisAlignment.stretch,
                          children: [
                            _label('Email'),
                            TextFormField(
                              controller: _email,
                              keyboardType: TextInputType.emailAddress,
                              style: inputStyle,
                              decoration: _field('you@example.com'),
                              validator: (v) => (v == null || !v.contains('@'))
                                  ? 'Enter a valid email'
                                  : null,
                            ),
                            const SizedBox(height: 14),
                            _label('Password'),
                            TextFormField(
                              controller: _password,
                              obscureText: _obscure,
                              style: inputStyle,
                              decoration: _field(
                                'Your password',
                                suffix: IconButton(
                                  icon: Icon(
                                    _obscure
                                        ? Icons.visibility_outlined
                                        : Icons.visibility_off_outlined,
                                    color: _purple,
                                    size: 20,
                                  ),
                                  onPressed: () =>
                                      setState(() => _obscure = !_obscure),
                                ),
                              ),
                              validator: (v) => (v == null || v.isEmpty)
                                  ? 'Enter your password'
                                  : null,
                            ),
                            Align(
                              alignment: Alignment.centerRight,
                              child: TextButton(
                                style: TextButton.styleFrom(
                                  foregroundColor: _purpleEdge,
                                ),
                                onPressed: _loading
                                    ? null
                                    : () => context.push('/reset-password'),
                                child: const Text('Forgot password?'),
                              ),
                            ),
                            if (_error != null) ...[
                              Container(
                                padding: const EdgeInsets.all(12),
                                decoration: BoxDecoration(
                                  color: const Color(0xFFFFE3E5),
                                  borderRadius: BorderRadius.circular(14),
                                  border: Border.all(
                                    color: const Color(0xFFE5484D),
                                    width: 2,
                                  ),
                                ),
                                child: Text(
                                  _error!,
                                  style: const TextStyle(
                                    color: Color(0xFFA82A30),
                                    fontSize: 13,
                                    fontWeight: FontWeight.w700,
                                  ),
                                ),
                              ),
                              const SizedBox(height: 12),
                            ],
                            ChunkyButton(
                              label: _loading ? 'Please wait...' : 'Log in',
                              faceColor: GameColors.yellow,
                              edgeColor: GameColors.yellowEdge,
                              labelColor: GameColors.ink,
                              onPressed: () {
                                runWithSplash(context, SplashKind.login, () {
                                  if (!_loading) _login();
                                });
                              },
                            ),
                            const SizedBox(height: 14),
                            const Row(
                              children: [
                                Expanded(child: Divider()),
                                Padding(
                                  padding: EdgeInsets.symmetric(horizontal: 12),
                                  child: Text(
                                    'or',
                                    style: TextStyle(
                                      color: Color(0xFF9AA7B5),
                                      fontSize: 12,
                                      fontWeight: FontWeight.w700,
                                    ),
                                  ),
                                ),
                                Expanded(child: Divider()),
                              ],
                            ),
                            const SizedBox(height: 14),
                            ChunkyButton(
                              label: 'Play as guest · 10 min',
                              faceColor: _purple,
                              edgeColor: _purpleEdge,
                              labelColor: Colors.white,
                              onPressed: () {
                                if (!_loading) _guest();
                              },
                            ),
                          ],
                        ),
                      ),
                    ),
                    const SizedBox(height: 14),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Text(
                          'New here?',
                          style: TextStyle(
                            color: GameColors.ink,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                        TextButton(
                          style: TextButton.styleFrom(
                            foregroundColor: _purpleEdge,
                          ),
                          onPressed: _loading
                              ? null
                              : () => runWithSplash(
                                  context,
                                  SplashKind.register,
                                  () => context.push('/register'),
                                ),
                          child: const Text(
                            'Create account',
                            style: TextStyle(fontWeight: FontWeight.w900),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
