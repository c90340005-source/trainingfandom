// ============================================
// Google Apps Script - 랜딩페이지 폼 데이터 수신
// ============================================
// 사용법:
// 1. 구글 시트(1sCpa4CSx-LOzRWv8LF2RwUxSWvwSNBOPjQkh-aXgn1Y) 열기
// 2. 확장 프로그램 → Apps Script
// 3. 이 코드를 붙여넣기
// 4. 배포 → 새 배포 → 유형: 웹 앱
//    - 실행 사용자: 나
//    - 액세스 권한: 모든 사용자
// 5. 배포 후 나오는 URL을 복사
// 6. hero.tsx 또는 cta.tsx의 GOOGLE_SCRIPT_URL에 붙여넣기
// ============================================

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // 첫 행이 비어있으면 헤더 추가
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["접수일시", "이름", "연락처", "관심 프로그램"]);
    }

    var data = JSON.parse(e.postData.contents);

    // 프로그램 값을 한글로 변환
    var programMap = {
      crossfit: "크로스핏",
      pt: "퍼스널 트레이닝 (PT)",
      group: "그룹 운동",
      diet: "다이어트 프로그램",
      etc: "기타 / 상담 후 결정",
    };

    var program = programMap[data.program] || data.program;
    var timestamp = Utilities.formatDate(
      new Date(),
      "Asia/Seoul",
      "yyyy-MM-dd HH:mm:ss"
    );

    sheet.appendRow([timestamp, data.name, data.phone, program]);

    return ContentService.createTextOutput(
      JSON.stringify({ result: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ result: "error", message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// GET 요청 테스트용
function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "ok", message: "Apps Script is running" })
  ).setMimeType(ContentService.MimeType.JSON);
}
