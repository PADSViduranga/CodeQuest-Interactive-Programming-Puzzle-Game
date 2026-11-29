import 'package:cloud_functions/cloud_functions.dart';

import '../domain/admin_report.dart';

/// Asks the server for the admin report. Throws if the caller is not an admin
/// or the call fails.
Future<AdminReport> fetchAdminReport() async {
  final result = await FirebaseFunctions.instance
      .httpsCallable('getAdminReport')
      .call();
  return AdminReport.fromMap(Map.from(result.data as Map));
}
