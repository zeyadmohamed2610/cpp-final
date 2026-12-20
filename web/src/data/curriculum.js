export const LECTURES = [
  {
    id: 'lec-0',
    number: '00',
    titleAr: 'أساسيات الكمبيوتر والـ Problem Solving والـ Flowchart',
    titleEn: 'Computer Fundamentals, Problem Solving & Flowcharts',
    subtitleAr: 'من الصفر: مكونات الكمبيوتر، لغات البرمجة، الـ Problem Solving، الخوارزميات، ورموز الـ Flowchart',
    subtitleEn: 'Computer architecture, programming paradigms, problem-solving models, algorithms, and flowcharts.',
    estimatedMinutes: 25,
    image: 'images/arch_diagram.jpg',
    imageCaptionAr: 'مخطط تدفق البيانات بين وحدات الكمبيوتر الأربع',
    imageCaptionEn: 'Data flow across the 4 core computer units',
    sections: [
      {
        titleAr: '1. يعني إيه Computer ومكوناته الـ 4؟',
        titleEn: '1. What is a Computer & Its 4 Core Units?',
        bodyAr: 'الكمبيوتر جهاز إلكتروني يخزن البيانات ويسترجعها ويعالجها عبر تعليمات مبرمجة (Hardware + Software). كل كمبيوتر يتكون من 4 وحدات:',
        bodyEn: 'An electronic device that stores, retrieves, and processes data via instructions, composed of hardware and software across 4 core units:',
        bullets: [
          {
            label: 'Input Unit',
            textAr: 'تستقبل البيانات من المستخدم (Keyboard, Mouse, Microphone, Scanner, Barcode Reader, Light Pen, Joystick) وتحولها إلى Binary Code (0 و 1).',
            textEn: 'Gets data from user devices (keyboard, mouse, mic, scanner, barcode reader, light pen, joystick) and converts it into binary code.'
          },
          {
            label: 'Output Unit',
            textAr: 'تحول نتائج المعالجة من Binary إلى شكل يفهمه البشر (Screen, Printer, Speakers, Control other devices).',
            textEn: 'Converts binary processing results into human-readable output (screen, printer, speakers, controlling devices).'
          },
          {
            label: 'Memory Unit',
            textAr: 'تنقسم قسمين: Primary Memory (داخلية وسريعة وسعة قليلة: RAM متطايرة Volatile يعني مؤقتة وتتمسح أول ما الجهاز يفصل، و ROM) و Secondary Memory (خارجية دائمة ورخيصة وبسعة كبيرة).',
            textEn: 'Divided into Primary Memory (internal, rapid access, low capacity: volatile RAM — temporary, lost on power off — & ROM) and Secondary Memory (external, permanent, cheap, high capacity).'
          },
          {
            label: 'CPU (Processor)',
            textAr: 'ينفذ كل العمليات الحسابية والمنطقية، ويتكون من: ALU (Arithmetic & Logical Unit: الحسابات + - * / والمقارنات > < ويسمى Brain of the computer) و Control Unit (ينظم ويشرف على تنفيذ المهام وينسق بين المكونات).',
            textEn: 'Performs all processing via two subparts: ALU (math & logical comparisons, the "brain" of the computer) and Control Unit (organizes, supervises, and coordinates).'
          }
        ],
        examTrapAr: 'في الـ MCQ: الذاكرة المتطايرة (Volatile) هي RAM، و"مخ الكمبيوتر" المسؤول عن الحسابات والقرارات المنطقية هو ALU.',
        examTrapEn: 'Exam Key: RAM is volatile primary memory; the ALU is the "brain" handling math & logical decisions.'
      },
      {
        titleAr: '2. Hardware vs Software وأنواع الـ System Software',
        titleEn: '2. Hardware vs Software & System Software Types',
        bodyAr: 'الـ Hardware هو الأجزاء المادية الملموسة (Tangible)، أما الـ Software فهو الأجزاء غير الملموسة (Intangible) أي البرامج والتعليمات:',
        bodyEn: 'Hardware includes all tangible parts; Software includes intangible programs and instructions:',
        bullets: [
          { label: 'Operating System', textAr: 'يدير التفاعل بين المستخدم والهاردوير (Windows, Linux).', textEn: 'Manages user-hardware interaction and controls system parts (Windows, Linux).' },
          { label: 'Language Processors', textAr: 'تحوّل كود المبرمج (Source Code) إلى لغة الآلة (Machine Code).', textEn: 'Converts user source code into machine code.' },
          { label: 'System Utilities', textAr: 'تحافظ على أمان وكفاءة الجهاز (Antivirus, File Management Tools).', textEn: 'Maintains smooth operation and system safety (Antivirus, File Management).' },
          { label: 'Device Drivers', textAr: 'تعليمات تشغيل قطع الهاردوير.', textEn: 'Instructions required to run hardware devices.' },
          { label: 'Application Software', textAr: 'تؤدي مهمة محددة للمستخدم (MS-Excel, PowerPoint, Chrome).', textEn: 'Performs a specific user task (MS-Excel, PowerPoint, Google Chrome).' }
        ]
      },
      {
        titleAr: '3. تطبيقات الكمبيوتر وتصنيفاته التلاتة',
        titleEn: '3. Computer Applications & 3 Classifications',
        bodyAr: 'يُستخدم الكمبيوتر لحل المشكلات المعقدة بسرعة في: المنزل (Games, Tele-working, Banking)، التعليم (CBT, MOOCs, Blended/Adaptive/Synchronous/Asynchronous e-learning)، المكاتب (CAD, Stock Control, Payroll)، والحياة اليومية. ويُصنف حسب 3 معايير:',
        bodyEn: 'Used in Home, Education (CBT, MOOCs, Blended/Adaptive/Synchronous/Asynchronous e-learning), Office (CAD, Stock Control, Payroll), and Daily Life. Classified by 3 criteria:',
        table: {
          headersAr: ['التصنيف حسب', 'الأنواع', 'التفاصيل المهمة للامتحان'],
          headersEn: ['Classified By', 'Types', 'Key Exam Details'],
          rows: [
            {
              ar: ['الحجم (Size)', 'Supercomputers / Mainframe / Minicomputers / PCs (Microcomputers)', 'Supercomputer يُقاس بعشرات الملايين من التعليمات في الثانية (MIPS: Million Instructions Per Second)؛ Mainframe يخدم أكثر من 100 مستخدم معاً؛ Minicomputer به أكثر من CPU.'],
              en: ['Size', 'Supercomputers / Mainframe / Minicomputers / PCs (Microcomputers)', 'Supercomputers measured in tens of millions of MIPS (Million Instructions Per Second); Mainframes handle 100+ concurrent users; Minicomputers connect >1 CPU.']
            },
            {
              ar: ['نوع البيانات (Data Type)', 'Analog / Digital / Hybrid', 'Analog يعالج بيانات متصلة (فولت، تيار، حرارة)؛ Digital يعالج 0 و 1؛ Hybrid يجمع سرعة Analog ودقة وذاكرة Digital.'],
              en: ['Data Type', 'Analog / Digital / Hybrid', 'Analog processes continuous physical data; Digital processes discrete 0s and 1s; Hybrid combines analog speed with digital accuracy/memory.']
            },
            {
              ar: ['عدد المستخدمين (Users)', 'Single-user / Multi-user / Network', 'Network عبارة عن أجهزة مستقلة مترابطة يتشاركها عدة مستخدمين.'],
              en: ['No. of Users', 'Single-user / Multi-user / Network', 'Network: interconnected autonomous computers shared by multiple users.']
            }
          ]
        }
      },
      {
        titleAr: '4. لغات البرمجة ومقارنة Structured vs OOP',
        titleEn: '4. Programming Languages: Low-Level vs High-Level (Structured vs OOP)',
        bodyAr: 'لغة البرمجة هي الوسيط (Mediator) بين الإنسان والكمبيوتر (Man and computer). تنقسم إلى Low-Level (Machine بـ 0 و 1، و Assembly بكلمات اختصار إنجليزية بدل الأصفار اسمها Mnemonics مثل LOAD, CLR, MOV, PUSH) و High-Level (كلمات إنجليزية تنقسم إلى Structured/Modular و OOP):',
        bodyEn: 'A programming language is a mediator between Man and computer: Low-Level (Machine: 0s/1s; Assembly: short English mnemonic codes like LOAD, CLR, MOV, PUSH) and High-Level (English words: Structured/Modular vs OOP):',
        table: {
          headersAr: ['وجه المقارنة', 'Structured (Modular) Programming', 'Object-Oriented Programming (OOP)'],
          headersEn: ['Feature', 'Structured (Modular) Programming', 'Object-Oriented Programming (OOP)'],
          rows: [
            { ar: ['المفهوم الأساسي', 'يقسم البرنامج إلى Functions / Modules؛ البيانات منفصلة عن السلوك', 'يعتمد على Object يحتوي البيانات والسلوك (Data + Behavior) من Class'], en: ['Core Concept', 'Divides program into functions/modules; data separated from behavior', 'Based on objects encapsulating data & behavior; Class is blueprint'] },
            { ar: ['التعديل وإعادة الاستخدام', 'صعب التعديل وصعب إعادة الاستخدام', 'سهل التعديل وسهل إعادة الاستخدام'], en: ['Modify & Reuse', 'Difficult to modify and reuse code', 'Easier to modify and reuse code'] },
            { ar: ['الأمان و Access Specifiers', 'لا يوجد Access Specifiers — البيانات غير مؤمّنة', 'يوجد public, private, protected — البيانات مؤمّنة (Secure)'], en: ['Security & Access', 'No access specifiers — data is not secured', 'Has public, private, protected — data is secure'] },
            { ar: ['أمثلة اللغات', 'BASIC, FORTRAN, COBOL, ALGOL, Pascal, C', 'C++, Java, Python, C#, JavaScript, PHP, Ruby, Dart, Swift'], en: ['Examples', 'BASIC, FORTRAN, COBOL, ALGOL, Pascal, C', 'C++, Java, Python, C#, JavaScript, PHP, Ruby, Dart, Swift'] }
          ]
        },
        examTrapAr: 'أسئلة امتحان متكررة بالنص: "LOAD is command for?" ← Assembly. "PHP is?" ← OOP. "Divides program into functions/modules?" ← Modular programming.',
        examTrapEn: 'Exam FAQ: "LOAD is command for?" -> Assembly. "PHP is?" -> OOP. "Divides program into functions?" -> Modular programming.'
      },
      {
        titleAr: '5. الـ Problem Solving وجداول الاختيار (السؤال الأول)',
        titleEn: '5. Problem Solving Model, RCA, Decision Matrix & Cost-Benefit (Q1)',
        bodyAr: 'المشكلة (Problem) هي الفجوة بين التوقعات والواقع. خطوات الحل 6: (1) Define the Problem، (2) Determine Root Cause (RCA)، (3) Develop Alternatives، (4) Select a Solution، (5) Implement، (6) Evaluate Outcome.',
        bodyEn: 'A problem is the gap between expectations and reality. 6-step model: Define -> RCA (identifying problem) -> Alternatives -> Select (Decision Matrix / Cost-Benefit) -> Implement -> Evaluate.',
        bullets: [
          { label: 'Decision Matrix Formula', textAr: 'Score = Weight × Rating. لو ناقص Weight = Score ÷ Rating. أفضل حل هو أعلى مجموع Scores.', textEn: 'Score = Weight × Rating. Missing Weight = Score ÷ Rating. Best solution has the highest total score.' },
          { label: 'Cost-Benefit Ratio Formula', textAr: 'Ratio = Total Benefits ÷ Total Costs. Benefits = Costs × Ratio. أفضل حل هو أعلى Ratio.', textEn: 'Ratio = Total Benefits ÷ Total Costs. Benefits = Costs × Ratio. Best solution has the highest ratio.' }
        ]
      },
      {
        titleAr: '6. الـ Algorithm ورموز الـ Flowchart (السؤال الثالث)',
        titleEn: '6. Algorithms, Constructs & Flowchart Symbols (Q3)',
        bodyAr: 'الـ Algorithm خطوات متسلسلة (Sequential steps) بخصائص 5: Finiteness (ينتهي)، Definiteness (واضح)، Effectiveness (قابل للتنفيذ)، Input/Output، Generality (عام). والتركيبات البرمجية 3: Sequence، Decision (Binary)، Repetition (Pre-test يفحص الشرط أولاً، و Post-test يفحصه في النهاية).',
        bodyEn: 'An algorithm is sequential steps with 5 properties (Finiteness, Definiteness, Effectiveness, I/O, Generality) and 3 constructs (Sequence, Decision, Repetition: Pre-test vs Post-test).',
        table: {
          headersAr: ['الشكل (Symbol)', 'الاسم', 'الوظيفة'],
          headersEn: ['Symbol', 'Name', 'Function'],
          rows: [
            { ar: ['بيضاوي (Oval)', 'Start / Stop', 'بداية ونهاية البرنامج'], en: ['Oval', 'Start / Stop', 'Indicates START or STOP of the program'] },
            { ar: ['متوازي أضلاع (Parallelogram)', 'Input / Output', 'عمليات INPUT, READ, PRINT, Display'], en: ['Parallelogram', 'Input / Output', 'Represents INPUT, READ, PRINT, Display'] },
            { ar: ['مستطيل (Rectangle)', 'Process', 'العمليات الحسابية مثل Avg = (a+b+c)/3 أو i = 2'], en: ['Rectangle', 'Process', 'Processing & arithmetic operations (e.g. i = 2, i = i + 1)'] },
            { ar: ['معيّن (Diamond)', 'Decision Box', 'اختبار الشروط والقرارات (Yes/No أو True/False)'], en: ['Diamond', 'Decision Box', 'Tests conditions and branches (Yes/No or True/False)'] },
            { ar: ['دائرة صغيرة (Circle) + أسهم', 'On-page Connector & Flow Lines', 'ربط أجزاء الخريطة وتحديد اتجاه السير'], en: ['Circle + Arrows', 'On-page Connector & Flow Lines', 'Joins flowchart parts and shows execution direction'] }
          ]
        },
        code: `// Prime Number Flowchart Logic (Exam Q3)
// 11.Start -> 1.Input number -> 2.i = 2 -> 3.If (i < number)?
//    No  -> 10.Display "prime number" -> 12.Stop
//    Yes -> 4.If (number % i == 0)?
//           Yes -> 8.Display "not a prime number" -> 12.Stop
//           No  -> 5.i = i + 1 -> Loop back to step 3`
      },
      {
        titleAr: '7. إزاي ترسم Flowchart أو تكتب Algorithm لأي حاجة في المنهج؟ (تريكات التمثيل)',
        titleEn: '7. How to Convert ANY C++ Construct into a Flowchart & Algorithm',
        bodyAr: 'عشان تمثل أي برنامج في الامتحان بـ Flowchart أو Algorithm من غير ما تتلخبط، اتبع القواعد الثابتة دي:',
        bodyEn: 'Follow these exact mapping rules to turn any C++ construct into a Flowchart or Algorithm:',
        bullets: [
          {
            label: 'if / else (Decision)',
            textAr: 'تتحول لـ Diamond جواه الشرط، يخرج منه سهمين: سهم Yes/True ينفذ مستطيل أو متوازي أضلاع، وسهم No/False ينفذ فرع الـ else، وبعدين الاتنين يتجمعوا في خط واحد رايح لـ Stop.',
            textEn: 'Drawn as a Diamond with the condition, branching into Yes/True and No/False paths that merge back before Stop.'
          },
          {
            label: 'switch (Multi-Decision)',
            textAr: 'كل case عبارة عن Diamond ورا التاني (أو Diamond طالع منه فروع لكل قيمة) وفي الآخر فرع default.',
            textEn: 'Represented as chained Diamonds checking each case value in order, ending with a default branch.'
          },
          {
            label: 'for / while (Pre-test Loop)',
            textAr: 'تبدأ بمستطيل فيه قيمة العداد المبدئية (مثلاً i = 1)، بعده Diamond فيه الشرط (i < 4)، سهم Yes يدخل جوا الجسم ومستطيل الزيادة (i++) ثم يرجع بسهم لفوق للـ Diamond، وسهم No يطلع برا اللوب.',
            textEn: 'Start with a Rectangle for initialization (i = 1) -> Diamond for condition (i < 4) -> Yes runs body & increment (i++) and loops back above the Diamond; No exits.'
          },
          {
            label: 'do...while (Post-test Loop)',
            textAr: 'العكس تماماً: جسم اللوب (Rectangle) ييجي الأول فوق، وبعده تحت ييجي الـ Diamond بتاع الشرط. لو True يرجع لفوق، ولو False يخرج.',
            textEn: 'Body Rectangle comes FIRST, followed by the condition Diamond at the bottom; loops back up on True, exits on False.'
          },
          {
            label: 'Algorithm Rules',
            textAr: 'اكتب خطوات مرقمة: Step 1: Start -> Step 2: Read inputs -> Step 3: If condition then ... (or Repeat while ...) -> Step 4: Print output -> Step 5: Stop.',
            textEn: 'Write numbered steps: Step 1: Start -> Step 2: Read inputs -> Step 3: If/Repeat logic -> Step 4: Print output -> Step 5: Stop.'
          }
        ]
      }
    ],
    summaryAr: [
      'الكمبيوتر 4 وحدات: Input، Output، Memory (RAM متطايرة / ROM / Secondary دائمة)، و CPU (ALU للمنطق والحساب + Control Unit للإدارة).',
      'لغات البرمجة: Low-Level (Machine 0/1 و Assembly بـ LOAD/MOV) و High-Level (Structured/Modular تقسم دوال vs OOP تعتمد على Class و Object ولها Access Specifiers).',
      'جداول السؤال الأول: Score = Weight × Rating (Decision Matrix)، و Ratio = Benefits ÷ Costs (Cost-Benefit)، و RCA لتحديد المشكلة (identifying problem).',
      'رموز Flowchart: Oval (بداية/نهاية)، Parallelogram (إدخال/إخراج)، Rectangle (عملية)، Diamond (شرط/قرار)، وفي خريطة Prime Number يبدأ i=2 وتعود اللوب من i=i+1 إلى i<number.'
    ],
    summaryEn: [
      '4 Computer Units: Input, Output, Memory (Volatile RAM / ROM / Permanent Secondary), and CPU (ALU + Control Unit).',
      'Languages: Low-Level (Machine 0/1 & Assembly mnemonics LOAD/MOV) vs High-Level (Modular functions vs OOP objects/classes with security).',
      'Exam Q1 Formulas: Score = Weight × Rating (Decision Matrix), Ratio = Benefits ÷ Costs (Cost-Benefit), RCA = identifying problem.',
      'Flowchart Symbols: Oval (Start/Stop), Parallelogram (I/O), Rectangle (Process), Diamond (Decision). Prime Number starts i=2 and loops via i=i+1.'
    ],
    quickCheck: [
      {
        qAr: 'في خريطة Prime Number، لو number = 5، ما محتوى خطوة (3) وما ناتج خطوة (4)؟',
        qEn: 'In the Prime Number flowchart, if number = 5, what is step (3) and the result of step (4)?',
        aAr: 'خطوة (3): 2 < 5 (True)، وخطوة (4): 5 % 2 = 1.',
        aEn: 'Step (3): 2 < 5 (True), and step (4): 5 % 2 = 1.'
      },
      {
        qAr: 'ما الفرق بين Pre-test loop و Post-test loop؟',
        qEn: 'What is the difference between Pre-test and Post-test loops?',
        aAr: 'Pre-test تفحص الشرط في البداية (for / while)؛ Post-test تفحصه في النهاية (do...while).',
        aEn: 'Pre-test checks condition at the start (for/while); Post-test checks at the end (do...while).'
      }
    ]
  },
  {
    id: 'lec-2',
    number: '02',
    titleAr: 'لغة C++: التطبيقات، المميزات، المكتبات، وأنواع الأخطاء',
    titleEn: 'C++ Language: Applications, Features, Libraries & Errors',
    subtitleAr: 'كل تفاصيل المحاضرة الثانية: الـ 10 تطبيقات، الـ 12 ميزة، المكتبات، المتغيرات، وأنواع الأخطاء',
    subtitleEn: 'All 10 C++ applications, 12 core features, libraries, namespaces, variables, and error types.',
    estimatedMinutes: 22,
    sections: [
      {
        titleAr: '1. تعريف C++ وتطبيقاتها الـ 10 في الواقع',
        titleEn: '1. C++ Definition & 10 Real-World Applications',
        bodyAr: 'أنشأها Bjarne Stroustrup عام 1979 في Bell Labs كتطوير للغة C (سُميت C with classes). هي لغة Case-sensitive (الحروف الكبيرة تختلف عن الصغيرة) ومصممة للأنظمة الكبيرة والمحدودة الموارد. أهم تطبيقاتها:',
        bodyEn: 'Created by Bjarne Stroustrup in 1979 at Bell Labs as "C with classes". It is case-sensitive and built for large, resource-constrained systems:',
        bullets: [
          { label: '1. Operating Systems', textAr: 'Windows و macOS و Linux مبنيون بـ C/C++ لقربهما من الهاردوير.', textEn: 'Windows, macOS, and Linux kernels are built in C/C++.' },
          { label: '2. Browsers & 3. Graphics', textAr: 'محركات المتصفحات والألعاب وبرامج الرؤية الحاسوبية لتقليل التأخير والبطء (Latency).', textEn: 'Browser rendering engines, heavy graphics, and computer vision for low latency (minimal delay).' },
          { label: '4. ML Libraries (TensorFlow)', textAr: 'مكتبة TensorFlow تستخدم C++ في الـ Backend لسرعة ضرب المصفوفات الضخمة.', textEn: 'TensorFlow uses C++ as its backend language for fast matrix computations.' },
          { label: '5. Banking & 6. Cloud Systems', textAr: 'الأنظمة البنكية (Infosys Finacle) والأنظمة السحابية والموزعة لدعم تنفيذ أكثر من مهمة في نفس اللحظة (Multithreading).', textEn: 'Core banking (Infosys Finacle) and cloud/distributed storage with multithreading (running multiple tasks concurrently).' },
          { label: '7. Databases (DBMS)', textAr: 'أشهر قواعد البيانات مثل Postgres و MySQL مكتوبة بـ C/C++.', textEn: 'Postgres and MySQL are written in C and C++.' },
          { label: '8. Embedded & 9. Telecom & 10. Compilers', textAr: 'الأجهزة الطبية، الساعات الذكية، Routers و Telephone switches و Space probes و Compilers.', textEn: 'Embedded systems, routers, telephone switches, space probes, and compilers.' }
        ],
        examTrapAr: 'أسئلة MCQ مباشرة من الامتحان: "ML library using C++ as backend?" ← TensorFlow. "Widely used in?" ← routers.',
        examTrapEn: 'Exam MCQs: ML library with C++ backend -> TensorFlow; Networking application -> routers.'
      },
      {
        titleAr: '2. مميزات C++ الـ 12 (انتبه للفرق بين Portable و Platform Dependent!)',
        titleEn: '2. The 12 Features of C++ (Portable vs Platform Dependent)',
        bodyAr: 'تحفظ المميزات دي كويس لأنها بتيجي في الاختيارات بالنص:',
        bodyEn: 'Every feature below appears frequently in exam MCQs:',
        table: {
          headersAr: ['الميزة', 'المعنى الدقيق في المحاضرة'],
          headersEn: ['Feature', 'Exact Meaning in Lecture'],
          rows: [
            { ar: ['Simple & High-Level', 'سهلة التعلم وقريبة من الكلمات الإنجليزية'], en: ['Simple & High-Level', 'Beginner-friendly and closely associated with English words'] },
            { ar: ['Object Oriented', 'تدعم Abstraction, Encapsulation, Inheritance, Polymorphism, Data hiding'], en: ['Object Oriented', 'Supports abstraction, encapsulation, inheritance, polymorphism, data hiding'] },
            { ar: ['Compiler Based', 'تترجم الكود كله بالـ Compiler لذا هي أسرع من Python و Java (Interpreter-based)'], en: ['Compiler Based', 'Compiled language, making it much faster than Python or Java'] },
            { ar: ['Portable', 'ملف الكود (.cpp) يعمل على أجهزة وأنظمة مختلفة بتعديل بسيط أو بدون تعديل'], en: ['Portable', 'Source code (.cpp) runs across different machines with little or no change'] },
            { ar: ['Platform Dependent', 'الملف التنفيذي (.exe) المترجم على Windows لا يعمل على Mac بل على نفس الـ OS فقط'], en: ['Platform Dependent', 'Compiled executable (.exe) only runs on the same OS where it was compiled'] },
            { ar: ['Pointers & Dynamic Memory', 'حجز وإدارة الذاكرة ديناميكياً والتعامل المباشر مع عناوين الذاكرة'], en: ['Pointers & Dynamic Memory', 'Direct memory address access and dynamic memory allocation'] },
            { ar: ['Operator Overloading & Exception Handling & Case Sensitive', 'تخصيص معنى جديد للعوامل، اصطياد الأخطاء، والتفريق بين الحروف الكبيرة والصغيرة'], en: ['Operator Overloading, Exceptions & Case Sensitive', 'Custom operator meanings, error catching, and distinct upper/lower case'] }
          ]
        }
      },
      {
        titleAr: '3. المكتبات (Libraries) وملفات .cpp و .exe و namespace',
        titleEn: '3. Libraries, .cpp vs .exe, and Namespaces',
        bodyAr: 'الكود يُحفظ بامتداد .cpp، والـ Compiler يحوله لملف تنفيذي .exe. لاستيراد مكتبة نستخدم #include:',
        bodyEn: 'Source files use .cpp; compilers build .exe executables. Use #include to import libraries:',
        bullets: [
          { label: 'Based on Definition', textAr: 'Built-in/Standard (تأتي مع اللغة مثل iostream) مقابل User-defined (يطورها آخرون).', textEn: 'Built-in/Standard (included by default) vs User-defined (external/custom).' },
          { label: 'Based on Loading', textAr: 'Static (تُربط وقت Compile وتُدمج في .exe، أسرع) مقابل Dynamic (تُحمّل وقت Runtime).', textEn: 'Static (linked at compile time, self-contained, faster) vs Dynamic (loaded at runtime).' },
          { label: 'C++ Standard Library', textAr: 'Standard Function Library (دوال عامة موروثة من C) و Object Oriented Class Library (كلاسات I/O, String, STL).', textEn: 'Standard Function Library (inherited from C) & Object Oriented Class Library (I/O, String, STL).' },
          { label: 'namespace', textAr: 'نطاق (Scope) يبدأ بكلمة namespace ويضم دوال وكلاسات ومتغيرات (مثل using namespace std;).', textEn: 'A scope declared with namespace containing functions, classes, and variables (e.g. using namespace std;).' }
        ]
      },
      {
        titleAr: '4. الرموز الأساسية وقواعد المتغيرات',
        titleEn: '4. Common Symbols, Variable Rules & Comments',
        bodyAr: 'أسماء الرموز الشائعة في C++، قواعد تسمية المتغيرات، وأنواع التعليقات:',
        bodyEn: 'Common C++ symbol names, variable naming rules, and comment types:',
        bullets: [
          { label: 'Variable Naming Rules', textAr: 'تقبل الحروف والأرقام و _ فقط؛ تبدأ بحرف أو _؛ حساسة لحالة الحرف (myVar != myvar)؛ بدون مسافات أو رموز (! # %)؛ وبدون كلمات محجوزة مثل int.', textEn: 'Letters, digits, underscores only; must start with letter or _; case-sensitive; no spaces or special chars (! # %); no reserved keywords like int.' },
          { label: 'Single & Multi-line Comments', textAr: 'التعليقات لا تُنفذ: تعليق السطر الواحد يبدأ بـ // ، وتعليق عدة أسطر يبدأ بـ /* وينتهي بـ */.', textEn: 'Comments are ignored by compiler: Single-line (//) and Multi-line (/* ... */).' }
        ],
        table: {
          headersAr: ['الرمز / الاختصار', 'الاسم بالإنجليزي', 'الوظيفة'],
          headersEn: ['Symbol / Escape', 'Name', 'Meaning'],
          rows: [
            { ar: [';  ,  :  #', 'Semicolon, Comma, Colon, Hash', 'إنهاء الجمل والفصل واستيراد المكتبات'], en: [';  ,  :  #', 'Semicolon, Comma, Colon, Hash', 'Statement end, separator, preprocessor'] },
            { ar: ['{}  ()  <>', 'Braces, Parenthesis, Angular brackets', 'جسم الدوال، الأقواس، وأقواس المكتبات'], en: ['{}  ()  <>', 'Braces, Parenthesis, Angular brackets', 'Blocks, parameters, include headers'] },
            { ar: ['\\n   \\t', 'New line & Horizontal tab', 'سطر جديد و مسافة Tab'], en: ['\\n   \\t', 'New line & Horizontal tab', 'Moves to next line / next tab stop'] },
            { ar: ['\\a   \\b   \\r', 'Alarm, Backspace, Return', 'صوت تنبيه، مسح حرف للخلف، بداية السطر'], en: ['\\a   \\b   \\r', 'Alarm, Backspace, Return', 'Beep, move left 1 char, line start'] },
            { ar: ['\\\\   \\\'   \\"', 'Backslash, Single/Double quote', 'طباعة العلامات الخاصة داخل النص'], en: ['\\\\   \\\'   \\"', 'Backslash, Single/Double quote', 'Prints literal \\, \', or " inside strings'] }
          ]
        }
      },
      {
        titleAr: '5. أنواع البيانات الأساسية وأحجامها (Basic Data Types)',
        titleEn: '5. Basic Data Types & Sizes',
        bodyAr: 'يحدد نوع البيانات حجم ومساحة التخزين للمتغير في الذاكرة:',
        bodyEn: 'Each data type specifies the memory size and format of stored values:',
        table: {
          headersAr: ['نوع البيانات', 'الحجم في الذاكرة', 'الاستخدام'],
          headersEn: ['Data Type', 'Size', 'Description'],
          rows: [
            { ar: ['boolean (bool)', '1 byte', 'يخزن قيمة true أو false'], en: ['boolean (bool)', '1 byte', 'Stores true or false values'] },
            { ar: ['char', '1 byte', 'يخزن حرفاً واحداً أو رقماً أو قيمة ASCII'], en: ['char', '1 byte', 'Stores a single character/letter/number or ASCII value'] },
            { ar: ['int', '2 or 4 bytes', 'يخزن أرقاماً صحيحة بدون كسور'], en: ['int', '2 or 4 bytes', 'Stores whole numbers without decimals'] },
            { ar: ['float', '4 bytes', 'أرقام عشرية (تكفي 6–7 أرقام عشرية)'], en: ['float', '4 bytes', 'Fractional numbers (6–7 decimal digits)'] },
            { ar: ['double', '8 bytes', 'أرقام عشرية بدقة عالية (تكفي 15 رقماً عشرياً)'], en: ['double', '8 bytes', 'Fractional numbers (15 decimal digits)'] }
          ]
        }
      },
      {
        titleAr: '6. العوامل الحسابية، التعيين، المقارنة، والمنطقية (Operators)',
        titleEn: '6. Arithmetic, Assignment, Comparison & Logical Operators',
        bodyAr: 'جميع العوامل الأساسية في C++ وأمثلة استخدامها:',
        bodyEn: 'All core operator groups in C++:',
        table: {
          headersAr: ['الفئة (Category)', 'العوامل (Operators)', 'أمثلة'],
          headersEn: ['Category', 'Operators', 'Examples'],
          rows: [
            { ar: ['Arithmetic (الحسابية)', '+  -  *  /  % (Modulus باقي القسمة)  ++  --', 'x % y (باقي القسمة) | ++x (زيادة 1) | --x (نقصان 1)'], en: ['Arithmetic', '+  -  *  /  % (Modulus)  ++  --', 'x % y (remainder) | ++x (increment) | --x (decrement)'] },
            { ar: ['Assignment (التعيين)', '=  +=  -=  *=  /=  %=  &=  |=  ^=  >>=  <<=', 'x += 3 تعني x = x + 3'], en: ['Assignment', '=  +=  -=  *=  /=  %=  &=  |=  ^=  >>=  <<=', 'x += 3 is same as x = x + 3'] },
            { ar: ['Comparison (المقارنة)', '== (يساوي)  != (لا يساوي)  >  <  >=  <=', 'x == y  |  x != y'], en: ['Comparison', '==  !=  >  <  >=  <=', 'x == y  |  x != y'] },
            { ar: ['Logical (المنطقية)', '&& (AND: كلاهما true)  || (OR: أحدهما true)  ! (NOT: يعكس النتيجة)', '!(x < 5 && x < 10)'], en: ['Logical', '&& (Logical AND)  || (Logical OR)  ! (Logical NOT)', '!(x < 5 && x < 10)'] }
          ]
        }
      },
      {
        titleAr: '7. المتغيرات في الذاكرة وأنواع الأخطاء الأربعة',
        titleEn: '7. Variables in Memory & The 4 Types of Errors',
        bodyAr: 'المتغير (Variable) هو حجز مكان في الذاكرة لتخزين قيمة بنوع بيانات محدد (Name, Value, Type). وتوجد 4 أنواع للأخطاء البرمجية:',
        bodyEn: 'A variable reserves a memory location (Name, Value, Type). Program errors fall into 4 types:',
        table: {
          headersAr: ['نوع الخطأ', 'متى يظهر ومعناه؟', 'أمثلة الامتحان'],
          headersEn: ['Error Type', 'Meaning & When It Occurs', 'Exam Examples'],
          rows: [
            { ar: ['Syntax Errors', 'أخطاء قواعد الكتابة أثناء الترجمة (Compile)', 'حذف using namespace std; أو نسيان ; أو حذف int main()'], en: ['Syntax Errors', 'Grammar/syntax violations during compilation', 'Removing using namespace std;, missing ;, or removing int main()'] },
            { ar: ['Logic Errors', 'البرنامج يعمل لكن النتيجة خطأ بسبب المعادلة', 'كتابة + بدل * في حساب مساحة أو متوسط'], en: ['Logic Errors', 'Program runs but produces wrong output', 'Using + instead of * in a formula'] },
            { ar: ['Semantic Errors', 'الجملة صحيحة شكلاً لكن معناها غير منطقي/غير متوافق لغوياً', 'إسناد نص لمتغير رقمي أو استخدام متغير غير معرف بسياقه الصحيح'], en: ['Semantic Errors', 'Valid syntax form but invalid meaning/type usage', 'Assigning incompatible types or invalid expression meaning'] },
            { ar: ['Runtime Errors', 'أخطاء تظهر فجأة أثناء تشغيل البرنامج', 'القسمة على صفر (Division by zero)'], en: ['Runtime Errors', 'Errors occurring during program execution', 'Division by zero'] }
          ]
        },
        examTrapAr: 'لو حذفنا "return 0;" من البرنامج، نغيّر int main() إلى void main().',
        examTrapEn: 'If we remove return 0 from main(), we change int main() to void main().'
      }
    ],
    summaryAr: [
      'C++ ابتكرها Bjarne Stroustrup (1979)، وهي لغة Case-sensitive و Compiler-based (أسرع من Python و Java).',
      'ملف الكود .cpp يكون Portable (يعمل على أنظمة مختلفة)، بينما الملف التنفيذي .exe يكون Platform Dependent (نفس نظام التشغيل فقط).',
      'أهم تطبيقات الامتحان: TensorFlow (ML Backend)، Routers & Telephone switches، Operating Systems، و DBMS (MySQL/Postgres).',
      'المكتبات نوعان حسب التحميل: Static (Compile-time) و Dynamic (Runtime). وحذف using namespace std; يسبب Syntax Error.'
    ],
    summaryEn: [
      'C++ was created by Bjarne Stroustrup (1979); it is case-sensitive and compiler-based (faster than Python/Java).',
      '.cpp source files are Portable; .exe compiled files are Platform Dependent.',
      'Key exam apps: TensorFlow (ML backend), Routers/Telephone switches, OS kernels, and MySQL/Postgres.',
      'Libraries: Static (compile-time) vs Dynamic (runtime). Removing "using namespace std;" causes a Syntax Error.'
    ],
    quickCheck: [
      {
        qAr: 'ما الفرق بين Static Library و Dynamic Library؟',
        qEn: 'What is the difference between Static and Dynamic libraries?',
        aAr: 'Static تُربط وقت الـ Compile داخل الـ .exe، بينما Dynamic تُحمّل وقت الـ Runtime.',
        aEn: 'Static libraries are linked at compile time; Dynamic libraries are loaded at runtime.'
      },
      {
        qAr: 'لو حذفنا return 0; من دالة main، ماذا نغير في السطر الأول للدالة؟',
        qEn: 'If we remove return 0 from main, what do we change int main() to?',
        aAr: 'نغيّر int main() إلى void main().',
        aEn: 'Change int main() to void main().'
      }
    ]
  },
  {
    id: 'lec-3',
    number: '03',
    titleAr: 'التحكم في المسار (if / switch) وجميع معاملات الـ Bitwise',
    titleEn: 'Control Flow (if / switch) & Bitwise Operators',
    subtitleAr: 'شروط if المتعددة، أسرار switch (break & default)، وجداول الحقيقة للـ 5 Bitwise Operators',
    subtitleEn: 'if/else-if grading, switch optional keywords & fall-through, and all 5 bitwise operators with truth tables.',
    estimatedMinutes: 22,
    sections: [
      {
        titleAr: '1. جملة if و switch (والمقارنة بينهما)',
        titleEn: '1. if Statement vs switch Statement',
        bodyAr: 'جملة if يجب أن تحتوي على إجابتين أو أكثر (two or more answers). أما switch فتقيّم تعبيراً مرة واحدة وتقارنه بكل case:',
        bodyEn: 'An if statement handles two or more answers. A switch evaluates an expression once and matches it against each case:',
        bullets: [
          { label: 'قواعد switch في المحاضرة', textAr: '(1) يتم تقييم التعبير مرة واحدة، (2) يُقارن مع كل case، (3) عند التطابق يُنفذ الكود، (4) كلمتا break و default اختياريتان (Optional).', textEn: 'Evaluated once -> compared with cases -> matching block runs. Both break and default are optional.' },
          { label: 'حذف default لا يسبب خطأ', textAr: 'سؤال امتحان مضمون: If we remove "default" from the code, does the code give error? الإجابة: No.', textEn: 'Exam Question: Removing "default" from switch does NOT cause an error (No).' },
          { label: 'فخ Fall-through بدون break', textAr: 'في كود Calculator بالامتحان، case \'*\': لا تحتوي على break; بعد أول cout، لذا تطبع ناتج multiply() ثم multiply(a,b,c) معاً!', textEn: 'Exam Trap: In Calculator, case \'*\' omits break after the first cout, so BOTH multiply() and multiply(a,b,c) execute!' }
        ],
        code: `// Grading with if / else if
if (marks > 80) grade = 'A';
else if (marks > 60 && marks <= 80) grade = 'B';
else if (marks >= 40 && marks <= 60) grade = 'C';
else cout << "Failed";`
      },
      {
        titleAr: '2. معاملات البتات الـ 5 (Bitwise Operators)',
        titleEn: '2. All 5 Bitwise Operators & Truth Tables',
        bodyAr: 'تعمل على البتات الثنائية (0 و 1) مباشرة. لتحويل أي رقم عشري إلى 4 بتات استخدم الأوزان (8 - 4 - 2 - 1):',
        bodyEn: 'Operate bit-by-bit on binary representations (weights 8, 4, 2, 1):',
        table: {
          headersAr: ['المعامل', 'الاسم', 'القاعدة الذهبية', 'مثال المحاضرة (5 = 0101, 6 = 0110)'],
          headersEn: ['Operator', 'Name', 'Rule', 'Lecture Example (5 = 0101, 6 = 0110)'],
          rows: [
            { ar: ['&', 'Bitwise AND', 'يعطي 1 فقط إذا كان البتان 1 (1 & 1 = 1)', '0101 & 0110 = 0100 (4)'], en: ['&', 'Bitwise AND', 'Returns 1 only if both bits are 1', '0101 & 0110 = 0100 (4)'] },
            { ar: ['|', 'Bitwise OR', 'يعطي 1 إذا كان واحد على الأقل 1', '0101 | 0110 = 0111 (7)'], en: ['|', 'Bitwise OR', 'Returns 1 if at least one bit is 1', '0101 | 0110 = 0111 (7)'] },
            { ar: ['^', 'Bitwise XOR', 'يعطي 1 إذا اختلفا، و 0 إذا تشابها', '0101 ^ 0110 = 0011 (3)'], en: ['^', 'Bitwise XOR', 'Returns 1 if bits differ, 0 if identical', '0101 ^ 0110 = 0011 (3)'] },
            { ar: ['>>', 'Right Shift', 'يزيح البتات يميناً ويضيف 0 من اليسار (يحذف اليمين)', '5 >> 1: 0101 -> 0010 (2)'], en: ['>>', 'Right Shift', 'Shifts bits right, discards LSB, pads 0 on left', '5 >> 1: 0101 -> 0010 (2)'] },
            { ar: ['<<', 'Left Shift', 'يزيح البتات يساراً ويضيف 0 من اليمين', '5 << 1: 0101 -> 1010 (10)'], en: ['<<', 'Left Shift', 'Shifts bits left, pads 0 on right', '5 << 1: 0101 -> 1010 (10)'] }
          ]
        },
        code: `// Exam Bitwise Examples:
// 7 = 0111,  2 = 0010  ==>  (7 & 2) = 0010 (2)  |  (7 | 2) = 0111 (7)
// 3 = 0011,  2 = 0010  ==>  (3 & 2) = 0010 (2)  |  (3 | 2) = 0011 (3)
// If op = ' ' (space): hits default -> prints "Invalid operator ...."`
      }
    ],
    summaryAr: [
      'جملة if لها إجابتان أو أكثر (two or more answers). في switch كلمتا break و default اختياريتان، وحذف default لا يسبب Error.',
      'انتبه لفخ case \'*\': في كود Calculator بالامتحان — عدم وجود break بعد السطر الأول يطبع النتيجتين معاً.',
      'الـ 5 Bitwise Operators: (&) كلاهما 1، (|) أحدهما 1، (^) مختلفان، (>>) إزاحة يمين، (<<) إزاحة شمال.'
    ],
    summaryEn: [
      'if statements take two or more answers. In switch, break and default are optional (removing default gives NO error).',
      'Watch out for the missing break in case \'*\' of Calculator: both multiply() and multiply(a,b,c) print.',
      '5 Bitwise Operators: & (both 1), | (at least one 1), ^ (different), >> (right shift), << (left shift).'
    ],
    quickCheck: [
      {
        qAr: 'ما ناتج (5 ^ 6) و (5 >> 1) و (5 << 1)؟',
        qEn: 'What are (5 ^ 6), (5 >> 1), and (5 << 1)?',
        aAr: '(5 ^ 6) = 3، و (5 >> 1) = 2، و (5 << 1) = 10.',
        aEn: '(5 ^ 6) = 3, (5 >> 1) = 2, and (5 << 1) = 10.'
      },
      {
        qAr: 'في كود Calculator، ماذا يُطبع إذا أدخل المستخدم مسافة (space) كـ operator؟',
        qEn: 'In Calculator, what prints if the user enters a space for op?',
        aAr: 'يدخل في default ويطبع Invalid operator ....',
        aEn: 'It hits default and prints Invalid operator ....'
      }
    ]
  },
  {
    id: 'lec-4',
    number: '04',
    titleAr: 'الحلقات التكرارية (Loops) والمصفوفات (1D & 2D Arrays)',
    titleEn: 'Loops (for / while / do..while) & 1D/2D Arrays',
    subtitleAr: 'جداول تتبع المعالج، Nested Loops، break و continue، وحسابات الـ Array كاملة',
    subtitleEn: 'Processor trace tables, nested loops, break vs continue, and 1D/2D array operations.',
    estimatedMinutes: 25,
    sections: [
      {
        titleAr: '1. الحلقات التكرارية: for / while / do...while',
        titleEn: '1. Loops: for, while, do...while & Control',
        bodyAr: 'تنقسم الحلقات إلى Pre-test (for و while: تفحص الشرط قبل التنفيذ، وتعمل على القيمة المبدئية للعداد) و Post-test (do...while: تنفذ مرة على الأقل ثم تفحص الشرط، وتعمل على آخر قيمة للعداد).',
        bodyEn: 'Loops are Pre-test (for, while: check condition before body) or Post-test (do...while: executes body at least once before checking condition).',
        bullets: [
          { label: 'Nested Loops', textAr: 'حلقة داخل حلقة: الحلقة الداخلية (Inner) تتكرر بالكامل مع كل لفة من الحلقة الخارجية (Outer). مثال: outer=9 مرات و inner=5 مرات ← 45 مرة.', textEn: 'Inner loop runs completely for each outer loop iteration (e.g. 9 × 5 = 45 executions).' },
          { label: 'break Statement', textAr: 'تخرج من الحلقة نهائياً بمجرد تحقق الشرط (jump out of loop).', textEn: 'Jumps completely out of the loop when condition is met.' },
          { label: 'continue Statement', textAr: 'تتخطى اللفة الحالية فقط (breaks one iteration) وتكمل اللفة التالية.', textEn: 'Skips only the current iteration and continues with the next.' }
        ],
        code: `// Converting for loop to while and do...while:
for (int i = 1; i < 4; i++) { cout << i * i; } // Output: 1 4 9

int i = 0;
while (i < 3) { i++; cout << i * i; } // Pre-test

int j = 0;
do { j++; cout << j * j; } while (j < 3); // Post-test`
      },
      {
        titleAr: '2. المصفوفات أحادية وثنائية الأبعاد (1D & 2D Arrays)',
        titleEn: '2. 1D & 2D Arrays (Declaration, Indexing & Size)',
        bodyAr: 'الـ Array مكان في الذاكرة يتكون من خلايا متساوية الحجم ومن نفس نوع البيانات (Homogeneous data type). الترقيم (Index) يبدأ من 0 وينتهي عند (Size - 1).',
        bodyEn: 'An array is a contiguous memory block of equal-sized cells of homogeneous data type. Indexing starts at 0 and ends at (Size - 1).',
        bullets: [
          { label: '1D Array Declaration & Init', textAr: 'int x[5] = {5, -9, 90, 60, 1}; أو int arr[] = {11, 23, 33, 54, 25};', textEn: 'int x[5] = {5, -9, 90, 60, 1}; or int arr[] = {11, 23, 33, 54, 25};' },
          { label: 'Size & Last Index', textAr: 'int n = sizeof(arr) / sizeof(arr[0]); وآخر index دائماً (n - 1).', textEn: 'int n = sizeof(arr) / sizeof(arr[0]); and last index is always (n - 1).' },
          { label: '2D Array (Matrix)', textAr: 'data_type name[rows][cols]; مثل int x[3][2]; (3 صفوف × عمودين = 6 عناصر).', textEn: 'data_type name[rows][cols]; e.g. int x[3][2]; (3 rows, 2 columns).' }
        ],
        code: `// Sum of array elements (Exam Pattern):
int arr[] = {11, 23, 33, 54, 25}; // 5 elements: index 0..4
int sum = 0;
int n = sizeof(arr) / sizeof(arr[0]); // 5
for (int i = 0; i < n; i++) {
    sum += arr[i]; // Summation statement
}
// 3rd element: arr[2] = 33 | Last element: arr[4] = 25 | Last index = 4`
      },
      {
        titleAr: '3. تبسيط المصفوفات وتفاصيل الامتحان (ليش بتلخبط الطلاب؟)',
        titleEn: '3. Array Deep Dive: Avoiding Common Exam Mistakes',
        bodyAr: 'أكتر 4 نقاط بتوقع الطلاب في سؤال الـ Array:',
        bodyEn: 'The 4 most common Array details tested in the exam:',
        table: {
          headersAr: ['السؤال المتوقع', 'الطريقة الصح للإجابة', 'مثال'],
          headersEn: ['Exam Question', 'How to Solve It', 'Example'],
          rows: [
            {
              ar: ['Index of last element', 'العد يبدأ من 0 دائماً، فآخر index = عدد العناصر - 1', '5 عناصر ← آخر index هو 4'],
              en: ['Index of last element', '0-based indexing: last index = total elements - 1', '5 elements -> last index is 4']
            },
            {
              ar: ['Value of 3rd element', 'الأول [0]، التاني [1]، التالت [2]', 'arr[2] = 33 (مش arr[3]!)'],
              en: ['Value of 3rd element', '1st is [0], 2nd is [1], 3rd is [2]', 'arr[2] = 33 (not arr[3]!)']
            },
            {
              ar: ['Change initialization', 'اكتب نفس سطر المصفوفة بس غيّر الأرقام اللي جوا { }', 'int arr[] = {1, 2, 3, 4, 5};'],
              en: ['Change initialization', 'Keep the declaration, replace values inside { }', 'int arr[] = {1, 2, 3, 4, 5};']
            },
            {
              ar: ['2D Array Nested Loop', 'اللوب الخارجي i للصفوف، والداخلي j للأعمدة', 'int m[3][2] ← 3 صفوف × عمودين = 6 لفات'],
              en: ['2D Array Nested Loop', 'Outer loop i = rows, inner loop j = columns', 'int m[3][2] -> 3 × 2 = 6 iterations']
            }
          ]
        }
      }
    ],
    summaryAr: [
      'for و while هما Pre-test loops، بينما do...while هي Post-test loop (تُنفذ مرة على الأقل).',
      'break تكسر اللوب بالكامل وتخرج؛ continue تتخطى اللفة الحالية فقط.',
      'الـ Array تخزن عناصر من نفس النوع (Homogeneous)، وترقيمها يبدأ من 0؛ więc آخر index = (عدد العناصر - 1).',
      'حساب حجم المصفوفة ديناميكياً: sizeof(arr) / sizeof(arr[0])، والمصفوفة ثنائية الأبعاد arr[rows][cols] تحتاج Nested loops.'
    ],
    summaryEn: [
      'for & while are Pre-test loops; do...while is a Post-test loop (executes at least once).',
      'break exits the loop entirely; continue skips only the current iteration.',
      'Arrays store homogeneous elements with 0-based indexing; last index = (size - 1).',
      'Array size formula: sizeof(arr) / sizeof(arr[0]). 2D arrays [rows][cols] use nested loops.'
    ],
    quickCheck: [
      {
        qAr: 'في المصفوفة int x[5][3]، ما عدد الصفوف وما عدد الأعمدة؟',
        qEn: 'In int x[5][3], how many rows and columns are there?',
        aAr: '5 صفوف (Rows) و 3 أعمدة (Columns).',
        aEn: '5 rows and 3 columns.'
      },
      {
        qAr: 'ما ناتج اللوب: for(int i=0; i<5; i++){ if(i==3) continue; cout<<i; } ؟',
        qEn: 'What does for(int i=0; i<5; i++){ if(i==3) continue; cout<<i; } print?',
        aAr: 'يطبع 0 1 2 4 (يتخطى 3 فقط).',
        aEn: 'Prints 0 1 2 4 (skips only 3).'
      }
    ]
  },
  {
    id: 'lec-6',
    number: '06',
    titleAr: 'الدوال، الـ Overloading، الـ Recursion، الـ Pointers والـ OOP',
    titleEn: 'Functions, Overloading, Recursion, Pointers & OOP',
    subtitleAr: 'قلب امتحان الفاينل (42 درجة): كل تفاصيل الدوال والمؤشرات والكلاسات والـ Constructors',
    subtitleEn: 'The core of the 42-point final exam question: Functions, Overloading, Recursion, Pointers, and OOP.',
    estimatedMinutes: 30,
    image: 'images/pointers_memory.jpg',
    imageCaptionAr: 'تمثيل المؤشر (Pointer) وعلاقته بعناوين المصفوفة في الذاكرة',
    imageCaptionEn: 'Pointer referencing array memory addresses',
    secondImage: 'images/oop_blueprint.jpg',
    secondImageCaptionAr: 'العلاقة بين الـ Class (المخطط) والـ Objects (النسخ في الذاكرة)',
    secondImageCaptionEn: 'Class blueprint instantiating multiple Objects in RAM',
    sections: [
      {
        titleAr: '1. الدوال (Functions): Non-return (void) vs Return',
        titleEn: '1. Functions: Non-return (void) vs Return',
        bodyAr: 'الدالة قطعة كود مسماة تؤدي مهمة محددة لتسهيل البرامج الكبيرة وتقليل حجمها وتتبع الأخطاء. تتكون من: Type, function_name, (parameters), { Body }, Return value.',
        bodyEn: 'A function is a named block of code that simplifies large programs and error tracking. Parts: Type, name, parameters, body, return value.',
        bullets: [
          { label: 'Non-return Function (void)', textAr: 'تبدأ بالكلمة المحجوزة void ولا ترجع قيمة. استدعاؤها سطر مستقل: calc.sum();', textEn: 'Uses reserved keyword void; returns nothing. Called standalone: calc.sum();' },
          { label: 'Return Function', textAr: 'تبدأ بنوع بيانات (int, float, double) وترجع قيمة بـ return. استدعاؤها داخل تعبير أو cout.', textEn: 'Starts with a data type (int, float, double) and returns a value via return.' },
          { label: 'Parameters', textAr: 'متغيرات نمررها للدالة، ويمكن تمرير مصفوفة كاملة كـ Parameter مثل void matrix(int arrmat[3][2])، أو ترك الأقواس فارغة ().', textEn: 'Variables passed into the function (including arrays like void matrix(int arrmat[3][2])), or empty ().' },
          { label: 'enum (Enumeration)', textAr: 'نوع بيانات يُعرّف مجموعة قيم ثابتة مسماة مثل enum Direction { UP, DOWN }; (استُخدمت في مثال المصعد).', textEn: 'A user-defined type for a fixed set of named constants, e.g. enum Direction { UP, DOWN };.' }
        ]
      },
      {
        titleAr: '2. Function Overloading & Recursion',
        titleEn: '2. Function Overloading & Recursion',
        bodyAr: 'أهم سؤالين في بداية تشريح الكود:',
        bodyEn: 'Tested directly in Q2 (1–6) and Q4 (1–6):',
        bullets: [
          { label: 'Function Overloading', textAr: 'نفس اسم الدالة لأكثر من دالة مع اختلاف عدد أو نوع الـ Parameters (مثل float multiply() و int multiply(int a, int b, int c)).', textEn: 'Same function name with different parameter counts/types (e.g. float multiply() & int multiply(int a, int b, int c)).' },
          { label: 'Recursion', textAr: 'دالة تستدعي نفسها داخل جسمها حتى شرط التوقف (مثل factorial(n) و calcPower(a, b)).', textEn: 'Technique of a function calling itself until a base condition (e.g. factorial(n), calcPower(a, b)).' }
        ],
        code: `// Tracing factorial(4) step by step:
// factorial(4) -> 4 * factorial(3)
// factorial(3) -> 3 * factorial(2)
// factorial(2) -> 2 * factorial(1)
// factorial(1) -> 1 (Base case)  ==> Result: 4 * 3 * 2 * 1 = 24`
      },
      {
        titleAr: '2ب. تبسيط الـ Factorial و الـ Functions خطوة بخطوة',
        titleEn: '2b. Factorial & Functions Step-by-Step Trace Table',
        bodyAr: 'عشان متتلخبطش في تتبع أي دالة Recursion زي factorial(n) أو calcPower(a, b)، اعمل جدول تتبع صغير زي ده:',
        bodyEn: 'Use a quick trace table to solve any Factorial or Recursion question without confusion:',
        table: {
          headersAr: ['النداء (Call)', 'الشرط (n > 1)', 'بيرجع إيه؟', 'القيمة النهائية بعد الرجوع'],
          headersEn: ['Call', 'Condition (n > 1)', 'Returns', 'Unwound Value'],
          rows: [
            { ar: ['factorial(4)', '4 > 1 (True)', '4 * factorial(3)', '4 * 6 = 24'], en: ['factorial(4)', '4 > 1 (True)', '4 * factorial(3)', '4 * 6 = 24'] },
            { ar: ['factorial(3)', '3 > 1 (True)', '3 * factorial(2)', '3 * 2 = 6'], en: ['factorial(3)', '3 > 1 (True)', '3 * factorial(2)', '3 * 2 = 6'] },
            { ar: ['factorial(2)', '2 > 1 (True)', '2 * factorial(1)', '2 * 1 = 2'], en: ['factorial(2)', '2 > 1 (True)', '2 * factorial(1)', '2 * 1 = 2'] },
            { ar: ['factorial(1)', '1 > 1 (False - Base Case)', '1', '1'], en: ['factorial(1)', '1 > 1 (False - Base)', '1', '1'] }
          ]
        },
        examTrapAr: 'تريكاية تمساحية 🐊: فرق بين 3 كلمات في الدوال: Declaration (سطر العنوان زي int multiply(int a, int b))، Body (الكود جوا { })، و Calling (استدعاء الدالة من main زي calc.multiply(a, b)).',
        examTrapEn: 'Crocodile Exam Trick 🐊: Distinguish Declaration (header signature), Body (code inside { }), and Calling (invoking from main like calc.multiply()).'
      },
      {
        titleAr: '3. المؤشرات (Pointers) ومؤشرات الدوال',
        titleEn: '3. Pointers, Arrays & Function Pointers',
        bodyAr: 'الـ Pointer متغير يخزن عنوان ذاكرة (Memory Address) لمتغير آخر. فوائده 5: Efficiency, Dynamic memory allocation, Improved functionality (linked lists/trees), Greater control, Enhanced readability.',
        bodyEn: 'A pointer stores the memory address of another variable. 5 benefits: Efficiency, Dynamic memory allocation, Improved functionality, Greater control, Enhanced readability.',
        bullets: [
          { label: 'طرق التعريف (3 صيغ صحيحة)', textAr: 'type *ptr;  أو  type* ptr;  أو  type * ptr;', textEn: 'type *ptr;  or  type* ptr;  or  type * ptr;' },
          { label: 'Reference (&) vs Dereference (*)', textAr: '(&) يعطي عنوان المتغير في الذاكرة؛ (*) يعطي القيمة المخزنة في العنوان.', textEn: '& returns the variable address; * returns the value stored at that address.' },
          { label: 'Pointers & Arrays', textAr: 'int x[6]; int *y = x; (y يحمل عنوان x[0]، و *y = x[0]، و y++ ينقله للعنصر التالي بمقدار 4 bytes للـ int).', textEn: 'int *y = x; points to x[0]. *y gets value, y++ moves to next element.' },
          { label: 'Function Pointer', textAr: 'return_type (*pointer_name)(parameter_list); مثال: void (*fptr)(int, int); ثم fptr = add; fptr(5, 7);', textEn: 'return_type (*pointer_name)(parameter_list); e.g. void (*fptr)(int, int); fptr = add; fptr(5, 7);' }
        ]
      },
      {
        titleAr: '4. الكلاسات والكائنات والـ Constructors (OOP)',
        titleEn: '4. Classes, Objects, Access Specifiers & Constructors',
        bodyAr: 'الـ Class هو المخطط (Blueprint/Skeleton) ولا يأخذ مساحة في الذاكرة. الـ Object هو نسخة من الكلاس (Instance) ويأخذ مساحة في الذاكرة.',
        bodyEn: 'A Class is a blueprint (takes no memory); an Object is an instance of a class (takes space in memory).',
        bullets: [
          { label: 'Access Specifiers', textAr: 'public (متاح خارج الكلاس)، private (داخل الكلاس فقط)، protected (للكلاس والوراثة).', textEn: 'public (outside access), private (inside only), protected (class & inherited classes).' },
          { label: 'Inside vs Outside Class (::)', textAr: 'الدالة داخل الكلاس تُكتب مباشرة؛ وخارج الكلاس تُربط بـ Scope Resolution Operator (::) مثل: double Flat::calculateVolume() { ... }.', textEn: 'Methods can be inside the class or outside using (::): double Flat::calculateVolume() { ... }.' },
          { label: 'Constructor (Special Method)', textAr: 'نفس اسم الكلاس، بدون Return type، يُستدعى تلقائياً عند إنشاء Object.', textEn: 'Same name as class, no return type, called automatically on object creation.' },
          { label: '5 Constructors + Destructor (~)', textAr: 'Default، Parameterized، Copy (ClassName(const ClassName &obj))، Dynamic (يحجز ذاكرة بـ new مثل height = new double;)، Overloaded، و Destructor (~Flat();) لمسح الكائن من الذاكرة.', textEn: 'Default, Parameterized, Copy (const ClassName &obj), Dynamic (allocates memory with new: height = new double;), Overloaded, and Destructor (~Flat();) to free memory.' }
        ],
        examTrapAr: 'في امتحان الفاينل: Class: class Calculator | Created to get results: Object (Calculator calc;) | Another object: Calculator calc2;',
        examTrapEn: 'Final Exam: Class declaration -> class Calculator | Created to get results -> Object | Another one -> Calculator calc2;'
      }
    ],
    summaryAr: [
      'الدوال نوعان: Non-return تبدأ بـ void، و Return تبدأ بنوع بيانات وترجع قيمة بـ return.',
      'Overloading = نفس الاسم وباراميترات مختلفة؛ Recursion = دالة تستدعي نفسها حتى Base case.',
      'الـ Pointer يخزن عنوان ذاكرة: (&) للعنوان، (*) للقيمة، وصيغ تعريفه: int *ptr; أو int* ptr; أو int * ptr;.',
      'الـ Class لا يحجز ذاكرة، والـ Object يحجز ذاكرة. الـ Constructor بنفس اسم الكلاس بدون return type ويُستدعى تلقائياً عند إنشاء Object.'
    ],
    summaryEn: [
      'Functions: void (non-return) vs typed return functions.',
      'Overloading = same name, different parameters. Recursion = function calling itself.',
      'Pointers store addresses: & gets address, * gets value. Valid syntax: int *ptr;, int* ptr;, int * ptr;.',
      'Class = blueprint (0 memory); Object = instance (uses memory). Constructor has class name, no return type, auto-called.'
    ],
    quickCheck: [
      {
        qAr: 'ما وظيفة الـ Destructor (~Flat())؟',
        qEn: 'What is the purpose of a Destructor (~Flat())?',
        aAr: 'إزالة الكائن/الـ Constructor وتحريره من الذاكرة.',
        aEn: 'To destroy/remove the object from memory.'
      },
      {
        qAr: 'متى يكون من الضروري كتابة Copy Constructor في الكلاس؟',
        qEn: 'When is it a must to define a Copy Constructor?',
        aAr: 'عندما يحتوي الكلاس على Pointers و Dynamic memory allocation.',
        aEn: 'When the class has pointer variables and dynamic memory allocations.'
      }
    ]
  }
];
