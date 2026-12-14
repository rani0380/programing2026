window.questionBanks = window.questionBanks || [];

// 자체 제작 모의고사입니다. 실제 기출문제가 아니며, 2026년 출제 범위에 맞춰 새로 만든 문제입니다.
window.questionBanks.push({
  "year": 2026,
  "round": 101,
  "label": "자체 제작 모의고사 1회",
  "mock": true,
  "title": "프로그래밍기능사 필기 자체 제작 모의고사 1회",
  "questions": [
    {
      "id": 2026101001,
      "subject": "프로그래밍 언어 활용",
      "question": "다음 Python 코드의 실행 결과는?\n\nprint(7 // 2, 7 % 2)",
      "choices": [
        "3.5 1",
        "3 1",
        "3 0",
        "4 1"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. //는 몫을 정수로 구하는 연산자이므로 7 // 2는 3, %는 나머지 연산자이므로 7 % 2는 1입니다."
    },
    {
      "id": 2026101002,
      "subject": "프로그래밍 언어 활용",
      "question": "다음 Python 코드의 실행 결과는?\n\na = [10, 20, 30, 40, 50]\nprint(a[1:4])",
      "choices": [
        "[10, 20, 30]",
        "[20, 30, 40]",
        "[20, 30, 40, 50]",
        "[30, 40]"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. 슬라이싱 a[1:4]는 인덱스 1부터 3까지(4는 포함하지 않음)의 요소를 가져오므로 [20, 30, 40]입니다."
    },
    {
      "id": 2026101003,
      "subject": "프로그래밍 언어 활용",
      "question": "Python의 자료형 중 한 번 만들면 요소를 추가·삭제·변경할 수 없는(immutable) 자료형은?",
      "choices": [
        "튜플(tuple)",
        "리스트(list)",
        "딕셔너리(dict)",
        "집합(set)"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. 튜플은 변경할 수 없는 시퀀스 자료형입니다. 리스트, 딕셔너리, 집합은 요소를 추가하거나 삭제할 수 있습니다."
    },
    {
      "id": 2026101004,
      "subject": "프로그래밍 언어 활용",
      "question": "다음 Python 코드의 실행 결과는?\n\ns = 0\nfor i in range(1, 6):\n    if i % 2 == 0:\n        continue\n    s += i\nprint(s)",
      "choices": [
        "6",
        "9",
        "10",
        "15"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. range(1, 6)은 1~5이고, 짝수일 때는 continue로 더하지 않고 건너뜁니다. 따라서 1 + 3 + 5 = 9입니다."
    },
    {
      "id": 2026101005,
      "subject": "프로그래밍 언어 활용",
      "question": "다음 Python 코드의 실행 결과는?\n\ns = \"PROGRAM\"\nprint(s[-3:])",
      "choices": [
        "PRO",
        "GRA",
        "MAR",
        "RAM"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. 음수 인덱스 -3은 뒤에서 세 번째 문자를 뜻하고, s[-3:]은 그 위치부터 끝까지이므로 \"RAM\"입니다."
    },
    {
      "id": 2026101006,
      "subject": "프로그래밍 언어 활용",
      "question": "다음 Python 코드의 실행 결과는?\n\nd = {'a': 1, 'b': 2}\nd['c'] = 3\nprint(len(d))",
      "choices": [
        "2",
        "3",
        "4",
        "오류가 발생한다."
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. 딕셔너리에 없는 키 'c'에 값을 대입하면 새 항목이 추가됩니다. 항목이 3개가 되므로 len(d)는 3입니다."
    },
    {
      "id": 2026101007,
      "subject": "프로그래밍 언어 활용",
      "question": "다음 Java 코드의 실행 결과는?\n\nint a = 5;\nint b = a++ + ++a;\nSystem.out.println(b);",
      "choices": [
        "10",
        "11",
        "12",
        "13"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. a++는 현재 값 5를 사용한 뒤 a를 6으로 늘리고, ++a는 a를 7로 먼저 늘린 뒤 7을 사용합니다. 따라서 b = 5 + 7 = 12입니다."
    },
    {
      "id": 2026101008,
      "subject": "프로그래밍 언어 활용",
      "question": "Java의 접근 제어자 중 같은 패키지의 클래스와, 다른 패키지라도 상속받은 하위 클래스에서 접근할 수 있는 것은?",
      "choices": [
        "protected",
        "public",
        "default(생략)",
        "private"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. protected는 같은 패키지와 다른 패키지의 하위 클래스에서 접근할 수 있습니다. public은 모든 곳, default는 같은 패키지, private은 같은 클래스 안에서만 접근할 수 있습니다."
    },
    {
      "id": 2026101009,
      "subject": "프로그래밍 언어 활용",
      "question": "Java에서 클래스가 다른 클래스를 상속받을 때 사용하는 예약어는?",
      "choices": [
        "implements",
        "inherits",
        "extends",
        "super"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. 클래스 상속에는 extends를 사용합니다. implements는 인터페이스를 구현할 때, super는 상위 클래스의 멤버나 생성자를 가리킬 때 사용합니다."
    },
    {
      "id": 2026101010,
      "subject": "프로그래밍 언어 활용",
      "question": "객체지향 프로그래밍에서 같은 이름의 메서드를 매개변수의 개수나 자료형을 다르게 하여 한 클래스 안에 여러 개 정의하는 것은?",
      "choices": [
        "오버라이딩(Overriding)",
        "오버로딩(Overloading)",
        "캡슐화(Encapsulation)",
        "추상화(Abstraction)"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. 오버로딩은 이름은 같고 매개변수가 다른 메서드를 여러 개 정의하는 것입니다. 오버라이딩은 상위 클래스의 메서드를 하위 클래스에서 다시 정의하는 것입니다."
    },
    {
      "id": 2026101011,
      "subject": "프로그래밍 언어 활용",
      "question": "다음 Java 코드의 실행 결과는?\n\nint sum = 0;\nfor (int i = 1; i <= 10; i++) {\n  if (i % 3 == 0) sum += i;\n}\nSystem.out.println(sum);",
      "choices": [
        "9",
        "15",
        "18",
        "30"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. 1부터 10까지 중 3의 배수는 3, 6, 9이므로 sum = 3 + 6 + 9 = 18입니다."
    },
    {
      "id": 2026101012,
      "subject": "프로그래밍 언어 활용",
      "question": "다음 Java 코드의 실행 결과는?\n\nint[] arr = {3, 1, 4, 1, 5};\nSystem.out.println(arr.length + arr[2]);",
      "choices": [
        "7",
        "8",
        "9",
        "54"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. arr.length는 배열 요소의 개수 5이고, arr[2]는 세 번째 요소 4입니다. 둘 다 정수이므로 더하면 9입니다."
    },
    {
      "id": 2026101013,
      "subject": "프로그래밍 언어 활용",
      "question": "다음 Python 코드의 실행 결과는?\n\nprint(2 ** 3 ** 2)",
      "choices": [
        "12",
        "36",
        "64",
        "512"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. 거듭제곱 연산자 **는 오른쪽부터 계산합니다. 3 ** 2 = 9를 먼저 구한 뒤 2 ** 9 = 512가 됩니다."
    },
    {
      "id": 2026101014,
      "subject": "프로그래밍 언어 활용",
      "question": "Java에서 두 문자열 변수의 '내용'이 같은지 비교할 때 사용하는 것은?",
      "choices": [
        "equals() 메서드",
        "== 연산자",
        "length() 메서드",
        "charAt() 메서드"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. equals()는 문자열의 내용을 비교합니다. == 연산자는 두 변수가 같은 객체를 가리키는지(참조)를 비교합니다."
    },
    {
      "id": 2026101015,
      "subject": "프로그래밍 언어 활용",
      "question": "Python의 예외 처리 구문에서 예외 발생 여부와 관계없이 항상 실행되는 블록은?",
      "choices": [
        "try",
        "except",
        "else",
        "finally"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. finally 블록은 예외가 발생하든 발생하지 않든 마지막에 항상 실행됩니다. else 블록은 예외가 발생하지 않았을 때만 실행됩니다."
    },
    {
      "id": 2026101016,
      "subject": "컴퓨터 일반",
      "question": "2진수 10110110을 16진수로 바르게 나타낸 것은?",
      "choices": [
        "A6",
        "B5",
        "B6",
        "D6"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. 4비트씩 나누면 1011 | 0110입니다. 1011은 11(B), 0110은 6이므로 16진수 B6입니다."
    },
    {
      "id": 2026101017,
      "subject": "컴퓨터 일반",
      "question": "10진수 25를 2진수로 바르게 나타낸 것은?",
      "choices": [
        "10011",
        "10101",
        "11001",
        "11010"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. 25 = 16 + 8 + 1이므로 2진수로 11001입니다."
    },
    {
      "id": 2026101018,
      "subject": "컴퓨터 일반",
      "question": "불 대수식 A + A·B를 간소화한 것은?",
      "choices": [
        "B",
        "A + B",
        "A·B",
        "A"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. 흡수 법칙에 따라 A + A·B = A·(1 + B) = A·1 = A입니다."
    },
    {
      "id": 2026101019,
      "subject": "컴퓨터 일반",
      "question": "다음 중 전원 공급이 끊기면 저장된 내용이 지워지는 휘발성 메모리는?",
      "choices": [
        "ROM",
        "DRAM",
        "플래시 메모리",
        "EEPROM"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. DRAM은 휘발성 메모리입니다. ROM, 플래시 메모리, EEPROM은 전원이 꺼져도 내용이 유지되는 비휘발성 메모리입니다."
    },
    {
      "id": 2026101020,
      "subject": "컴퓨터 일반",
      "question": "명령어를 인출(Fetch)한 뒤 자동으로 증가하여, 다음에 실행할 명령어가 있는 주소를 가리키는 레지스터는?",
      "choices": [
        "누산기(AC)",
        "명령어 레지스터(IR)",
        "프로그램 카운터(PC)",
        "메모리 버퍼 레지스터(MBR)"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. 프로그램 카운터(PC)는 다음에 실행할 명령어의 주소를 저장합니다. IR은 현재 실행 중인 명령어를, MBR은 메모리에서 읽거나 쓸 데이터를 임시로 저장합니다."
    },
    {
      "id": 2026101021,
      "subject": "컴퓨터 일반",
      "question": "캐시 메모리(Cache Memory)를 사용하는 주된 목적은?",
      "choices": [
        "보조기억장치의 용량을 늘리기 위해",
        "전원이 꺼져도 데이터를 보존하기 위해",
        "CPU와 주기억장치 사이의 속도 차이를 줄이기 위해",
        "입출력 장치를 직접 제어하기 위해"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. 캐시 메모리는 CPU와 주기억장치 사이에 있는 고속 메모리로, 자주 쓰는 데이터를 저장해 두 장치의 속도 차이를 줄입니다."
    },
    {
      "id": 2026101022,
      "subject": "컴퓨터 일반",
      "question": "두 입력 값이 서로 다를 때만 출력이 1이 되는 논리 게이트는?",
      "choices": [
        "AND",
        "XOR",
        "OR",
        "NAND"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. XOR(배타적 논리합)은 입력이 01 또는 10처럼 서로 다를 때만 1을 출력합니다."
    },
    {
      "id": 2026101023,
      "subject": "컴퓨터 일반",
      "question": "8비트 2의 보수 표현으로 -5를 바르게 나타낸 것은?",
      "choices": [
        "00000101",
        "10000101",
        "11111010",
        "11111011"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. +5(00000101)의 모든 비트를 반전하면 11111010(1의 보수)이고, 여기에 1을 더하면 2의 보수 11111011입니다."
    },
    {
      "id": 2026101024,
      "subject": "데이터베이스",
      "question": "다음 중 데이터 정의어(DDL)에 해당하지 않는 것은?",
      "choices": [
        "INSERT",
        "CREATE",
        "ALTER",
        "DROP"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. INSERT는 데이터를 삽입하는 데이터 조작어(DML)입니다. CREATE, ALTER, DROP은 데이터 정의어(DDL)입니다."
    },
    {
      "id": 2026101025,
      "subject": "데이터베이스",
      "question": "다음 중 데이터 제어어(DCL)에 해당하는 것은?",
      "choices": [
        "GRANT",
        "SELECT",
        "UPDATE",
        "CREATE"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. GRANT(권한 부여)와 REVOKE(권한 회수)는 데이터 제어어(DCL)입니다. SELECT와 UPDATE는 DML, CREATE는 DDL입니다."
    },
    {
      "id": 2026101026,
      "subject": "데이터베이스",
      "question": "기본키(Primary Key)에 대한 설명으로 옳은 것은?",
      "choices": [
        "한 릴레이션에 여러 개를 지정할 수 있고 값의 중복을 허용한다.",
        "NULL 값을 가질 수 없고 값이 중복되지 않는다.",
        "다른 릴레이션의 기본키를 참조하는 속성이다.",
        "후보키 중에서 기본키로 선택되지 않고 남은 키이다."
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. 기본키는 튜플을 유일하게 구별하는 키로, NULL 값을 가질 수 없고 중복될 수 없습니다. 3번은 외래키, 4번은 대체키에 대한 설명입니다."
    },
    {
      "id": 2026101027,
      "subject": "데이터베이스",
      "question": "외래키 값은 참조하는 릴레이션의 기본키 값과 같거나 NULL이어야 한다는 무결성 제약 조건은?",
      "choices": [
        "개체 무결성",
        "도메인 무결성",
        "사용자 정의 무결성",
        "참조 무결성"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. 참조 무결성에 대한 설명입니다. 개체 무결성은 기본키가 NULL이거나 중복될 수 없다는 제약 조건입니다."
    },
    {
      "id": 2026101028,
      "subject": "데이터베이스",
      "question": "릴레이션에서 속성(Attribute)의 개수를 뜻하는 용어는?",
      "choices": [
        "차수(Degree)",
        "카디널리티(Cardinality)",
        "도메인(Domain)",
        "스키마(Schema)"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. 속성의 개수는 차수(Degree), 튜플의 개수는 카디널리티(Cardinality)입니다. 도메인은 하나의 속성이 가질 수 있는 값의 범위입니다."
    },
    {
      "id": 2026101029,
      "subject": "데이터베이스",
      "question": "[학생] 테이블에서 학년이 3인 학생의 이름을 조회하는 SQL문으로 옳은 것은?",
      "choices": [
        "SELECT 학생 FROM 이름 WHERE 학년 = 3;",
        "SELECT 이름 WHERE 학년 = 3 FROM 학생;",
        "SELECT 이름 FROM 학생 WHERE 학년 = 3;",
        "SELECT FROM 학생 이름 WHERE 학년 = 3;"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. SELECT 뒤에는 조회할 열, FROM 뒤에는 테이블, WHERE 뒤에는 조건을 차례대로 씁니다."
    },
    {
      "id": 2026101030,
      "subject": "데이터베이스",
      "question": "SELECT문에서 조회 결과의 중복된 행을 제거하고 한 번만 출력할 때 사용하는 키워드는?",
      "choices": [
        "UNIQUE",
        "ONLY",
        "DISTINCT",
        "DIFFERENT"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. SELECT DISTINCT 열이름 형태로 쓰면 중복된 값을 한 번만 출력합니다."
    },
    {
      "id": 2026101031,
      "subject": "데이터베이스",
      "question": "[성적] 테이블을 점수가 높은 순서대로 정렬하여 조회할 때 SELECT문 끝에 붙일 절로 옳은 것은?",
      "choices": [
        "ORDER BY 점수 DESC",
        "GROUP BY 점수 DESC",
        "ORDER BY 점수 ASC",
        "SORT BY 점수 DOWN"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. 정렬은 ORDER BY를 사용하고, 내림차순(높은 값부터)은 DESC, 오름차순은 ASC입니다."
    },
    {
      "id": 2026101032,
      "subject": "데이터베이스",
      "question": "GROUP BY로 묶은 그룹에 조건을 지정할 때 사용하는 절은?",
      "choices": [
        "WHERE",
        "ORDER BY",
        "LIKE",
        "HAVING"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. HAVING은 그룹에 대한 조건을 지정합니다. WHERE는 그룹으로 묶기 전에 개별 행에 조건을 지정합니다."
    },
    {
      "id": 2026101033,
      "subject": "데이터베이스",
      "question": "SQL 조건식 WHERE 이름 LIKE '김%'의 의미로 옳은 것은?",
      "choices": [
        "이름이 '김'으로 끝나는 행",
        "이름이 '김'을 포함한 두 글자인 행",
        "이름이 정확히 '김'인 행",
        "이름이 '김'으로 시작하는 행"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. %는 0개 이상의 임의의 문자를 뜻합니다. '김%'는 '김'으로 시작하고 뒤에 어떤 문자가 와도 되는 값을 찾습니다."
    },
    {
      "id": 2026101034,
      "subject": "데이터베이스",
      "question": "다음 중 SQL의 집계 함수가 아닌 것은?",
      "choices": [
        "COUNT",
        "SUM",
        "SUBSTR",
        "AVG"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. SUBSTR은 문자열의 일부를 잘라내는 문자열 함수입니다. COUNT, SUM, AVG는 여러 행을 하나의 값으로 계산하는 집계 함수입니다."
    },
    {
      "id": 2026101035,
      "subject": "데이터베이스",
      "question": "[성적] 테이블이 다음과 같을 때, 아래 SQL문의 실행 결과는?\n\n이름 | 과목 | 점수\n가 | DB | 80\n나 | DB | 90\n다 | 자바 | 70\n라 | 자바 | 60\n\nSELECT 과목, AVG(점수)\nFROM 성적\nGROUP BY 과목\nHAVING AVG(점수) >= 75;",
      "choices": [
        "자바, 65 (1행)",
        "DB, 85와 자바, 65 (2행)",
        "결과가 없다.",
        "DB, 85 (1행)"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. 과목별 평균은 DB가 (80 + 90) / 2 = 85, 자바가 (70 + 60) / 2 = 65입니다. HAVING 조건(평균 75 이상)을 만족하는 DB, 85 한 행만 출력됩니다."
    },
    {
      "id": 2026101036,
      "subject": "데이터베이스",
      "question": "[학생] 테이블에서 학번이 100인 학생의 학년을 2로 바꾸는 SQL문으로 옳은 것은?",
      "choices": [
        "UPDATE 학생 WHERE 학번 = 100 SET 학년 = 2;",
        "ALTER 학생 SET 학년 = 2 WHERE 학번 = 100;",
        "MODIFY 학생 VALUES (학년 = 2) WHERE 학번 = 100;",
        "UPDATE 학생 SET 학년 = 2 WHERE 학번 = 100;"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. 데이터 수정은 UPDATE 테이블 SET 열 = 값 WHERE 조건; 형식으로 씁니다. ALTER는 테이블 구조를 바꾸는 DDL입니다."
    },
    {
      "id": 2026101037,
      "subject": "데이터베이스",
      "question": "[학생] 테이블의 구조는 그대로 두고 저장된 모든 행만 삭제하는 SQL문은?",
      "choices": [
        "DELETE FROM 학생;",
        "DROP TABLE 학생;",
        "ALTER TABLE 학생 DROP;",
        "REMOVE 학생;"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. WHERE 절 없는 DELETE FROM 학생;은 모든 행을 삭제하지만 테이블 구조는 남깁니다. DROP TABLE은 테이블 자체를 삭제합니다."
    },
    {
      "id": 2026101038,
      "subject": "데이터베이스",
      "question": "제1정규형을 만족하는 릴레이션에서 부분 함수적 종속을 제거하면 얻을 수 있는 정규형은?",
      "choices": [
        "제1정규형",
        "제2정규형",
        "제3정규형",
        "BCNF"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. 부분 함수적 종속을 제거하면 제2정규형, 이행적 함수적 종속을 제거하면 제3정규형이 됩니다."
    },
    {
      "id": 2026101039,
      "subject": "데이터베이스",
      "question": "정규화가 되지 않은 릴레이션에서 발생하는 이상(Anomaly) 현상이 아닌 것은?",
      "choices": [
        "삽입 이상",
        "검색 이상",
        "삭제 이상",
        "갱신 이상"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. 이상 현상에는 삽입 이상, 삭제 이상, 갱신 이상이 있습니다. 검색 이상은 이상 현상의 종류가 아닙니다."
    },
    {
      "id": 2026101040,
      "subject": "데이터베이스",
      "question": "트랜잭션이 가져야 할 특성(ACID)에 해당하지 않는 것은?",
      "choices": [
        "원자성(Atomicity)",
        "일관성(Consistency)",
        "고립성(Isolation)",
        "가용성(Availability)"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. ACID는 원자성(Atomicity), 일관성(Consistency), 고립성(Isolation), 지속성(Durability)입니다. 가용성은 해당하지 않습니다."
    },
    {
      "id": 2026101041,
      "subject": "데이터베이스",
      "question": "SQL의 COMMIT 명령에 대한 설명으로 옳은 것은?",
      "choices": [
        "마지막 COMMIT 이후의 작업을 모두 취소한다.",
        "트랜잭션의 작업 결과를 데이터베이스에 영구적으로 반영한다.",
        "트랜잭션 안에 되돌아갈 저장점을 지정한다.",
        "사용자에게 부여한 권한을 회수한다."
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. COMMIT은 작업 결과를 영구적으로 반영합니다. 1번은 ROLLBACK, 3번은 SAVEPOINT, 4번은 REVOKE에 대한 설명입니다."
    },
    {
      "id": 2026101042,
      "subject": "데이터베이스",
      "question": "뷰(View)에 대한 설명으로 옳지 않은 것은?",
      "choices": [
        "하나 이상의 기본 테이블에서 유도된 가상 테이블이다.",
        "뷰는 기본 테이블과 별도로 데이터를 물리적으로 저장한다.",
        "필요한 데이터만 보여 주므로 데이터 보안에 도움이 된다.",
        "뷰를 삭제할 때는 DROP VIEW 문을 사용한다."
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. 뷰는 실제 데이터를 따로 저장하지 않는 가상 테이블입니다. 조회할 때마다 기본 테이블의 데이터를 사용합니다."
    },
    {
      "id": 2026101043,
      "subject": "데이터베이스",
      "question": "E-R 다이어그램에서 마름모 기호가 나타내는 것은?",
      "choices": [
        "개체(Entity)",
        "속성(Attribute)",
        "관계(Relationship)",
        "기본키 속성"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. E-R 다이어그램에서 사각형은 개체, 타원은 속성, 마름모는 관계를 나타냅니다. 기본키 속성은 타원 안의 이름에 밑줄을 그어 표시합니다."
    },
    {
      "id": 2026101044,
      "subject": "데이터베이스",
      "question": "데이터베이스에서 인덱스(Index)를 만드는 주된 목적은?",
      "choices": [
        "저장 공간을 줄이기 위해",
        "무결성 제약 조건을 해제하기 위해",
        "데이터를 자동으로 백업하기 위해",
        "데이터 검색 속도를 높이기 위해"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. 인덱스는 책의 색인처럼 원하는 데이터의 위치를 빠르게 찾게 해 주어 검색 속도를 높입니다. 대신 별도의 저장 공간이 필요합니다."
    },
    {
      "id": 2026101045,
      "subject": "데이터베이스",
      "question": "두 테이블에서 조인 조건을 만족하는 행만 결과로 나타내는 조인은?",
      "choices": [
        "LEFT OUTER JOIN",
        "CROSS JOIN",
        "INNER JOIN",
        "FULL OUTER JOIN"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. INNER JOIN은 조건이 일치하는 행만 결과에 포함합니다. OUTER JOIN은 일치하지 않는 행도 포함하고, CROSS JOIN은 모든 행의 조합을 만듭니다."
    },
    {
      "id": 2026101046,
      "subject": "정보 시스템 일반",
      "question": "운영체제를 사용하는 목적으로 거리가 먼 것은?",
      "choices": [
        "반환 시간 증가",
        "처리 능력 향상",
        "응답 시간 단축",
        "신뢰도 향상"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. 운영체제는 처리 능력과 신뢰도, 사용 가능도를 높이고 응답 시간과 반환 시간을 줄이는 것을 목표로 합니다."
    },
    {
      "id": 2026101047,
      "subject": "정보 시스템 일반",
      "question": "다음 중 비선점(Non-preemptive) 방식의 CPU 스케줄링 기법은?",
      "choices": [
        "FCFS",
        "라운드 로빈(RR)",
        "SRT",
        "다단계 피드백 큐"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. FCFS(먼저 도착한 순서대로 처리)는 한 프로세스가 CPU를 쓰기 시작하면 끝날 때까지 빼앗지 않는 비선점 방식입니다. RR, SRT, 다단계 피드백 큐는 선점 방식입니다."
    },
    {
      "id": 2026101048,
      "subject": "정보 시스템 일반",
      "question": "교착 상태(Deadlock)가 발생하기 위한 필요 조건이 아닌 것은?",
      "choices": [
        "선점",
        "상호 배제",
        "점유와 대기",
        "환형 대기"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. 교착 상태의 필요 조건은 상호 배제, 점유와 대기, 비선점, 환형 대기입니다. '선점'이 아니라 '비선점'이 조건입니다."
    },
    {
      "id": 2026101049,
      "subject": "정보 시스템 일반",
      "question": "페이지 프레임이 3개이고 처음에 모두 비어 있을 때, 페이지 참조 순서가 1, 2, 3, 4, 1, 2이면 FIFO 교체 기법에서 발생하는 페이지 부재(Page Fault) 횟수는?",
      "choices": [
        "3회",
        "4회",
        "5회",
        "6회"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. 1, 2, 3은 빈 프레임에 들어가며 부재 3회입니다. 4는 1을, 다시 참조한 1은 2를, 2는 3을 내보내므로 매번 부재가 발생합니다. 따라서 총 6회입니다."
    },
    {
      "id": 2026101050,
      "subject": "정보 시스템 일반",
      "question": "리눅스에서 현재 작업 중인 디렉터리의 전체 경로를 출력하는 명령어는?",
      "choices": [
        "ls",
        "cd",
        "mkdir",
        "pwd"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. pwd(print working directory)는 현재 디렉터리 경로를 출력합니다. ls는 목록 보기, cd는 디렉터리 이동, mkdir은 디렉터리 생성입니다."
    },
    {
      "id": 2026101051,
      "subject": "정보 시스템 일반",
      "question": "리눅스에서 chmod 754 file 명령을 실행한 뒤 file의 권한으로 옳은 것은?",
      "choices": [
        "rwxr--r-x",
        "rwxrwxr--",
        "rw-r-xr--",
        "rwxr-xr--"
      ],
      "answer": 3,
      "explanation": "정답은 4번입니다. 7 = rwx(4+2+1), 5 = r-x(4+1), 4 = r--입니다. 소유자 rwx, 그룹 r-x, 기타 사용자 r--이므로 rwxr-xr--입니다."
    },
    {
      "id": 2026101052,
      "subject": "정보 시스템 일반",
      "question": "OSI 7계층 중 데이터가 목적지까지 가는 최적의 경로를 선택(라우팅)하는 계층은?",
      "choices": [
        "네트워크 계층",
        "데이터 링크 계층",
        "전송 계층",
        "세션 계층"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. 네트워크 계층은 IP 주소를 사용해 경로를 선택하는 라우팅을 담당합니다. 라우터가 이 계층의 대표 장비입니다."
    },
    {
      "id": 2026101053,
      "subject": "정보 시스템 일반",
      "question": "연결 지향 방식으로 흐름 제어와 오류 제어를 하여 신뢰성 있는 데이터 전송을 보장하는 프로토콜은?",
      "choices": [
        "UDP",
        "TCP",
        "IP",
        "ICMP"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. TCP는 연결을 설정한 뒤 데이터를 보내며 순서, 흐름, 오류를 제어합니다. UDP는 비연결형으로 빠르지만 신뢰성을 보장하지 않습니다."
    },
    {
      "id": 2026101054,
      "subject": "정보 시스템 일반",
      "question": "IPv6 주소는 몇 비트로 구성되는가?",
      "choices": [
        "32비트",
        "64비트",
        "128비트",
        "256비트"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. IPv4는 32비트, IPv6는 128비트로 구성됩니다. IPv6는 16비트씩 8개 부분으로 나누어 16진수로 표기합니다."
    },
    {
      "id": 2026101055,
      "subject": "정보 시스템 일반",
      "question": "IP 주소를 알고 있을 때 해당 장치의 물리적 주소(MAC 주소)를 알아내는 프로토콜은?",
      "choices": [
        "ARP",
        "RARP",
        "DNS",
        "DHCP"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. ARP는 IP 주소를 MAC 주소로 바꿉니다. RARP는 반대로 MAC 주소로 IP 주소를 얻고, DNS는 도메인 이름을 IP 주소로 바꿉니다."
    },
    {
      "id": 2026101056,
      "subject": "정보 시스템 일반",
      "question": "암호화하지 않은 웹 통신 프로토콜인 HTTP의 기본 포트 번호는?",
      "choices": [
        "21",
        "23",
        "80",
        "443"
      ],
      "answer": 2,
      "explanation": "정답은 3번입니다. HTTP의 기본 포트는 80입니다. 21은 FTP, 23은 Telnet, 443은 HTTPS의 기본 포트입니다."
    },
    {
      "id": 2026101057,
      "subject": "정보 시스템 일반",
      "question": "암호화와 복호화에 같은 키를 사용하는 대칭키 암호 알고리즘은?",
      "choices": [
        "AES",
        "RSA",
        "ECC",
        "ElGamal"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. AES는 대칭키 암호 알고리즘입니다. RSA, ECC, ElGamal은 공개키와 개인키를 따로 쓰는 비대칭키(공개키) 암호 알고리즘입니다."
    },
    {
      "id": 2026101058,
      "subject": "정보 시스템 일반",
      "question": "정보 보안의 3대 요소에 해당하지 않는 것은?",
      "choices": [
        "기밀성(Confidentiality)",
        "효율성(Efficiency)",
        "무결성(Integrity)",
        "가용성(Availability)"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. 정보 보안의 3대 요소는 기밀성, 무결성, 가용성(CIA)입니다."
    },
    {
      "id": 2026101059,
      "subject": "정보 시스템 일반",
      "question": "요구 분석 → 설계 → 구현 → 테스트 → 유지보수를 차례대로 진행하며, 앞 단계가 끝나야 다음 단계로 넘어가는 소프트웨어 개발 모델은?",
      "choices": [
        "나선형 모델",
        "폭포수 모델",
        "프로토타입 모델",
        "애자일 모델"
      ],
      "answer": 1,
      "explanation": "정답은 2번입니다. 폭포수 모델은 각 단계를 순서대로 진행하는 고전적인 모델로, 이전 단계로 되돌아가기 어렵다는 단점이 있습니다."
    },
    {
      "id": 2026101060,
      "subject": "정보 시스템 일반",
      "question": "프로그램의 내부 구조는 보지 않고, 입력에 대한 출력이 요구사항대로 나오는지 확인하는 테스트 기법은?",
      "choices": [
        "블랙박스 테스트",
        "화이트박스 테스트",
        "기초 경로 테스트",
        "조건 커버리지 테스트"
      ],
      "answer": 0,
      "explanation": "정답은 1번입니다. 블랙박스 테스트는 기능 명세를 기준으로 입력과 출력만 확인합니다. 화이트박스, 기초 경로, 조건 커버리지 테스트는 내부 구조를 보고 검사합니다."
    }
  ]
});
