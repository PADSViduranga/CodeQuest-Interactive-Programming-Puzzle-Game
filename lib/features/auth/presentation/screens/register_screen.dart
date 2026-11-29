import '../../../../core/widgets/splash_overlay.dart';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/error/failures.dart';
import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_scene.dart';
import '../providers/auth_provider.dart';
import '../widgets/auth_style.dart';

class RegisterScreen extends ConsumerStatefulWidget {
  const RegisterScreen({super.key});

  @override
  ConsumerState<RegisterScreen> createState() => _RegisterScreenState();
}

class _RegisterScreenState extends ConsumerState<RegisterScreen> {
  final _formKey = GlobalKey<FormState>();
  final _name = TextEditingController();
  final _email = TextEditingController();
  final _password = TextEditingController();
  final _confirm = TextEditingController();
  bool _obscure = true;
  bool _agreed = false;
  bool _loading = false;
  String? _error;

  @override
  void dispose() {
    _name.dispose();
    _email.dispose();
    _password.dispose();
    _confirm.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) return;
    if (!_agreed) {
      setState(() => _error = 'Please accept the Terms and Privacy Policy.');
      return;
    }
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      await ref
          .read(authRepositoryProvider)
          .register(
            displayName: _name.text.trim(),
            email: _email.text.trim(),
            password: _password.text,
          );
    } on AuthFailure catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final link = TextButton.styleFrom(foregroundColor: authPurpleEdge);
    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Column(
            children: [
              AuthTopBar(title: 'Create account', onBack: () => context.pop()),
              Expanded(
                child: Center(
                  child: SingleChildScrollView(
                    padding: const EdgeInsets.fromLTRB(20, 14, 20, 24),
                    child: ConstrainedBox(
                      constraints: const BoxConstraints(maxWidth: 400),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          const Text(
                            'Save your progress and join the ranks',
                            textAlign: TextAlign.center,
                            style: TextStyle(
                              fontWeight: FontWeight.w700,
                              color: GameColors.ink,
                            ),
                          ),
                          const SizedBox(height: 14),
                          AuthCard(
                            child: Form(
                              key: _formKey,
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.stretch,
                                children: [
                                  const AuthLabel('Display name'),
                                  TextFormField(
                                    controller: _name,
                                    style: authInputStyle,
                                    decoration: authField('Your name'),
                                    validator: (v) =>
                                        (v == null || v.trim().length < 2)
                                        ? 'Enter at least 2 characters'
                                        : null,
                                  ),
                                  const SizedBox(height: 14),
                                  const AuthLabel('Email'),
                                  TextFormField(
                                    controller: _email,
                                    keyboardType: TextInputType.emailAddress,
                                    style: authInputStyle,
                                    decoration: authField('you@example.com'),
                                    validator: (v) =>
                                        (v == null || !v.contains('@'))
                                        ? 'Enter a valid email'
                                        : null,
                                  ),
                                  const SizedBox(height: 14),
                                  const AuthLabel('Password'),
                                  TextFormField(
                                    controller: _password,
                                    obscureText: _obscure,
                                    style: authInputStyle,
                                    decoration: authField(
                                      'At least 8 characters',
                                      suffix: IconButton(
                                        icon: Icon(
                                          _obscure
                                              ? Icons.visibility_outlined
                                              : Icons.visibility_off_outlined,
                                          color: authPurple,
                                          size: 20,
                                        ),
                                        onPressed: () => setState(
                                          () => _obscure = !_obscure,
                                        ),
                                      ),
                                    ),
                                    validator: (v) =>
                                        (v == null || v.length < 8)
                                        ? 'At least 8 characters'
                                        : null,
                                  ),
                                  const SizedBox(height: 14),
                                  const AuthLabel('Confirm password'),
                                  TextFormField(
                                    controller: _confirm,
                                    obscureText: _obscure,
                                    style: authInputStyle,
                                    decoration: authField('Repeat password'),
                                    validator: (v) => v != _password.text
                                        ? 'Passwords do not match'
                                        : null,
                                  ),
                                  const SizedBox(height: 12),
                                  CheckboxListTile(
                                    contentPadding: EdgeInsets.zero,
                                    controlAffinity:
                                        ListTileControlAffinity.leading,
                                    value: _agreed,
                                    activeColor: authPurple,
                                    side: const BorderSide(
                                      color: authPurple,
                                      width: 2,
                                    ),
                                    onChanged: (v) =>
                                        setState(() => _agreed = v ?? false),
                                    title: const Text(
                                      'I agree to the Terms and Privacy Policy',
                                      style: TextStyle(
                                        fontSize: 13,
                                        fontWeight: FontWeight.w700,
                                        color: GameColors.ink,
                                      ),
                                    ),
                                  ),
                                  Align(
                                    alignment: Alignment.centerLeft,
                                    child: Wrap(
                                      children: [
                                        TextButton(
                                          style: link,
                                          onPressed: () =>
                                              context.push('/terms'),
                                          child: const Text('Read Terms'),
                                        ),
                                        TextButton(
                                          style: link,
                                          onPressed: () =>
                                              context.push('/privacy'),
                                          child: const Text(
                                            'Read Privacy Policy',
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                  if (_error != null) ...[
                                    AuthMessage(_error!),
                                    const SizedBox(height: 12),
                                  ],
                                  ChunkyButton(
                                    label: _loading
                                        ? 'Please wait...'
                                        : 'Create account',
                                    faceColor: GameColors.yellow,
                                    edgeColor: GameColors.yellowEdge,
                                    labelColor: GameColors.ink,
                                    onPressed: () {
                                      runWithSplash(
                                        context,
                                        SplashKind.register,
                                        () {
                                          if (!_loading) _submit();
                                        },
                                      );
                                    },
                                  ),
                                ],
                              ),
                            ),
                          ),
                          const SizedBox(height: 12),
                          Row(
                            mainAxisAlignment: MainAxisAlignment.center,
                            children: [
                              const Text(
                                'Already playing?',
                                style: TextStyle(
                                  color: GameColors.ink,
                                  fontWeight: FontWeight.w700,
                                ),
                              ),
                              TextButton(
                                style: link,
                                onPressed: () => context.pop(),
                                child: const Text(
                                  'Log in',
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
            ],
          ),
        ),
      ),
    );
  }
}
