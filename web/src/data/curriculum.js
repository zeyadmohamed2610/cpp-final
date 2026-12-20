export const LECTURES = [
  {
    id: 'lec-0',
    number: '00',
    titleAr: 'أساسيات الكمبيوتر والـ Problem Solving والـ Flowchart',
    titleEn: 'Computer Fundamentals, Problem Solving & Flowcharts',
    subtitleAr: 'من الصفر: الكمبيوتر بيفكر إزاي؟ وإزاي تحل أي مسألة قبل ما تكتب سطر كود',
    subtitleEn: 'From scratch: How computers process data, problem-solving models, and reading flowcharts.',
    color: 'cyan',
    estimatedMinutes: 20,
    tldrAr: 'المحاضرة دي هي أساس السؤال الأول والتالت في الفاينل: Hardware/Software، لغات البرمجة، جداول Decision Matrix و Cost-Benefit، وخريطة Prime Number.',
    tldrEn: 'This lecture covers Question 1 & Question 3 in the final: Hardware/Software, programming paradigms, Decision Matrix & Cost-Benefit tables, and the Prime Number flowchart.',
    sections: [
      {
        titleAr: '1. مكونات الكمبيوتر الـ 4',
        titleEn: '1. The 4 Main Units of a Computer',
        bodyAr: 'الكمبيوتر جهاز إلكتروني بيستقبل بيانات (Input)، يعالجها ويخزنها، ويطلع نتيجة (Output). أي كمبيوتر بيتكون من 4 وحدات:',
        bodyEn: 'A computer is an electronic device that stores, retrieves, and processes data. Every computer consists of 4 main units:',
        bullets: [
          {
            label: 'Input Unit',
            textAr: 'بتاخد البيانات من اليوزر (Keyboard, Mouse, Scanner, Mic) وتحولها لـ Binary (0 و 1).',
            textEn: 'Receives data from the user (Keyboard, Mouse, Scanner, Mic) and converts it into binary code (0s and 1s).'
          },
          {
            label: 'Output Unit',
            textAr: 'بتحول ناتج الـ Binary لصورة يفهمها الإنسان (Screen, Printer, Speakers).',
            textEn: 'Converts binary processing results into human-understandable form (Screen, Printer, Speakers).'
          },
          {
            label: 'Memory Unit',
            textAr: 'نوعين: Primary Memory زي RAM (سريعة بس بتتمسح بفصل الكهربا - Volatile) و ROM، و Secondary Memory (تخزين دائم ورخيص زي الهارد).',
            textEn: 'Two types: Primary Memory like RAM (fast, low capacity, volatile) and ROM; Secondary Memory for permanent, cheap, high-capacity storage.'
          },
          {
            label: 'CPU (Processor)',
            textAr: 'جزئين: ALU (عمليات حسابية ومنطقية وده الـ Brain) و Control Unit (بينظم ويشرف على التنفيذ).',
            textEn: 'Two subparts: ALU (Arithmetic & Logic Unit — the "brain" for math & comparisons) and Control Unit (supervises and coordinates execution).'
          }
        ],
        examTrapAr: 'في الـ MCQ: الجزء المسؤول عن الحسابات والقرارات المنطقية هو ALU، والذاكرة المتطايرة Volatile هي RAM.',
        examTrapEn: 'MCQ Tip: The ALU handles math/logic decisions, and RAM is volatile primary memory.'
      },
      {
        titleAr: '2. تصنيفات الكمبيوتر التلاتة',
        titleEn: '2. Computer Classifications',
        bodyAr: 'أنواع الكمبيوتر بتتقسم حسب 3 معايير:',
        bodyEn: 'Computers are classified based on three criteria:',
        table: {
          headersAr: ['التصنيف حسب', 'الأنواع', 'أهم نقطة في الامتحان'],
          headersEn: ['Classified By', 'Types', 'Key Exam Point'],
          rows: [
            {
              ar: ['الحجم (Size)', 'Supercomputer / Mainframe / Minicomputer / PC', 'Supercomputer يُقاس بالـ MIPS؛ Mainframe يدعم +100 مستخدم معاً'],
              en: ['Size', 'Supercomputer / Mainframe / Minicomputer / PC', 'Supercomputer measured in MIPS; Mainframe handles 100+ users simultaneously']
            },
            {
              ar: ['نوع البيانات (Data Type)', 'Analog / Digital / Hybrid', 'Analog (بيانات متصلة)؛ Digital (0 و 1)؛ Hybrid (يجمع الاتنين)'],
              en: ['Data Type', 'Analog / Digital / Hybrid', 'Analog (continuous physical signals); Digital (0 & 1); Hybrid (combines both)']
            },
            {
              ar: ['عدد المستخدمين (Users)', 'Single-user / Multi-user / Network', 'Network: أجهزة مستقلة متصلة ببعض'],
              en: ['No. of Users', 'Single-user / Multi-user / Network', 'Network: interconnected autonomous computers']
            }
          ]
        }
      },
      {
        titleAr: '3. لغات البرمجة: Low-Level vs High-Level',
        titleEn: '3. Programming Languages: Low-Level vs High-Level',
        bodyAr: 'لغة البرمجة هي الوسيط (Mediator) بين الإنسان والكمبيوتر (Man and computer):',
        bodyEn: 'A programming language is a mediator between Man and computer:',
        bullets: [
          {
            label: 'Machine Language (Low-Level)',
            textAr: 'أصفار ووحايد فقط (0101000101). يفهمها الكمبيوتر مباشرة.',
            textEn: 'Uses only binary numbers (0s and 1s). Directly understood by hardware.'
          },
          {
            label: 'Assembly Language (Low-Level)',
            textAr: 'تستخدم رموز اختصارية اسمها Mnemonics مثل LOAD, CLR, MOV, PUSH.',
            textEn: 'Uses symbolic mnemonics such as LOAD, CLR, MOV, and PUSH.'
          },
          {
            label: 'High-Level Language',
            textAr: 'كلمات إنجليزي واضحة، وتنقسم إلى: Structured/Modular (دوال منفصلة مثل C, Pascal) و OOP (كائنات فيها بيانات وسلوك مثل C++, Java, Python, PHP).',
            textEn: 'Uses English-like words. Divided into Structured/Modular (functions, e.g. C, Pascal) and OOP (objects with data & behavior, e.g. C++, Java, Python, PHP).'
          }
        ],
        examTrapAr: 'سؤال متكرر: "LOAD is command for?" الإجابة: Assembly level language. و "Divides program into functions/modules?" الإجابة: Modular programming.',
        examTrapEn: 'Exam FAQ: "LOAD is command for?" -> Assembly level language. "Divides program into functions/modules?" -> Modular programming.'
      },
      {
        titleAr: '4. الـ Problem Solving وجداول الاختيار (سؤال 1)',
        titleEn: '4. Problem Solving & Evaluation Tables (Question 1)',
        bodyAr: 'خطوات حل المشكلة 6: Define → RCA → Alternatives → Select → Implement → Evaluate.',
        bodyEn: 'The 6-step model: Define → Determine Root Cause (RCA) → Develop Alternatives → Select → Implement → Evaluate.',
        bullets: [
          {
            label: 'RCA (Root Cause Analysis)',
            textAr: 'تُستخدم لـ Identifying problem (تحديد المشكلة وجذورها).',
            textEn: 'Used for identifying the problem and its root causes.'
          },
          {
            label: 'Decision Matrix',
            textAr: 'تُستخدم لـ Evaluating / Selecting solution. القانون: Score = Weight × Rating، وأفضل حل هو أعلى مجموع Scores.',
            textEn: 'Used for evaluating/selecting a solution. Formula: Score = Weight × Rating; best solution has highest total score.'
          },
          {
            label: 'Cost-Benefit Ratio',
            textAr: 'القانون: Ratio = Total Benefits ÷ Total Costs، وأفضل حل هو أعلى Ratio.',
            textEn: 'Formula: Ratio = Total Benefits ÷ Total Costs; best solution has highest ratio.'
          }
        ]
      },
      {
        titleAr: '5. الـ Algorithm والـ Flowchart (سؤال 3)',
        titleEn: '5. Algorithms & Flowcharts (Question 3)',
        bodyAr: 'الـ Algorithm هو خطوات متسلسلة (Sequential steps) بخصائص 5: Finiteness, Definiteness, Effectiveness, I/O, Generality. والـ Flowchart تمثيل رسومي بالأشكال:',
        bodyEn: 'An algorithm is a set of sequential steps (5 properties: Finiteness, Definiteness, Effectiveness, I/O, Generality). A flowchart represents it graphically:',
        table: {
          headersAr: ['الشكل (Symbol)', 'الاسم', 'الوظيفة'],
          headersEn: ['Symbol', 'Name', 'Function'],
          rows: [
            { ar: ['بيضاوي', 'Oval', 'Start و Stop للبرنامج'], en: ['Oval', 'Oval', 'Start and Stop of the program'] },
            { ar: ['متوازي أضلاع', 'Parallelogram', 'Input / Output (قراءة أو طباعة)'], en: ['Parallelogram', 'Parallelogram', 'Input and Output (Read, Print, Display)'] },
            { ar: ['مستطيل', 'Rectangle', 'Process (حسابات مثل i = 2 أو i = i + 1)'], en: ['Rectangle', 'Rectangle', 'Processing operations (e.g. i = 2, i = i + 1)'] },
            { ar: ['معيّن', 'Diamond', 'Decision (شرط يخرج منه Yes/No)'], en: ['Diamond', 'Diamond', 'Decision / Condition box (Yes/No branches)'] }
          ]
        },
        code: `// Prime Number Flowchart Logic (Final & Summer Exam)
1. Start (Oval)
2. Input number (Parallelogram)
3. i = 2 (Rectangle - initial value of i is 2)
4. If i < number? (Diamond)
   - No  --> Display "prime number" --> Stop
   - Yes --> If number % i == 0? (Diamond)
             - Yes --> Display "not a prime number" --> Stop
             - No  --> i = i + 1 (Rectangle - Loop back to step 4!)`
      }
    ],
    quickCheck: [
      {
        qAr: 'لو جالك سؤال: "LOAD is a command for..." تختار إيه؟',
        qEn: 'Question: "LOAD is a command for..." — what is the answer?',
        aAr: 'Assembly level language (تستخدم Mnemonics مثل LOAD و MOV).',
        aEn: 'Assembly level language (uses mnemonics like LOAD and MOV).'
      },
      {
        qAr: 'في خريطة Prime Number، لو number = 5، قيمة الشرط i < number في البداية؟ ونتيجة 5 % 2؟',
        qEn: 'In the Prime Number flowchart, if number = 5, what is (i < number) initially, and what is 5 % 2?',
        aAr: 'الشرط 2 < 5 (True)، وباقي القسمة 5 % 2 = 1.',
        aEn: 'Condition is 2 < 5 (True), and 5 % 2 = 1.'
      }
    ]
  },
  {
    id: 'lec-2',
    number: '02',
    titleAr: 'دخول عالم C++: المميزات، التطبيقات، وأنواع الأخطاء',
    titleEn: 'C++ Overview: Features, Applications & Errors',
    subtitleAr: 'ليه C++ أسرع من بايثون وجافا؟ والفرق بين Portable و Platform Dependent',
    subtitleEn: 'Why C++ is faster than Python/Java, Portable vs Platform Dependent, and Error types.',
    color: 'emerald',
    estimatedMinutes: 18,
    tldrAr: 'المحاضرة دي بتغطي أسئلة الـ MCQ في السؤال الأول + سؤال نوع الخطأ لو حذفنا سطر من الكود.',
    tldrEn: 'Covers C++ MCQs in Question 1 plus error-type questions when removing lines like using namespace std; or int main().',
    sections: [
      {
        titleAr: '1. نبذة عن C++ وتطبيقاتها',
        titleEn: '1. C++ Background & Real-World Applications',
        bodyAr: 'ابتكرها Bjarne Stroustrup سنة 1979 في Bell Labs كتطوير للغة C (وسميت C with classes). اللغة Case-sensitive (الحروف الكبيرة تختلف عن الصغيرة).',
        bodyEn: 'Created by Bjarne Stroustrup in 1979 at Bell Labs as an extension of C ("C with classes"). C++ is case-sensitive.',
        bullets: [
          { label: 'Operating Systems', textAr: 'Windows و macOS و Linux مبنيين بـ C/C++ لقربها من الهاردوير.', textEn: 'Windows, macOS, and Linux kernels use C/C++ for low-level speed.' },
          { label: 'Machine Learning', textAr: 'مكتبة TensorFlow تستخدم C++ في الـ Backend لحساب المصفوفات.', textEn: 'TensorFlow uses C++ as its backend language for fast matrix math.' },
          { label: 'Networking & Telecom', textAr: 'برمجة الـ Routers و Telephone switches و Space probes.', textEn: 'Used in routers, telephone switches, and space probes.' },
          { label: 'Browsers & DBMS', textAr: 'محركات المتصفحات وقواعد البيانات مثل MySQL و Postgres.', textEn: 'Browser rendering engines and databases like MySQL & Postgres.' }
        ],
        examTrapAr: 'في الامتحان: أشهر مكتبة ML بـ C++ هي TensorFlow، ومن تطبيقات C++ المشهورة: the routers.',
        examTrapEn: 'Exam FAQ: ML library using C++ backend -> TensorFlow. Application -> the routers.'
      },
      {
        titleAr: '2. أهم خصائص C++ (Portable vs Platform Dependent)',
        titleEn: '2. Key C++ Features (Portable vs Platform Dependent)',
        bodyAr: 'الفرق الدقيق بين المصطلحين دول مهم جداً في الامتحان:',
        bodyEn: 'Watch out for the distinction between these two features:',
        bullets: [
          { label: 'Compiler-based', textAr: 'تترجم الكود مرة واحدة لملف تنفيذي (.exe)، لذلك هي أسرع من Python و Java.', textEn: 'Compiled directly to machine code, making it much faster than Python or Java.' },
          { label: 'Portable', textAr: 'ملف الكود (.cpp) يشتغل على أجهزة مختلفة بتعديل بسيط أو بدون تعديل.', textEn: 'Source code (.cpp) can be executed on different machines with little or no change.' },
          { label: 'Platform Dependent', textAr: 'الملف التنفيذي (.exe) يعمل على نفس نظام التشغيل الذي تترجم عليه فقط.', textEn: 'Compiled executable (.exe) runs only on the same OS where it was compiled.' },
          { label: 'Source vs Executable', textAr: 'ملف الكود .cpp يتحول بالـ Compiler إلى .exe.', textEn: '.cpp source files are compiled into .exe executable files.' }
        ]
      },
      {
        titleAr: '3. المكتبات (Libraries) والـ Namespace',
        titleEn: '3. Libraries & Namespaces',
        bodyAr: 'نستورد المكتبة بـ #include لاستخدام دوال جاهزة:',
        bodyEn: 'Libraries provide pre-written reusable code imported via #include:',
        bullets: [
          { label: 'Built-in vs User-defined', textAr: 'مكتبات قياسية جاهزة (مثل iostream) مقابل مكتبات يكتبها مطورون.', textEn: 'Standard/Built-in libraries (e.g. iostream) vs User-defined libraries.' },
          { label: 'Static vs Dynamic', textAr: 'Static تُربط وقت الـ Compile؛ Dynamic تُحمّل وقت الـ Runtime.', textEn: 'Static libraries are linked at compile time; Dynamic libraries are loaded at runtime.' },
          { label: 'namespace std', textAr: 'نطاق يضم أدوات المكتبة القياسية مثل cout و cin.', textEn: 'Scope containing standard library identifiers like cout and cin.' }
        ],
        code: `#include <iostream>      // Import I/O library
using namespace std;     // Removing this causes a Syntax Error

int main() {             // Entry point (removing it causes a Linker/Syntax Error)
    cout << "Cyber\\tSecurity\\n";
    return 0;            // Removing return 0 requires changing int main() to void main()
}`
      },
      {
        titleAr: '4. أنواع الأخطاء في البرمجة',
        titleEn: '4. Types of Programming Errors',
        bodyAr: 'الأخطاء 3 أنواع:',
        bodyEn: 'Programming errors fall into 3 categories:',
        table: {
          headersAr: ['نوع الخطأ', 'متى يحدث؟', 'مثال'],
          headersEn: ['Error Type', 'When It Happens', 'Example'],
          rows: [
            { ar: ['Syntax / Compile-time', 'أثناء الترجمة (Compile)', 'نسيان ; أو حذف using namespace std;'], en: ['Syntax / Compile-time', 'During compilation', 'Missing ; or removing using namespace std;'] },
            { ar: ['Runtime Error', 'أثناء التشغيل', 'القسمة على صفر (Division by Zero)'], en: ['Runtime Error', 'During execution', 'Division by zero'] },
            { ar: ['Logical Error', 'يعمل لكن بناتج خطأ', 'استخدام + بدل * في معادلة'], en: ['Logical Error', 'Runs with wrong output', 'Using + instead of * in a formula'] }
          ]
        }
      }
    ],
    quickCheck: [
      {
        qAr: 'لو شيلنا return 0 من الـ main، نغير int main() لإيه؟',
        qEn: 'If we remove return 0 from main, what do we change int main() to?',
        aAr: 'void main()',
        aEn: 'void main()'
      },
      {
        qAr: 'ليه C++ أسرع من Python و Java؟',
        qEn: 'Why is C++ faster than Python or Java?',
        aAr: 'لأنها Compiler-based language.',
        aEn: 'Because C++ is a compiler-based language.'
      }
    ]
  },
  {
    id: 'lec-3',
    number: '03',
    titleAr: 'التحكم في المسار (if / switch) والـ Bitwise Operators',
    titleEn: 'Control Flow (if / switch) & Bitwise Operators',
    subtitleAr: 'فخ الـ switch بدون break، وحسابات & و | و ^ بالباينري',
    subtitleEn: 'Switch fall-through without break, optional default, and binary & | ^ operations.',
    color: 'violet',
    estimatedMinutes: 22,
    tldrAr: 'المحاضرة دي بتفسر الجزء التاني من سؤال تشريح الكود: حساب الـ Output مع & و | وفخ الـ switch بدون break.',
    tldrEn: 'Explains how to trace switch outputs, the missing-break trap in Calculator, and bitwise & | ^ math.',
    sections: [
      {
        titleAr: '1. جملة if و switch',
        titleEn: '1. if & switch Statements',
        bodyAr: 'جملة if تعطي إجابتين أو أكثر (two or more answers). أما switch فتقارن قيمة واحدة بعدة cases:',
        bodyEn: 'An if statement handles two or more answers. A switch evaluates an expression once and matches cases:',
        bullets: [
          { label: 'break & default اختياريين!', textAr: 'في switch، كلمتي break و default اختياريتان (Optional). حذف default لا يسبب Error (No).', textEn: 'Both break and default are optional in switch. Removing default gives NO error.' },
          { label: 'فخ Fall-through', textAr: 'غياب break بعد case يجعل التنفيذ يكمل للسطر أو الـ case التالية.', textEn: 'Without break, execution falls through to the next statements.' }
        ],
        examTrapAr: 'في كود Calculator بالفاينل والسمر، case \'*\': لا تحتوي على break; بعد السطر الأول، فتُنفذ calc.multiply() ثم calc.multiply(a,b,c)!',
        examTrapEn: 'In the exam Calculator code, case \'*\' has no break after the first cout, so BOTH calc.multiply() and calc.multiply(a,b,c) execute!'
      },
      {
        titleAr: '2. الـ Bitwise Operators (على البتات 0 و 1)',
        titleEn: '2. Bitwise Operators',
        bodyAr: 'حوّل الأرقام لـ Binary الأول ثم طبّق القاعدة:',
        bodyEn: 'Convert operands to 4-bit binary first, then apply bit-by-bit:',
        table: {
          headersAr: ['العامل', 'الاسم', 'القاعدة', 'مثال (5=0101, 6=0110)'],
          headersEn: ['Operator', 'Name', 'Rule', 'Example (5=0101, 6=0110)'],
          rows: [
            { ar: ['&', 'Bitwise AND', '1 لو الاتنين 1، غير كده 0', '0101 & 0110 = 0100 (4)'], en: ['&', 'Bitwise AND', '1 only if both bits are 1', '0101 & 0110 = 0100 (4)'] },
            { ar: ['|', 'Bitwise OR', '1 لو واحد على الأقل 1', '0101 | 0110 = 0111 (7)'], en: ['|', 'Bitwise OR', '1 if at least one bit is 1', '0101 | 0110 = 0111 (7)'] },
            { ar: ['^', 'Bitwise XOR', '1 لو مختلفين، 0 لو متشابهين', '0101 ^ 0110 = 0011 (3)'], en: ['^', 'Bitwise XOR', '1 if bits differ, 0 if same', '0101 ^ 0110 = 0011 (3)'] },
            { ar: ['>>', 'Right Shift', 'إزاحة يمين (قسمة على 2)', '5 >> 1 = 0010 (2)'], en: ['>>', 'Right Shift', 'Shifts bits right (÷ 2)', '5 >> 1 = 0010 (2)'] },
            { ar: ['<<', 'Left Shift', 'إزاحة شمال (ضرب في 2)', '5 << 1 = 1010 (10)'], en: ['<<', 'Left Shift', 'Shifts bits left (× 2)', '5 << 1 = 1010 (10)'] }
          ]
        },
        code: `// Final Exam Example: a = 7 (0111), b = 2 (0010)
case '&': cout << (a & b); break;  // 0111 & 0010 = 0010 => 2
case '|': cout << (a | b); break;  // 0111 | 0010 = 0111 => 7`
      }
    ],
    quickCheck: [
      {
        qAr: 'لو شيلنا كلمة default من switch، هل يظهر Error؟',
        qEn: 'If we remove "default" from switch, does it give an error?',
        aAr: 'لا (No) — لأن break و default اختياريين.',
        aEn: 'No — break and default are optional in C++.'
      },
      {
        qAr: 'احسب ناتج: a = 3, b = 2 لـ (a & b) و (a | b)؟',
        qEn: 'For a = 3, b = 2, what are (a & b) and (a | b)?',
        aAr: '3 = 011 و 2 = 010 ← (3 & 2) = 2، و (3 | 2) = 3.',
        aEn: '3 = 011, 2 = 010 -> (3 & 2) = 2, and (3 | 2) = 3.'
      }
    ]
  },
  {
    id: 'lec-4',
    number: '04',
    titleAr: 'الحلقات التكرارية (Loops) والمصفوفات (Arrays)',
    titleEn: 'Loops (for / while / do..while) & Arrays',
    subtitleAr: 'الفرق بين break و continue، وحساب index وآخر عنصر في الـ Array',
    subtitleEn: 'Pre-test vs Post-test loops, break vs continue, and 1D/2D Array indexing.',
    color: 'amber',
    estimatedMinutes: 25,
    tldrAr: 'نصف أسئلة تشريح الكود تسأل عن الـ for loop والـ Array: التعريف، تغيير القيم، index آخر عنصر، وجملة الجمع.',
    tldrEn: 'Covers loop types and array dissection questions: declaration, initialization, last index (size - 1), and summation.',
    sections: [
      {
        titleAr: '1. أنواع الـ Loops: Pre-test vs Post-test',
        titleEn: '1. Loop Types: Pre-test vs Post-test',
        bodyAr: 'في C++ توجد 3 حلقات تكرارية:',
        bodyEn: 'C++ has three loop constructs:',
        bullets: [
          { label: 'for loop', textAr: 'تُستخدم عند معرفة عدد التكرارات (Pre-test).', textEn: 'Used when iteration count is known (Pre-test loop).' },
          { label: 'while loop', textAr: 'تفحص الشرط قبل التنفيذ (Pre-test). قد لا تنفذ ولا مرة.', textEn: 'Checks condition before body (Pre-test). May run 0 times.' },
          { label: 'do...while loop', textAr: 'تنفذ ثم تفحص الشرط (Post-test). تنفذ مرة واحدة على الأقل.', textEn: 'Executes body first then checks condition (Post-test). Runs at least once.' },
          { label: 'break vs continue', textAr: 'break تخرج من اللوب نهائياً؛ continue تتخطى اللفة الحالية فقط.', textEn: 'break exits the loop completely; continue skips only the current iteration.' }
        ]
      },
      {
        titleAr: '2. المصفوفات (Arrays)',
        titleEn: '2. Arrays (1D & 2D)',
        bodyAr: 'الـ Array مجموعة خانات متساوية في الذاكرة من نفس النوع، والترقيم (Index) يبدأ من 0:',
        bodyEn: 'An array stores homogeneous elements in contiguous memory, indexed starting from 0:',
        bullets: [
          { label: 'Array Declaration', textAr: 'int arr[] = {11, 23, 33, 54, 25};', textEn: 'int arr[] = {11, 23, 33, 54, 25};' },
          { label: 'Index of Last Element', textAr: 'عدد العناصر ناقص 1 (5 عناصر ← آخر index هو 4).', textEn: 'Always (size - 1). For 5 elements, last index is 4.' },
          { label: 'Array Size Formula', textAr: 'int n = sizeof(arr) / sizeof(arr[0]);', textEn: 'int n = sizeof(arr) / sizeof(arr[0]);' },
          { label: '2D Array (Matrix)', textAr: 'مثل int x[3][2]; (3 صفوف × عمودين) وتُقرأ بـ Nested loop.', textEn: 'e.g. int x[3][2]; (3 rows × 2 columns), traversed using nested loops.' }
        ],
        code: `int arr[] = {11, 23, 33, 54, 25}; // 5 elements: index 0..4
// arr[2] = 33 (3rd element), arr[4] = 25 (last element, index = 4)

int n = sizeof(arr) / sizeof(arr[0]); // 5
int sum = 0;
for (int i = 0; i < n; i++) {
    sum += arr[i]; // Summation statement
}`
      }
    ],
    quickCheck: [
      {
        qAr: 'في المصفوفة {11, 23, 33, 54, 25}، قيمة التالت والأخير، و index الأخير؟',
        qEn: 'In {11, 23, 33, 54, 25}, what are the 3rd & last values, and the last index?',
        aAr: 'التالت = 33، الأخير = 25، و index الأخير = 4.',
        aEn: '3rd = 33, Last = 25, Last index = 4.'
      },
      {
        qAr: 'أي Loop تنفذ مرة على الأقل حتى لو الشرط غلط؟',
        qEn: 'Which loop executes at least once even if the condition is false?',
        aAr: 'do...while (لأنها Post-test).',
        aEn: 'do...while (Post-test loop).'
      }
    ]
  },
  {
    id: 'lec-6',
    number: '06',
    titleAr: 'الدوال، الـ Overloading، الـ Recursion، الـ Pointers والـ OOP',
    titleEn: 'Functions, Overloading, Recursion, Pointers & OOP',
    subtitleAr: 'المحاضرة الأهم: 80% من أسئلة كود الفاينل مبنية عليها',
    subtitleEn: 'The core lecture behind 80% of the code dissection questions in the exam.',
    color: 'rose',
    estimatedMinutes: 30,
    tldrAr: 'تغطي: Return vs Void، Overloading، Recursion، Pointers (* و &)، Class vs Object، والـ Constructors.',
    tldrEn: 'Covers Return vs Void functions, Overloading, Recursion, Pointers (* &), Class vs Object, and Constructors.',
    sections: [
      {
        titleAr: '1. الدوال: Void vs Return',
        titleEn: '1. Functions: Void vs Return',
        bodyAr: 'الدالة كتلة كود باسم محدد لتنفيذ مهمة معينة:',
        bodyEn: 'A function is a named block of code that performs a specific task:',
        bullets: [
          { label: 'Non-return (void)', textAr: 'لا ترجع قيمة، وتبدأ بـ void. استدعاؤها: calc.sum();', textEn: 'Returns nothing, declared with void. Call: calc.sum();' },
          { label: 'Return Function', textAr: 'تبدأ بنوع بيانات (int, float) وتستخدم return. استدعاؤها: calc.multiply()', textEn: 'Starts with a data type (int, float) and returns a value. Call: calc.multiply()' }
        ]
      },
      {
        titleAr: '2. الـ Function Overloading & Recursion',
        titleEn: '2. Function Overloading & Recursion',
        bodyAr: 'مفهومان أساسيان في سؤال 2 وسؤال 4:',
        bodyEn: 'Two core concepts tested directly in Q2 and Q4:',
        bullets: [
          { label: 'Function Overloading', textAr: 'دالتان أو أكثر بنفس الاسم وباراميترات مختلفة.', textEn: 'Multiple functions sharing the same name with different parameter lists.' },
          { label: 'Recursion', textAr: 'دالة تستدعي نفسها داخل جسمها حتى تصل لشرط التوقف.', textEn: 'A function that calls itself inside its own body until reaching a base case.' }
        ],
        code: `// Overloading: same name, different parameters
float multiply() { return a * b; }
int multiply(int a, int b, int c) { return a * b * c; }

// Recursion: function calling itself
int calcPower(int a, int b) {
    if (b != 0) return (a * calcPower(a, b - 1));
    else return 1;
}`
      },
      {
        titleAr: '3. المؤشرات (Pointers): * و &',
        titleEn: '3. Pointers (* and &)',
        bodyAr: 'الـ Pointer متغير يخزن عنوان ذاكرة (Memory Address) لمتغير آخر:',
        bodyEn: 'A pointer is a variable that stores the memory address of another variable:',
        bullets: [
          { label: 'Syntax Alternatives', textAr: 'int *ptr; أو int* ptr; أو int * ptr;', textEn: 'int *ptr;  or  int* ptr;  or  int * ptr;' },
          { label: 'Reference (&)', textAr: 'ترجع عنوان المتغير في الذاكرة.', textEn: 'Returns the memory address of a variable.' },
          { label: 'Dereference (*)', textAr: 'ترجع القيمة المخزنة داخل العنوان.', textEn: 'Returns the value stored at that memory address.' },
          { label: 'Function Pointer', textAr: 'void (*fptr)(int, int);', textEn: 'void (*fptr)(int, int);' }
        ]
      },
      {
        titleAr: '4. الـ OOP: Class، Object & Constructors',
        titleEn: '4. OOP: Class, Object & Constructors',
        bodyAr: 'الـ Class هو المخطط (Blueprint) ولا يحجز ذاكرة، والـ Object هو النسخة الفعلية (Instance) ويحجز ذاكرة:',
        bodyEn: 'A Class is a blueprint (takes no memory), while an Object is an instance of a class (takes memory):',
        bullets: [
          { label: 'Access Specifiers', textAr: 'public (عام), private (خاص بالكلاس), protected (للكلاس والوراثة).', textEn: 'public (accessible outside), private (inside class only), protected (class + derived).' },
          { label: 'Constructor', textAr: 'دالة بنفس اسم الكلاس بدون return type وتعمل تلقائياً عند إنشاء Object.', textEn: 'Special method with the same name as the class, no return type, called automatically when an object is created.' },
          { label: 'Constructor Types', textAr: 'Default / Parameterized / Copy / Dynamic (new) + Destructor (~ClassName).', textEn: 'Default (non-parametric), Parameterized, Copy, Dynamic (new), and Destructor (~ClassName).' }
        ],
        examTrapAr: 'سؤال متكرر: "To get the results of class, what is the thing created?" الإجابة: Object! ولإنشاء واحد إضافي: Calculator calc2;',
        examTrapEn: 'Exam FAQ: "To get the results of class, what is created?" -> Object (Calculator calc;). Create another -> Calculator calc2;'
      }
    ],
    quickCheck: [
      {
        qAr: 'ما هي الصيغة البديلة لتعريف البوينتر int *ptr;؟',
        qEn: 'What is another valid syntax for "int *ptr;"?',
        aAr: 'int* ptr; (أو int * ptr;)',
        aEn: 'int* ptr; (or int * ptr;)'
      },
      {
        qAr: 'ما الذي يُنشأ من الكلاس للحصول على نتائجه؟',
        qEn: 'What is created from a class to get its results?',
        aAr: 'Object (مثل Calculator calc;).',
        aEn: 'An Object (e.g., Calculator calc;).'
      }
    ]
  }
];
