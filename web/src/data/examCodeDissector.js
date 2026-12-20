export const EXAM_CODE_LINES = [
  { num: 1, code: '#include <iostream>', tag: 'Library' },
  { num: 2, code: 'using namespace std;', tag: 'Namespace' },
  { num: 3, code: 'int a, b, c; char op;', tag: 'Global Vars' },
  { num: 4, code: 'class Calculator', tag: 'Class Decl' },
  { num: 5, code: '{ public:', tag: 'Access' },
  { num: 6, code: '  void sum() { int arr[] = {11, 23, 33, 54, 25}; int sum = 0; int *ptr; ptr = arr;', tag: 'Array & Ptr' },
  { num: 7, code: '    int n = sizeof(arr) / sizeof(arr[0]); // size of the array', tag: 'Comment & Size' },
  { num: 8, code: '    for (int i = 0; i < n; i++) // sum of the array elements', tag: 'Loop' },
  { num: 9, code: '      sum += arr[i]; cout << "Sum: " << sum << "\\t" << *ptr << "\\t" << &ptr << endl; }', tag: 'Sum & Output' },
  { num: 10, code: '  Calculator() { cout << "Enter First Number: "; cin >> a;', tag: 'Constructor' },
  { num: 11, code: '    cout << "Enter Second Number: "; cin >> b; cout << "Enter third Number: "; cin >> c;', tag: 'Input' },
  { num: 12, code: '    cout << "Enter operator between two numbers: "; cin >> op; }', tag: 'Insert Op' },
  { num: 13, code: '  float multiply() { return a * b; };', tag: 'Overload 1' },
  { num: 14, code: '  int multiply(int a, int b, int c) { return a * b * c; };', tag: 'Overload 2' },
  { num: 15, code: '  float division() { if (b == 0) { cout << "Division By Zero!" << endl; return 0; }', tag: 'Return Fn' },
  { num: 16, code: '    else { return a / b; } };', tag: 'Return Fn' },
  { num: 17, code: '  int calcPower(int a, int b) { if (b != 0)', tag: 'Recursion' },
  { num: 18, code: '      return (a * calcPower(a, b - 1));', tag: 'Recursion Call' },
  { num: 19, code: '    else return 1; }; };', tag: 'Recursion Base' },
  { num: 20, code: 'int main()', tag: 'Entry Point' },
  { num: 21, code: '{ Calculator calc;', tag: 'Object' },
  { num: 22, code: '  calc.sum();', tag: 'Void Call' },
  { num: 23, code: '  switch (op)', tag: 'Switch' },
  { num: 24, code: '  { case \'*\': cout << "Result: " << calc.multiply() << endl;', tag: 'Overload Call' },
  { num: 25, code: '      cout << "Result: " << calc.multiply(a, b, c) << endl; break;', tag: 'Overload Call' },
  { num: 26, code: '    case \'/\': cout << "Result: " << calc.division() << endl; break;', tag: 'Return Call' },
  { num: 27, code: '    case \'^\': cout << "Result: " << calc.calcPower(a, b) << endl; break;', tag: 'Rec Call' },
  { num: 28, code: '    case \'&\': cout << "\\n And of two numbers is=" << (a & b); break;', tag: 'Bitwise AND' },
  { num: 29, code: '    case \'|\': cout << "\\n or of two numbers is=" << (a | b); break;', tag: 'Bitwise OR' },
  { num: 30, code: '    default:', tag: 'Default' },
  { num: 31, code: '      cout << "\\nInvalid operator .... " << "\\n"; }', tag: 'New Line' },
  { num: 32, code: '  return 0; };', tag: 'Return 0' }
];

export const DISSECTOR_QUESTIONS = [
  {
    id: 'q-overload-decl',
    category: 'Functions & Overloading',
    questionEn: '1. Get the declaration statement of overload function?',
    lines: [13, 14],
    answer: 'float multiply()  &  int multiply(int a, int b, int c)',
    explainAr: 'الـ Overload معناه دالتين بنفس الاسم (multiply) جوا نفس الكلاس بباراميترات مختلفة.',
    explainEn: 'Function overloading means two functions with the same name (multiply) inside the same class but with different parameter lists.'
  },
  {
    id: 'q-overload-body',
    category: 'Functions & Overloading',
    questionEn: '2. Get the body of overload function?',
    lines: [13, 14],
    answer: '{ return a * b; }  &  { return a * b * c; }',
    explainAr: 'الـ Body هو الكود الموجود داخل الأقواس { ... } لكل دالة.',
    explainEn: 'The function body is the block of statements enclosed inside { ... }.'
  },
  {
    id: 'q-overload-call',
    category: 'Functions & Overloading',
    questionEn: '3. Get the calling statement of overloading function?',
    lines: [24, 25],
    answer: 'calc.multiply()  &  calc.multiply(a, b, c)',
    explainAr: 'استدعاء الدوال عبر الـ Object (calc) داخل دالة main.',
    explainEn: 'Both overloaded methods are invoked through the calc object inside main().'
  },
  {
    id: 'q-rec-decl',
    category: 'Recursion',
    questionEn: '4. Get the declaration statement of recursion function?',
    lines: [17],
    answer: 'int calcPower(int a, int b)',
    explainAr: 'سطر تعريف دالة calcPower التي تستدعي نفسها.',
    explainEn: 'The signature/header defining the recursive calcPower function.'
  },
  {
    id: 'q-rec-call',
    category: 'Recursion',
    questionEn: '5. Get the calling statement of recursion function?',
    lines: [18, 27],
    answer: 'calc.calcPower(a, b) (in main)  &  calcPower(a, b - 1) (self-call)',
    explainAr: 'تُستدعى من main في سطر 27، وتستدعي نفسها ذاتياً في سطر 18.',
    explainEn: 'Called from main() on line 27, and recursively calls itself on line 18.'
  },
  {
    id: 'q-rec-body',
    category: 'Recursion',
    questionEn: '6. Get the body of recursion function?',
    lines: [17, 18, 19],
    answer: '{ if (b != 0) return (a * calcPower(a, b - 1)); else return 1; }',
    explainAr: 'الجسم الكامل للدالة الذي يحسب a^b ويتوقف عند b == 0.',
    explainEn: 'The complete body computing a^b until the base case (b == 0) returns 1.'
  },
  {
    id: 'q-nonreturn',
    category: 'Functions & Overloading',
    questionEn: '14, 15. Declaration & calling statement of non-return function?',
    lines: [6, 22],
    answer: 'Declaration: void sum()  |  Calling: calc.sum();',
    explainAr: 'أي دالة تبدأ بـ void هي Non-return، وتُستدعى بـ calc.sum();',
    explainEn: 'Functions declared with void do not return a value; called via calc.sum();.'
  },
  {
    id: 'q-constructor',
    category: 'OOP & Class',
    questionEn: '18, 19. Is code include parameter constructor? Write type of constructor?',
    lines: [10],
    answer: 'No (no parameter constructor) | Type: Default / Non-parametric Constructor',
    explainAr: 'الـ Constructor هنا Calculator() بدون باراميترات، فنوعه Default / Non-parametric.',
    explainEn: 'Calculator() takes no parameters, so it is a Default / Non-parametric constructor.'
  },
  {
    id: 'q-class-obj',
    category: 'OOP & Class',
    questionEn: '20, 28, 30, 31. Class declaration, what is created to get results, & create another one?',
    lines: [4, 21],
    answer: 'Class: class Calculator | Created: Object | In code: Calculator calc; | Another: Calculator calc2;',
    explainAr: 'ننشئ Object من الكلاس (Calculator calc;)، ولإنشاء آخر نكتب Calculator calc2;',
    explainEn: 'An Object (Calculator calc;) is created to use the class. Another object: Calculator calc2;'
  },
  {
    id: 'q-array',
    category: 'Arrays & Loops',
    questionEn: '23, 24, 25, 26, 29. Array declaration, summation, loop, 3rd/last values & last index?',
    lines: [6, 8, 9],
    answer: 'Decl: int arr[] = {11, 23, 33, 54, 25}; | Loop: for (int i = 0; i < n; i++) | Sum: sum += arr[i]; | 3rd=33, Last=25 | Last index=4',
    explainAr: 'الترقيم يبدأ من 0: العنصر التالت arr[2]=33 والأخير arr[4]=25 و index الأخير = 4.',
    explainEn: '0-based indexing: 3rd element arr[2] = 33, last element arr[4] = 25, last index = 4.'
  },
  {
    id: 'q-pointer',
    category: 'Pointers & Syntax',
    questionEn: '37, 41. Pointer declaration & another syntax for "int *ptr;"?',
    lines: [6],
    answer: 'Declaration: int *ptr; | Another syntax: int* ptr; (or int * ptr;)',
    explainAr: 'الصيغ الثلاثة صحيحة في C++ لتعريف مؤشر من نوع int.',
    explainEn: 'All three placements of * (int *ptr;, int* ptr;, int * ptr;) are valid pointer declarations.'
  },
  {
    id: 'q-errors',
    category: 'Pointers & Syntax',
    questionEn: '32, 42. Remove "default" error? & Error type when remove "int main()"?',
    lines: [20, 30],
    answer: 'Remove default -> No error (optional) | Remove int main() -> Linker / Syntax Error (no entry point)',
    explainAr: 'كلمة default اختيارية في switch فحذفها لا يسبب خطأ، أما int main() فهي نقطة بداية البرنامج.',
    explainEn: 'default is optional in switch (no error). Removing int main() removes the program entry point (Linker/Compile error).'
  },
  {
    id: 'q-misc',
    category: 'Pointers & Syntax',
    questionEn: '33, 34, 35, 36, 39. Comments, types, newline/tab symbols, statements in 3rd line, type of op?',
    lines: [3, 7, 8, 9, 31],
    answer: 'Comment: // size of the array | Types: Single-line (//) & Multi-line (/* */) | Newline: \\n, Tab: \\t | Line 3 statements: 2 | Type of op: char',
    explainAr: 'السطر الثالث يحتوي على جملتين مفصولتين بـ ; (int a, b, c; و char op;).',
    explainEn: 'Line 3 has 2 statements separated by semicolons: int a, b, c; and char op;. op has type char.'
  }
];
