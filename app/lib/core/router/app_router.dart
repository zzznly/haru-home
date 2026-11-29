import 'package:go_router/go_router.dart';

import 'app_shell.dart';
import 'placeholder_page.dart';

/// 경로 이름. 화면에서는 문자열 대신 이 상수를 쓴다.
abstract final class AppRoutes {
  static const login = '/login';
  static const household = '/household';
  static const home = '/home';
  static const tasks = '/tasks';
  static const board = '/board';
  static const assistant = '/assistant';
  static const notifications = '/notifications';
  static const settings = '/settings';
}

/// 라우터 뼈대. 로그인 여부에 따른 리다이렉트는 1주차(1-1 로그인)에서 붙인다.
GoRouter createRouter() {
  return GoRouter(
    initialLocation: AppRoutes.home,
    routes: [
      GoRoute(
        path: AppRoutes.login,
        builder: (context, state) => const PlaceholderPage(title: '1-1 로그인'),
      ),
      GoRoute(
        path: AppRoutes.household,
        builder: (context, state) =>
            const PlaceholderPage(title: '1-2 가구 만들기 · 참여'),
      ),
      StatefulShellRoute.indexedStack(
        builder: (context, state, navigationShell) =>
            AppShell(navigationShell: navigationShell),
        branches: [
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: AppRoutes.home,
                builder: (context, state) =>
                    const PlaceholderPage(title: '2-1 홈'),
              ),
            ],
          ),
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: AppRoutes.tasks,
                builder: (context, state) =>
                    const PlaceholderPage(title: '2-2 할 일 목록'),
              ),
            ],
          ),
          StatefulShellBranch(
            routes: [
              GoRoute(
                path: AppRoutes.board,
                builder: (context, state) =>
                    const PlaceholderPage(title: '4-1 게시판'),
              ),
            ],
          ),
        ],
      ),
      GoRoute(
        path: AppRoutes.assistant,
        builder: (context, state) => const PlaceholderPage(title: '4-3 우리집 비서'),
      ),
      GoRoute(
        path: AppRoutes.notifications,
        builder: (context, state) => const PlaceholderPage(title: '5-1 알림'),
      ),
      GoRoute(
        path: AppRoutes.settings,
        builder: (context, state) => const PlaceholderPage(title: '1-3 설정'),
      ),
    ],
  );
}
