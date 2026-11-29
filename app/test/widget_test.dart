import 'package:flutter_test/flutter_test.dart';
import 'package:haruhome/app.dart';

void main() {
  testWidgets('앱이 홈 탭에서 시작하고 탭을 누르면 화면이 바뀐다', (tester) async {
    await tester.pumpWidget(const HaruHomeApp());
    await tester.pumpAndSettle();

    expect(find.text('2-1 홈'), findsOneWidget);

    await tester.tap(find.text('게시판'));
    await tester.pumpAndSettle();

    expect(find.text('4-1 게시판'), findsOneWidget);
  });
}
