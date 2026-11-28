import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../data/admin_report_service.dart';
import '../../domain/admin_report.dart';

/// True when the signed-in player has an admins/{uid} entry. This only decides
/// whether to show the entry point; the server checks again on every report.
final isAdminProvider = StreamProvider.autoDispose<bool>((ref) {
  final user = ref.watch(authStateProvider).value;
  if (user == null) return Stream.value(false);
  return ref
      .watch(firestoreProvider)
      .doc('admins/${user.uid}')
      .snapshots()
      .map((snap) => snap.exists)
      .handleError((Object _) {});
});

/// The latest admin report. Refresh with ref.invalidate(adminReportProvider).
final adminReportProvider = FutureProvider.autoDispose<AdminReport>(
  (ref) => fetchAdminReport(),
);
