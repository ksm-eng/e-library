// Firebase 콘솔 → 프로젝트 설정 → 일반 → 내 앱(웹 앱 </>)에 나오는 값을 그대로 붙여 넣으세요.
// 이 값들은 공개되어도 괜찮은 "주소" 같은 값이에요. 데이터는 firestore.rules가 지켜요.
export const firebaseConfig = {
  apiKey: "여기에-apiKey",
  authDomain: "여기에-프로젝트ID.firebaseapp.com",
  projectId: "여기에-프로젝트ID",
  storageBucket: "여기에-프로젝트ID.firebasestorage.app",
  messagingSenderId: "여기에-숫자",
  appId: "여기에-appId",
};

// 학생 아이디(예: minji01)는 내부적으로 minji01@이_주소 형태의 이메일 계정으로 만들어져요.
// 실제로 메일을 보내지 않으니 바꿀 필요는 없어요. 한번 학생을 만든 뒤에는 바꾸지 마세요.
export const STUDENT_EMAIL_DOMAIN = "students.example.com";
