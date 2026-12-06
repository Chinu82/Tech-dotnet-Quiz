var quizData = [
    {
        "question": "What is the difference between a value type and a reference type in C#?",
        "options": [
            "Value types are always slower.",
            "Value types store data directly; reference types store a reference to data on the heap.",
            "Reference types cannot be null.",
            "They are the same."
        ],
        "correctIndex": 1,
        "justification": "Value types (int, double, bool, struct, enum) hold data directly. Reference types (class, string, array, delegate) hold a reference to heap data. Assigning a value type copies the data; assigning a reference type copies only the reference — both variables point to the same object.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int a = 10;\nint b = a;\nb = 20;\nConsole.WriteLine(a); // 10\n\nvar list1 = new List&lt;int&gt; { 1, 2 };\nvar list2 = list1;\nlist2.Add(3);\nConsole.WriteLine(list1.Count); // 3</pre>"
    },
    {
        "question": "What is the difference between var and dynamic?",
        "options": [
            "They are identical.",
            "var is for strings; dynamic is for numbers.",
            "var is statically typed (compile-time inference); dynamic is resolved at runtime.",
            "dynamic is deprecated."
        ],
        "correctIndex": 2,
        "justification": "var lets the compiler infer the type at compile time — it never changes. dynamic defers type checking to runtime; errors surface as RuntimeBinderException. Use var for brevity, dynamic only for COM interop or reflection.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var x = 42;          // int (compile-time)\n// x = \"hi\";         // ❌ Compile error\n\ndynamic y = 42;      // runtime-typed\ny = \"now a string\";  // ✅ compiles\nConsole.WriteLine(y.Length); // 8</pre>"
    },
    {
        "question": "What is the difference between const and readonly?",
        "options": [
            "const is a compile-time constant (inline everywhere); readonly is a runtime constant set in the constructor.",
            "They are identical.",
            "readonly cannot be used on fields.",
            "const is deprecated."
        ],
        "correctIndex": 0,
        "justification": "const must be assigned at declaration with a compile-time literal. readonly can be assigned at declaration or in a constructor — useful when the value depends on runtime data (config, DI, DateTime).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Config\n{\n    public const int MaxUsers = 100;\n    public readonly DateTime CreatedAt;\n    public Config() { CreatedAt = DateTime.UtcNow; }\n}</pre>"
    },
    {
        "question": "What does int? mean in C#?",
        "options": [
            "A 32-bit unsigned integer.",
            "An interface.",
            "A syntax error.",
            "A nullable value type — Nullable<int>, which can hold an int OR null."
        ],
        "correctIndex": 3,
        "justification": "int? is shorthand for Nullable<int>. Value types can't normally be null; Nullable<T> wraps T with a HasValue flag. Access the value with .Value or the null-coalescing operator ??.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int? age = null;\nConsole.WriteLine(age.HasValue);  // False\nage = 30;\nConsole.WriteLine(age.Value);     // 30\nConsole.WriteLine(age ?? 0);      // 30</pre>"
    },
    {
        "question": "Are strings mutable in C#?",
        "options": [
            "Only when declared with var.",
            "Yes, strings can be changed in place.",
            "No — strings are immutable; every modification creates a new string.",
            "Only in .NET Framework."
        ],
        "correctIndex": 2,
        "justification": "Strings are immutable. a += \"b\" creates a new string in memory. For many concatenations, use StringBuilder. Immutability makes strings thread-safe and safe to cache (string interning).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">string s = \"hello\";\ns += \" world\";      // new string allocated\n\nvar sb = new StringBuilder();\nfor (int i = 0; i &lt; 1000; i++) sb.Append(i);\nstring result = sb.ToString();  // efficient</pre>"
    },
    {
        "question": "What are the four pillars of object-oriented programming?",
        "options": [
            "Encapsulation, Inheritance, Polymorphism, Abstraction.",
            "Public, Private, Protected, Internal.",
            "Classes, Objects, Methods, Properties.",
            "Abstract, Virtual, Override, Sealed."
        ],
        "correctIndex": 0,
        "justification": "The four pillars are: Encapsulation (hide state, expose behavior), Inheritance (reuse code via base → derived), Polymorphism (one interface, many implementations), and Abstraction (hide implementation details behind a contract).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// Encapsulation: private field with public property\npublic class Account\n{\n    private decimal _balance;\n    public decimal Balance =&gt; _balance;\n    public void Deposit(decimal amt) =&gt; _balance += amt;\n}\n\n// Inheritance + Polymorphism\npublic abstract class Shape { public abstract double Area(); }\npublic class Circle : Shape\n{\n    public double R { get; set; }\n    public override double Area() =&gt; Math.PI * R * R;\n}</pre>"
    },
    {
        "question": "What is encapsulation and how is it achieved in C#?",
        "options": [
            "Using static fields.",
            "Creating many classes.",
            "Using inheritance.",
            "Bundling data and methods, hiding internal state behind public members — achieved via access modifiers and properties."
        ],
        "correctIndex": 3,
        "justification": "Encapsulation hides the internal representation of an object and exposes only what is necessary through properties and methods. Access modifiers (private, protected, internal, public) plus properties with validation enable this.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Temperature\n{\n    private double _celsius;\n\n    public double Celsius\n    {\n        get =&gt; _celsius;\n        set =&gt; _celsius = value &gt;= -273.15\n            ? value\n            : throw new ArgumentException(\"Below absolute zero\");\n    }\n\n    public double Fahrenheit\n    {\n        get =&gt; _celsius * 9 / 5 + 32;\n    }\n}</pre>"
    },
    {
        "question": "What is the difference between compile-time and runtime polymorphism?",
        "options": [
            "Compile-time = override; runtime = overload.",
            "Compile-time = method overloading (static binding); runtime = method overriding via virtual/override (dynamic dispatch).",
            "They are identical.",
            "Only runtime exists in C#."
        ],
        "correctIndex": 1,
        "justification": "Compile-time polymorphism (overloading) is resolved by the compiler based on parameter count/types. Runtime polymorphism (overriding) uses virtual dispatch — the JIT picks the actual type's method at execution, based on the object’s real type, not the declared type.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// Compile-time (overloading)\npublic int Add(int a, int b) =&gt; a + b;\npublic double Add(double a, double b) =&gt; a + b;\n\n// Runtime (overriding)\npublic class Animal { public virtual void Speak() =&gt; Console.WriteLine(\"...\"); }\npublic class Dog : Animal { public override void Speak() =&gt; Console.WriteLine(\"Woof\"); }\n\nAnimal a = new Dog();\na.Speak();  // \"Woof\" — runtime dispatch</pre>"
    },
    {
        "question": "What is abstraction in OOP?",
        "options": [
            "Making everything private.",
            "Using only interfaces.",
            "Copying code from other classes.",
            "Hiding complex implementation behind a simpler interface (abstract class or interface)."
        ],
        "correctIndex": 3,
        "justification": "Abstraction focuses on what an object does, not how. Implemented in C# via abstract classes and interfaces. Clients program against the abstraction — the underlying implementation can change without affecting callers.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public interface IEmailSender\n{\n    Task SendAsync(string to, string subject, string body);\n}\n\n// Callers only know IEmailSender — Smtp, SendGrid, etc. can swap freely\npublic class WelcomeService\n{\n    private readonly IEmailSender _mail;\n    public WelcomeService(IEmailSender mail) =&gt; _mail = mail;\n\n    public Task SendWelcome(string email)\n        =&gt; _mail.SendAsync(email, \"Welcome!\", \"Hello!\");\n}</pre>"
    },
    {
        "question": "What is the difference between abstract and virtual methods?",
        "options": [
            "abstract works on fields.",
            "abstract provides default; virtual has no body.",
            "They are identical.",
            "virtual provides a default implementation; abstract has no body and MUST be overridden."
        ],
        "correctIndex": 3,
        "justification": "virtual methods have a base implementation that may be overridden. abstract methods have no body (only a signature), live in abstract classes, and derived classes must override them unless they too are abstract.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public abstract class Shape\n{\n    public abstract double Area();                    // must override\n    public virtual string Describe() =&gt; $\"Area = {Area():F2}\";\n}\n\npublic class Circle : Shape\n{\n    public double R;\n    public override double Area() =&gt; Math.PI * R * R;\n}</pre>"
    },
    {
        "question": "What is the difference between an interface and an abstract class?",
        "options": [
            "They are identical.",
            "Abstract classes support multiple inheritance.",
            "Interfaces can hold instance state; abstract classes cannot.",
            "A class can implement many interfaces but inherit only one class (abstract or not)."
        ],
        "correctIndex": 3,
        "justification": "Interfaces define a pure contract (no instance state; multiple allowed). Abstract classes can contain state, fields, and protected members but allow only single inheritance. C# 8+ allows default interface methods but still no instance state.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public interface IAnimal { void Speak(); }\npublic interface IPet    { string Name { get; } }\n\npublic class Dog : IAnimal, IPet   // ✅ multiple interfaces\n{\n    public string Name { get; set; } = \"\";\n    public void Speak() =&gt; Console.WriteLine(\"Woof\");\n}\n\n// Only one base class allowed:\n// public class Dog : AnimalBase, IPet { }</pre>"
    },
    {
        "question": "What does the sealed keyword do?",
        "options": [
            "Prevents instantiation.",
            "Makes it a struct.",
            "Makes it immutable.",
            "Prevents a class from being inherited, or an override from being further overridden."
        ],
        "correctIndex": 3,
        "justification": "sealed class can't be subclassed — often a small perf optimization for complete types (e.g., String). sealed override blocks further overriding in the hierarchy.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public sealed class Logger\n{\n    public void Log(string s) =&gt; Console.WriteLine(s);\n}\n// class MyLogger : Logger {} // ❌ CS0509\n\npublic class Base { public virtual void M() { } }\npublic class Mid : Base\n{\n    public sealed override void M() { }  // stops further override\n}</pre>"
    },
    {
        "question": "What is the difference between override and new for a method?",
        "options": [
            "new hides; override hides too.",
            "override is deprecated.",
            "They are identical.",
            "override replaces the base virtual method (polymorphic); new hides the base method (not polymorphic)."
        ],
        "correctIndex": 3,
        "justification": "override uses virtual dispatch — a base-typed reference calls the derived version. new hides the base method (name hiding); through a base reference, the base version is called. Use new only when you cannot use override.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class A { public virtual void M() =&gt; Console.Write(\"A\"); }\npublic class B : A { public override void M() =&gt; Console.Write(\"B\"); }\npublic class C : A { public new void M() =&gt; Console.Write(\"C\"); }\n\nA b = new B(); b.M();  // B (override)\nA c = new C(); c.M();  // A (hidden)</pre>"
    },
    {
        "question": "What is Liskov Substitution Principle (the L in SOLID)?",
        "options": [
            "Depend on abstractions.",
            "Classes should be open for extension.",
            "Derived classes must be usable wherever base classes are expected, without breaking behavior.",
            "Interfaces should be small."
        ],
        "correctIndex": 2,
        "justification": "LSP: if S is a subtype of T, objects of type T should be replaceable with objects of type S without breaking the program. A classic violation: Square deriving from Rectangle where setting Width also changes Height.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// ❌ LSP violation — Square breaks Rectangle's contract\npublic class Rectangle\n{\n    public virtual int W { get; set; }\n    public virtual int H { get; set; }\n}\npublic class Square : Rectangle\n{\n    public override int W { get =&gt; base.W; set { base.W = value; base.H = value; } }\n}\n\n// ✅ Better: separate abstractions\npublic interface IShape { double Area(); }\npublic record Rect(int W, int H) : IShape { public double Area() =&gt; W * H; }\npublic record Sq(int Side) : IShape { public double Area() =&gt; Side * Side; }</pre>"
    },
    {
        "question": "What is the difference between composition and inheritance?",
        "options": [
            "Inheritance is always preferred.",
            "Composition is only for structs.",
            "They are identical.",
            "Composition = 'has-a' (delegating to another object); inheritance = 'is-a'. Prefer composition for flexibility."
        ],
        "correctIndex": 3,
        "justification": "Favor composition over inheritance: it's more flexible, avoids tight coupling, and prevents fragile-base-class problems. Use inheritance only for genuine 'is-a' relationships with stable behavior.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// ❌ Inheritance for reuse — tight coupling\npublic class FileLogger : LoggerBase { }\n\n// ✅ Composition — swap strategies freely\npublic class OrderService\n{\n    private readonly ILogger _log;\n    public OrderService(ILogger log) =&gt; _log = log;\n    public void PlaceOrder(int id) =&gt; _log.Info($\"Order {id} placed\");\n}</pre>"
    },
    {
        "question": "What does the static modifier on a class mean?",
        "options": [
            "The class is thread-safe.",
            "The class is abstract.",
            "The class cannot be instantiated — it holds only static members.",
            "The class is sealed."
        ],
        "correctIndex": 2,
        "justification": "A static class can't be instantiated or inherited. All members must be static. Use for pure utility functions (Math, String) and extension method containers.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public static class MathUtil\n{\n    public static int Add(int a, int b) =&gt; a + b;\n    public const double Pi = 3.14159;\n}\n\nConsole.WriteLine(MathUtil.Add(2, 3)); // 5\n// new MathUtil();  // ❌ Cannot instantiate</pre>"
    },
    {
        "question": "What is constructor chaining with this(...)?",
        "options": [
            "Is invalid syntax.",
            "Creates a new instance.",
            "Calls another constructor in the same class, reducing duplication.",
            "Copies the class instance."
        ],
        "correctIndex": 2,
        "justification": "public Foo(int x) : this(x, 0) { } calls another constructor with defaults. : base(...) calls a base-class constructor. Centralizes init logic in a single constructor.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Rectangle\n{\n    public int W, H;\n    public Rectangle(int w, int h) { W = w; H = h; }\n    public Rectangle(int side) : this(side, side) { }  // square\n}\n\nvar square = new Rectangle(5);  // W=5, H=5</pre>"
    },
    {
        "question": "What is the difference between base and this?",
        "options": [
            "this = current instance; base = parent-class members.",
            "base refers to the static context.",
            "this is only for fields.",
            "They are identical."
        ],
        "correctIndex": 0,
        "justification": "this references the current instance (access its members, pass it as an argument). base references the parent class (call base.Method(), use base fields). Both work in constructors with this(...) and base(...).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Animal { public virtual void Speak() =&gt; Console.WriteLine(\"...\"); }\npublic class Dog : Animal\n{\n    public override void Speak()\n    {\n        base.Speak();\n        Console.WriteLine(\"Woof\");\n    }\n}</pre>"
    },
    {
        "question": "What is a record and how does it differ from a class?",
        "options": [
            "class cannot have properties.",
            "record is deprecated.",
            "record gets value-based equality, with-expressions, and deconstruction; class uses reference equality by default.",
            "They are identical."
        ],
        "correctIndex": 2,
        "justification": "record is reference-typed but has value equality, a compiler-generated constructor, with-expressions for non-destructive mutation, and a readable ToString. Ideal for DTOs, messages, and immutable data.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public record Person(string Name, int Age);\n\nvar a = new Person(\"Ann\", 30);\nvar b = new Person(\"Ann\", 30);\nConsole.WriteLine(a == b);         // True (value equality)\n\nvar older = a with { Age = 31 };   // non-destructive copy</pre>"
    },
    {
        "question": "What is the purpose of the protected access modifier?",
        "options": [
            "Accessible only inside the class.",
            "Accessible to the class and its derived classes (not outside).",
            "Accessible everywhere.",
            "Same as internal."
        ],
        "correctIndex": 1,
        "justification": "protected is accessible within the class AND its subclasses. private is class-only. internal is assembly-only. protected internal = union of protected and internal. private protected = intersection.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Animal\n{\n    protected string _name = \"\";\n    public void Rename(string n) =&gt; _name = n;\n}\npublic class Dog : Animal\n{\n    public string Describe() =&gt; $\"Dog: {_name}\";  // ✅ accessible\n}\n// new Animal()._name   // ❌ not accessible</pre>"
    },
    {
        "question": "What is a partial class?",
        "options": [
            "A nullable class.",
            "A class that only has some methods.",
            "A deprecated feature.",
            "A class whose source code is split across multiple files via the partial keyword."
        ],
        "correctIndex": 3,
        "justification": "partial allows splitting a class definition across files — used by code generators (EF, WinForms designer) so user code and generated code don't clash. All parts merge at compile time.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// File1.cs\npublic partial class Order { public int Id { get; set; } }\n\n// File2.cs (auto-generated)\npublic partial class Order\n{\n    public void Submit() =&gt; Console.WriteLine($\"Order {Id}\");\n}</pre>"
    },
    {
        "question": "What does SOLID stand for?",
        "options": [
            "Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.",
            "Sealed, Override, Load, Inherit, Dependency.",
            "Static, Open, Lazy, Interface, Data.",
            "Simple, Object, Logical, Interface, Design."
        ],
        "correctIndex": 0,
        "justification": "SOLID = 5 principles that keep code maintainable. SRP: one reason to change. OCP: open for extension, closed for modification. LSP: subtypes must be substitutable. ISP: many small interfaces > one big. DIP: depend on abstractions, not concretes.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// SRP: one responsibility per class\npublic class UserRepository { public User Find(int id) =&gt; new User(); }\npublic class EmailService { public void Send(string to) { } }\n\n// DIP: depend on interface, not concrete\npublic class UserService\n{\n    private readonly IUserRepository _repo;\n    public UserService(IUserRepository repo) =&gt; _repo = repo;\n}</pre>"
    },
    {
        "question": "What is the Open/Closed Principle (the O in SOLID)?",
        "options": [
            "Classes should be open for extension but closed for modification.",
            "All methods must be public.",
            "Only public classes allowed.",
            "Classes should be open to changes."
        ],
        "correctIndex": 0,
        "justification": "OCP: you should be able to add new behavior by adding code (new classes, new strategies), not by modifying existing, tested code. Often achieved with polymorphism or strategy pattern.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// ✅ Extensible without modification\npublic interface IDiscount { decimal Apply(decimal total); }\npublic class NoDiscount  : IDiscount { public decimal Apply(decimal t) =&gt; t; }\npublic class BlackFriday : IDiscount { public decimal Apply(decimal t) =&gt; t * 0.7m; }\n\npublic decimal Checkout(decimal total, IDiscount rule) =&gt; rule.Apply(total);</pre>"
    },
    {
        "question": "What does the Interface Segregation Principle (I) recommend?",
        "options": [
            "Only use abstract classes.",
            "Interfaces should have many default methods.",
            "Many small focused interfaces are better than one large 'fat' interface.",
            "All interfaces should be large."
        ],
        "correctIndex": 2,
        "justification": "ISP: clients should not be forced to depend on methods they don't use. Prefer many small, cohesive interfaces. A large IFatInterface with 20 methods forces every implementer to implement all 20 — usually wrong.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// ❌ Fat interface\npublic interface IWorker { void Work(); void Eat(); void Sleep(); }\n\n// ✅ Segregated\npublic interface IWorker { void Work(); }\npublic interface IEater  { void Eat(); }\npublic interface ISleeper{ void Sleep(); }\n\npublic class Robot : IWorker { public void Work() { } }\npublic class Human : IWorker, IEater, ISleeper { /* all three */ }</pre>"
    },
    {
        "question": "What is the Dependency Inversion Principle (D in SOLID)?",
        "options": [
            "Always use static classes.",
            "Use inheritance everywhere.",
            "Depend on concrete classes.",
            "High-level modules should depend on abstractions, not concrete implementations."
        ],
        "correctIndex": 3,
        "justification": "DIP: high-level policy should not depend on low-level details — both should depend on abstractions. This enables unit testing (mock the interface) and lets you swap implementations (SQL ↔ in-memory, email ↔ SMS).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// ❌ Bad: depends on concrete\npublic class OrderService { private SqlOrderDb _db = new(); }\n\n// ✅ Good: depends on interface\npublic interface IOrderRepository { Task SaveAsync(Order o); }\npublic class OrderService\n{\n    private readonly IOrderRepository _repo;\n    public OrderService(IOrderRepository repo) =&gt; _repo = repo;\n}</pre>"
    },
    {
        "question": "Why should you depend on interfaces rather than concrete classes?",
        "options": [
            "Testability and flexibility — you can swap implementations (mock for tests, real for prod) without changing callers.",
            "It is required by the compiler.",
            "Interfaces are faster.",
            "Concrete classes cannot be tested."
        ],
        "correctIndex": 0,
        "justification": "Interfaces decouple code from specific implementations, allowing mocking in tests, swapping real services for fakes, and updating the implementation without breaking callers.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// Production\nvar service = new EmailService(new SmtpEmailSender());\n\n// Test — swap in a fake\nvar service = new EmailService(new FakeEmailSender());\n\n// Same code, different behavior — no rewrites</pre>"
    },
    {
        "question": "What is an auto-implemented property?",
        "options": [
            "A property that is automatically serialized.",
            "A deprecated feature.",
            "A property where the compiler generates the backing field: public int Age { get; set; }",
            "A static property."
        ],
        "correctIndex": 2,
        "justification": "public int Age { get; set; } generates a hidden private backing field automatically. It behaves like a public field but is interface-friendly, bindable, and future-proof for adding logic.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Person\n{\n    public string Name { get; set; } = \"\";\n    public int Age { get; set; }\n}\n\nvar p = new Person { Name = \"Ann\", Age = 30 };</pre>"
    },
    {
        "question": "What does init do on a property in C# 9+?",
        "options": [
            "Makes it static.",
            "Allows setting only at initialization — immutable after construction.",
            "Removes the property.",
            "Same as set."
        ],
        "correctIndex": 1,
        "justification": "public int Age { get; init; } can be assigned at object creation but not after. Combined with records, init enables immutable-by-default types with clean object initializer syntax.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class User\n{\n    public string Name { get; init; } = \"\";\n    public int Age { get; init; }\n}\nvar u = new User { Name = \"Ann\", Age = 30 };\n// u.Name = \"Bob\";  // ❌ CS8852 (init-only)</pre>"
    },
    {
        "question": "What is an expression-bodied member like int Age => _age;?",
        "options": [
            "A deprecated style.",
            "A lambda.",
            "Only for methods.",
            "A property or method whose body is a single expression, using => instead of { return ... }."
        ],
        "correctIndex": 3,
        "justification": "Expression-bodied members simplify single-line getters, setters, methods, and constructors. => is syntactic sugar — no behavioral difference from a block body.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Circle\n{\n    private double _r;\n    public double R\n    {\n        get =&gt; _r;\n        set =&gt; _r = value &gt;= 0 ? value : throw new ArgumentException();\n    }\n    public double Area =&gt; Math.PI * _r * _r;\n}</pre>"
    },
    {
        "question": "What is the difference between a field and a property?",
        "options": [
            "Properties are faster.",
            "Fields are direct storage; properties are accessors (get/set) that can validate, log, or compute.",
            "Fields cannot be private.",
            "They are identical."
        ],
        "correctIndex": 1,
        "justification": "Fields are variables; properties wrap access. Properties enable validation, lazy loading, change notification, and interface implementation. Convention: private fields, public properties.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Account\n{\n    private decimal _balance;\n    public decimal Balance\n    {\n        get =&gt; _balance;\n        private set =&gt; _balance = value &lt; 0\n            ? throw new InvalidOperationException()\n            : value;\n    }\n    public void Deposit(decimal amt) =&gt; Balance += amt;\n}</pre>"
    },
    {
        "question": "What are the two main collection namespaces in .NET?",
        "options": [
            "System.Collections (non-generic) and System.Collections.Generic (generic, type-safe).",
            "System.Object and System.Array.",
            "System.Data and System.IO.",
            "System.Linq and System.Text."
        ],
        "correctIndex": 0,
        "justification": "System.Collections.Generic is the modern, type-safe API (List<T>, Dictionary<K,V>, HashSet<T>, Queue<T>, Stack<T>). System.Collections contains legacy non-generic types (ArrayList, Hashtable) that box values — avoid in new code.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">using System.Collections.Generic;\n\n// ✅ Modern generic\nvar numbers = new List&lt;int&gt; { 1, 2, 3 };\n\n// ❌ Legacy non-generic — boxing + casting\nvar old = new System.Collections.ArrayList();\nold.Add(1);\nint n = (int)old[0];</pre>"
    },
    {
        "question": "What is the difference between an array and a List<T>?",
        "options": [
            "List cannot be sorted.",
            "They are identical.",
            "Array is on the heap; List is on the stack.",
            "Array has fixed size; List<T> grows dynamically."
        ],
        "correctIndex": 3,
        "justification": "Arrays are fixed-length — resizing means allocating a new array. List<T> grows automatically (doubling capacity). Use List<T> for dynamic collections; arrays for fixed-size hot paths.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int[] arr = new int[3];\n// arr[3] = 4; // ❌ IndexOutOfRange\n\nvar list = new List&lt;int&gt;();\nlist.Add(1); list.Add(2); list.Add(3);\nlist.Add(4);   // ✅ grows automatically\nConsole.WriteLine(list.Count);   // 4</pre>"
    },
    {
        "question": "What is the difference between List<T> and LinkedList<T>?",
        "options": [
            "List cannot be iterated.",
            "LinkedList is faster for lookups.",
            "List<T> is backed by an array (fast random access); LinkedList<T> is a doubly-linked list (fast insert/remove in middle).",
            "They are identical."
        ],
        "correctIndex": 2,
        "justification": "List<T>: O(1) index access, O(n) middle insert. LinkedList<T>: O(n) traversal, but O(1) insert/remove when you already have the node. Rarely used in practice — List<T> is usually faster due to cache locality.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var list = new List&lt;int&gt; { 1, 2, 3 };\nlist.Insert(1, 99);       // O(n) — shifts elements\n\nvar ll = new LinkedList&lt;int&gt;();\nvar node2 = ll.AddLast(2);\nll.AddFirst(1);\nll.AddAfter(node2, 3);    // O(1) with node reference</pre>"
    },
    {
        "question": "When should you use Dictionary<TKey, TValue>?",
        "options": [
            "For O(1) key lookups when keys are unique.",
            "For arrays of arrays.",
            "For ordered iteration only.",
            "When you need duplicates."
        ],
        "correctIndex": 0,
        "justification": "Dictionary provides O(1) average-case key lookup. Keys must be unique. TryGetValue avoids exceptions and double lookups. Iteration order is not guaranteed in older .NET; insertion order is maintained in modern implementations but is not a contract.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var ages = new Dictionary&lt;string, int&gt;\n{\n    [\"Ann\"] = 30,\n    [\"Bob\"] = 25\n};\n\nif (ages.TryGetValue(\"Ann\", out int age))\n    Console.WriteLine(age);   // 30\n\nages[\"Cid\"] = 40;             // add</pre>"
    },
    {
        "question": "What is the difference between HashSet<T> and List<T>?",
        "options": [
            "They are identical.",
            "HashSet has O(1) Contains and no duplicates; List preserves order and allows duplicates.",
            "HashSet is deprecated.",
            "List is faster for Contains."
        ],
        "correctIndex": 1,
        "justification": "HashSet<T> is a set — unique elements, O(1) Add/Contains/Remove. List<T> is ordered, allows duplicates, O(n) Contains. Use HashSet for deduplication and membership tests; List for ordered access.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var set = new HashSet&lt;int&gt; { 1, 2, 2, 3 };   // {1,2,3}\nConsole.WriteLine(set.Count);         // 3\nConsole.WriteLine(set.Contains(2));   // O(1)\n\nvar list = new List&lt;int&gt; { 1, 2, 2, 3 };\nConsole.WriteLine(list.Contains(2));  // O(n)</pre>"
    },
    {
        "question": "What is the difference between Queue<T> and Stack<T>?",
        "options": [
            "Queue = FIFO (First-In-First-Out); Stack = LIFO (Last-In-First-Out).",
            "Queue is LIFO; Stack is FIFO.",
            "Both are deprecated.",
            "They are identical."
        ],
        "correctIndex": 0,
        "justification": "Queue<T>.Enqueue/Dequeue — first in, first out (job queues, BFS). Stack<T>.Push/Pop — last in, first out (undo, DFS, call stacks). Both provide O(1) operations.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var q = new Queue&lt;int&gt;();\nq.Enqueue(1); q.Enqueue(2); q.Enqueue(3);\nConsole.WriteLine(q.Dequeue()); // 1\n\nvar s = new Stack&lt;int&gt;();\ns.Push(1); s.Push(2); s.Push(3);\nConsole.WriteLine(s.Pop());     // 3</pre>"
    },
    {
        "question": "What is the difference between IEnumerable<T>, ICollection<T>, and IList<T>?",
        "options": [
            "They are identical.",
            "IList is read-only.",
            "IEnumerable = read-only forward iteration; ICollection adds Count/Add/Remove; IList adds indexing (this[i]).",
            "ICollection has no methods."
        ],
        "correctIndex": 2,
        "justification": "IEnumerable<T> — foreach only. ICollection<T> — Count, Add, Remove, Contains, Clear. IList<T> — indexer, Insert, RemoveAt, IndexOf. Program to the weakest interface you need (usually IEnumerable<T> for parameters).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">void Print(IEnumerable&lt;string&gt; items)      // most flexible\n{\n    foreach (var s in items) Console.WriteLine(s);\n}\n\nICollection&lt;int&gt; c = new List&lt;int&gt; { 1, 2 };\nc.Add(3);            // ✅\n\nIList&lt;int&gt; l = new List&lt;int&gt; { 1, 2 };\nl[0] = 99;           // ✅ indexing</pre>"
    },
    {
        "question": "What is the difference between SortedList<TKey, TValue> and SortedDictionary<TKey, TValue>?",
        "options": [
            "SortedList is unsorted.",
            "SortedDictionary is deprecated.",
            "They are identical.",
            "SortedList uses less memory and is faster for lookups; SortedDictionary is faster for inserts/removes."
        ],
        "correctIndex": 3,
        "justification": "Both keep keys sorted. SortedList stores in two parallel arrays (less memory, faster lookup by index). SortedDictionary is a red-black tree (faster inserts/removes on large data). Dictionary (unsorted) is faster than both if you don't need ordering.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var sorted = new SortedList&lt;string, int&gt;\n{\n    [\"banana\"] = 2,\n    [\"apple\"]  = 1,\n    [\"cherry\"] = 3\n};\nforeach (var kv in sorted)\n    Console.WriteLine($\"{kv.Key}: {kv.Value}\");\n// apple, banana, cherry (sorted by key)</pre>"
    },
    {
        "question": "What is ConcurrentDictionary used for?",
        "options": [
            "A dictionary with a bigger capacity.",
            "Thread-safe dictionary for concurrent access from multiple threads.",
            "A dictionary that only accepts one entry.",
            "A deprecated dictionary."
        ],
        "correctIndex": 1,
        "justification": "ConcurrentDictionary is thread-safe. Use GetOrAdd / AddOrUpdate / TryRemove for atomic operations. Faster than Dictionary + external lock for read-heavy concurrent scenarios.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">using System.Collections.Concurrent;\n\nvar dict = new ConcurrentDictionary&lt;string, int&gt;();\ndict.AddOrUpdate(\"hits\", 1, (k, v) =&gt; v + 1);\ndict.AddOrUpdate(\"hits\", 1, (k, v) =&gt; v + 1);\n\nConsole.WriteLine(dict[\"hits\"]); // 2</pre>"
    },
    {
        "question": "What is the difference between List<T>.Capacity and List<T>.Count?",
        "options": [
            "Count is deprecated.",
            "They are identical.",
            "Capacity is the same as Count.",
            "Capacity is the allocated buffer size; Count is the number of elements actually in the list."
        ],
        "correctIndex": 3,
        "justification": "Count = actual elements. Capacity = internal array size (≥ Count). When Count exceeds Capacity, the list doubles its buffer. Set Capacity upfront if you know the size to avoid resizes.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var list = new List&lt;int&gt;(capacity: 100);\nConsole.WriteLine(list.Count);        // 0\nConsole.WriteLine(list.Capacity);     // 100\nlist.Add(1);\nConsole.WriteLine(list.Count);        // 1\nConsole.WriteLine(list.Capacity);     // 100 (no realloc yet)</pre>"
    },
    {
        "question": "What is a custom IEqualityComparer used for?",
        "options": [
            "Sorting collections.",
            "Defining custom equality for HashSet<T> / Dictionary<K,V> / Distinct / Union, when default equality is not enough.",
            "Serialization.",
            "Thread safety."
        ],
        "correctIndex": 1,
        "justification": "Pass an IEqualityComparer<T> to HashSet/Dictionary constructors or LINQ operators (Distinct, Union, Intersect, GroupBy) when you need case-insensitive strings, custom object equality, or composite keys.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class CaseInsensitiveComparer : IEqualityComparer&lt;string&gt;\n{\n    public bool Equals(string? a, string? b)\n        =&gt; string.Equals(a, b, StringComparison.OrdinalIgnoreCase);\n    public int GetHashCode(string s) =&gt; s.ToLowerInvariant().GetHashCode();\n}\n\nvar set = new HashSet&lt;string&gt;(new CaseInsensitiveComparer()) { \"Hello\" };\nConsole.WriteLine(set.Contains(\"hello\")); // True</pre>"
    },
    {
        "question": "What is the difference between IComparer<T> and IComparable<T>?",
        "options": [
            "They are identical.",
            "IComparer is implemented by the type.",
            "Both are for equality only.",
            "IComparable is implemented BY the type being compared; IComparer is a separate object that compares two instances."
        ],
        "correctIndex": 3,
        "justification": "IComparable<T>.CompareTo defines the type's natural ordering. IComparer<T>.Compare is an external strategy — pass it to Sort, SortedList, or OrderBy to override the default ordering.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Person : IComparable&lt;Person&gt;\n{\n    public string Name { get; set; } = \"\";\n    public int CompareTo(Person? other) =&gt; string.Compare(Name, other?.Name);\n}\n\nvar byLength = new LengthComparer();\nvar sorted = people.OrderBy(p =&gt; p, byLength).ToList();</pre>"
    },
    {
        "question": "What does yield return do inside an iterator method?",
        "options": [
            "Ends the method.",
            "Returns void.",
            "Creates a lazy iterator — elements are produced on demand during foreach.",
            "Is deprecated."
        ],
        "correctIndex": 2,
        "justification": "yield return in a method returning IEnumerable<T> makes the compiler generate an iterator. Values are produced lazily — no full collection in memory. Perfect for streaming large data or infinite sequences.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">IEnumerable&lt;int&gt; Evens()\n{\n    for (int i = 0; ; i += 2)\n        yield return i;   // lazy, infinite\n}\n\nforeach (var n in Evens().Take(5))\n    Console.Write(n + \" \");   // 0 2 4 6 8</pre>"
    },
    {
        "question": "What is deferred execution in LINQ and how does it interact with collections?",
        "options": [
            "LINQ queries are only executed when enumerated; the underlying collection may have changed before then.",
            "It is a bug.",
            "Queries run immediately.",
            "LINQ blocks the collection."
        ],
        "correctIndex": 0,
        "justification": "LINQ uses deferred execution — the query builds an expression but only runs on foreach, ToList, ToArray, Count, First, etc. If the source collection changes between query definition and execution, the query sees the new state.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var list = new List&lt;int&gt; { 1, 2, 3 };\nvar query = list.Where(n =&gt; n &gt; 1);   // NOT executed\nlist.Add(4);\n\nforeach (var n in query)\n    Console.Write(n + \" \");           // 2 3 4</pre>"
    },
    {
        "question": "How do you efficiently remove duplicates from a List<T>?",
        "options": [
            "It is not possible.",
            "Call list.Remove duplicates manually.",
            "Use a for loop.",
            "Convert to HashSet<T>, then back: new List<T>(new HashSet<T>(list))."
        ],
        "correctIndex": 3,
        "justification": "HashSet<T> removes duplicates in O(n). Converting back to List preserves unique elements. For a stable order (first occurrence wins), use list.Distinct().ToList() which preserves order via LINQ.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var nums = new List&lt;int&gt; { 1, 2, 2, 3, 3, 3, 4 };\nvar unique1 = new List&lt;int&gt;(new HashSet&lt;int&gt;(nums));\nvar unique2 = nums.Distinct().ToList();   // preserves order</pre>"
    },
    {
        "question": "What is the difference between ReadOnlyCollection<T> and IReadOnlyList<T>?",
        "options": [
            "They are identical.",
            "ReadOnlyCollection is a concrete wrapper class; IReadOnlyList is the interface that both List<T> and ReadOnlyCollection implement.",
            "IReadOnlyList allows modification.",
            "ReadOnlyCollection is abstract."
        ],
        "correctIndex": 1,
        "justification": "IReadOnlyList<T> is an interface for reading with indexing. ReadOnlyCollection<T> is a wrapper (via .AsReadOnly()) that blocks mutation. Exposing IReadOnlyList<T> in APIs communicates intent without wrapping.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public IReadOnlyList&lt;int&gt; GetNumbers()\n{\n    var list = new List&lt;int&gt; { 1, 2, 3 };\n    return list.AsReadOnly();     // or just return list;\n}\n\n// Caller cannot mutate through the read-only reference</pre>"
    },
    {
        "question": "What happens to capacity when you Add beyond List<T>.Capacity?",
        "options": [
            "Capacity stays fixed.",
            "The oldest element is removed.",
            "The internal array doubles in size (new allocation + copy).",
            "The list throws."
        ],
        "correctIndex": 2,
        "justification": "List<T> starts with a small capacity (0 or 4). When Count exceeds Capacity, it doubles the buffer — O(n) copy. Preallocate with new List<T>(capacity) if you know the size.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var list = new List&lt;int&gt;();\nConsole.WriteLine(list.Capacity); // 0\nlist.Add(1);   // capacity 4\nlist.Add(2); list.Add(3); list.Add(4);\nlist.Add(5);   // capacity 8 (doubled)</pre>"
    },
    {
        "question": "When should you use ObservableCollection<T>?",
        "options": [
            "It is deprecated.",
            "For performance-critical loops.",
            "For thread-safety.",
            "When UI should be notified of collection changes (WPF, MAUI, Blazor binding)."
        ],
        "correctIndex": 3,
        "justification": "ObservableCollection<T> raises CollectionChanged events — data-bound UIs (WPF, MAUI, WinUI) automatically update when items are added/removed. Not for general-purpose use in non-UI code.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">using System.Collections.ObjectModel;\n\nvar items = new ObservableCollection&lt;string&gt;();\nitems.CollectionChanged += (s, e) =&gt;\n    Console.WriteLine($\"Changed: {e.Action}\");\nitems.Add(\"A\");    // raises CollectionChanged\nitems.Add(\"B\");</pre>"
    },
    {
        "question": "What is the difference between Dictionary<TKey, TValue> and ConcurrentDictionary<TKey, TValue> in terms of iteration safety?",
        "options": [
            "Dictionary is always safe.",
            "Enumerating a Dictionary while another thread writes throws; ConcurrentDictionary allows safe enumeration with a snapshot.",
            "They are identical.",
            "ConcurrentDictionary locks all reads."
        ],
        "correctIndex": 1,
        "justification": "Dictionary is not thread-safe — concurrent write during enumeration throws InvalidOperationException. ConcurrentDictionary uses fine-grained locks and returns a safe (possibly stale) snapshot during enumeration.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// ❌ Throws if written during iteration\nforeach (var kv in dict) { dict[\"new\"] = 1; }\n\n// ✅ Safe\nforeach (var kv in concurrentDict) { /* ok */ }</pre>"
    },
    {
        "question": "What is LINQ?",
        "options": [
            "A deprecated feature.",
            "A UI framework.",
            "A database.",
            "Language Integrated Query — extension methods for querying collections, databases, XML, etc. with a uniform syntax."
        ],
        "correctIndex": 3,
        "justification": "LINQ brings SQL-style queries to C#. Works over IEnumerable<T> (in-memory) and IQueryable<T> (EF Core translates to SQL). Two syntaxes: method-chaining and query syntax — both compile identically.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var nums = new[] { 1, 2, 3, 4, 5 };\n\n// Method syntax\nvar evens1 = nums.Where(n =&gt; n % 2 == 0).ToList();\n\n// Query syntax\nvar evens2 = (from n in nums where n % 2 == 0 select n).ToList();</pre>"
    },
    {
        "question": "What is the difference between First() and FirstOrDefault()?",
        "options": [
            "They are identical.",
            "FirstOrDefault() throws.",
            "First() is faster.",
            "First() throws if empty; FirstOrDefault() returns default(T) (null/0)."
        ],
        "correctIndex": 3,
        "justification": "First() throws InvalidOperationException on empty. FirstOrDefault() returns default(T). Prefer FirstOrDefault when empty is valid; First when empty signals a bug.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var empty = new List&lt;int&gt;();\n// empty.First();          // ❌ throws\nConsole.WriteLine(empty.FirstOrDefault());  // 0</pre>"
    },
    {
        "question": "What is the difference between Where and Select?",
        "options": [
            "Where returns a single element.",
            "Where filters (keeps matches); Select transforms (projects each element).",
            "They are identical.",
            "Select filters; Where transforms."
        ],
        "correctIndex": 1,
        "justification": "Where keeps elements that match a predicate. Select projects each element. Chain them: .Where(x => x.Age > 18).Select(x => x.Name).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var people = new[] { new { Name=\"Ann\", Age=30 }, new { Name=\"Bob\", Age=15 } };\n\nvar adults = people.Where(p =&gt; p.Age &gt;= 18)\n                   .Select(p =&gt; p.Name)\n                   .ToList();\n// [\"Ann\"]</pre>"
    },
    {
        "question": "What is the difference between Select and SelectMany?",
        "options": [
            "SelectMany filters.",
            "They are identical.",
            "Select returns one result per element; SelectMany flattens nested collections into one sequence.",
            "Select flattens."
        ],
        "correctIndex": 2,
        "justification": "Select produces IEnumerable<IEnumerable<T>> when the projection returns a collection. SelectMany flattens to IEnumerable<T> — perfect for lists of lists or one-to-many navigation.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var groups = new[] { new[] { 1, 2 }, new[] { 3, 4 } };\nvar nested    = groups.Select(g =&gt; g);        // IEnumerable&lt;int[]&gt;\nvar flattened = groups.SelectMany(g =&gt; g);   // IEnumerable&lt;int&gt;\n// 1 2 3 4</pre>"
    },
    {
        "question": "What is the difference between Any() and All()?",
        "options": [
            "They are identical.",
            "Any() checks count.",
            "Any() is true if at least one matches; All() is true only if every element matches.",
            "All() returns a count."
        ],
        "correctIndex": 2,
        "justification": "Any(predicate) → true if any element matches. All(predicate) → true if all match (and true for empty collections). Any() with no predicate is a fast existence check.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var nums = new[] { 2, 4, 6 };\nConsole.WriteLine(nums.Any(n =&gt; n &gt; 5));    // True\nConsole.WriteLine(nums.All(n =&gt; n % 2 == 0)); // True</pre>"
    },
    {
        "question": "What does GroupBy do?",
        "options": [
            "Sorts elements.",
            "Groups elements by a key and returns IGrouping<TKey, TElement>.",
            "Removes duplicates.",
            "Splits a list."
        ],
        "correctIndex": 1,
        "justification": "GroupBy groups by a key — analogous to SQL GROUP BY. Each group exposes Key and is enumerable. Often followed by Select to project counts/sums.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var words = new[] { \"apple\", \"ant\", \"bee\" };\nvar grouped = words.GroupBy(w =&gt; w[0])\n                   .Select(g =&gt; new { Letter = g.Key, Count = g.Count() });\n// a:2, b:1</pre>"
    },
    {
        "question": "What is the difference between IQueryable and IEnumerable?",
        "options": [
            "They are identical.",
            "IEnumerable is faster.",
            "IQueryable is deprecated.",
            "IEnumerable executes in memory; IQueryable translates to the data source (SQL) and runs there."
        ],
        "correctIndex": 3,
        "justification": "IEnumerable<T> operates on in-memory data. IQueryable<T> (EF Core, LINQ to SQL) builds an expression tree translated to SQL — filtering happens on the server. Call .AsEnumerable() or .ToList() to switch to in-memory.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// EF Core — WHERE Age >= 18 is pushed to SQL\nvar adults = db.Users.Where(u =&gt; u.Age &gt;= 18).ToList();\n\n// IEnumerable — fetches everything, filters in memory\nvar all = db.Users.AsEnumerable()\n    .Where(u =&gt; u.Age &gt;= 18).ToList();</pre>"
    },
    {
        "question": "What does the reduce equivalent Aggregate() do in LINQ?",
        "options": [
            "Groups elements.",
            "Accumulates a single value across a sequence using a function and an initial value.",
            "Filters elements.",
            "Sorts elements."
        ],
        "correctIndex": 1,
        "justification": "Aggregate(seed, func) folds the sequence into a single value. E.g., sum, product, concatenation, building a dictionary. Analogous to reduce in other languages.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var nums = new[] { 1, 2, 3, 4 };\nvar product = nums.Aggregate(1, (acc, n) =&gt; acc * n);\nConsole.WriteLine(product);   // 24</pre>"
    },
    {
        "question": "What is the difference between Task and Thread?",
        "options": [
            "Thread is async; Task is sync.",
            "They are identical.",
            "Task is an abstraction over async work (may or may not use a thread); Thread is a raw OS thread.",
            "Task is deprecated."
        ],
        "correctIndex": 2,
        "justification": "Task represents asynchronous work — thread-pool-based, I/O-bound, or CPU-bound. Thread maps directly to an OS thread (expensive). Prefer Task/async-await for scalability; use Thread only for long-blocking, dedicated work.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">async Task&lt;int&gt; GetAsync()\n{\n    await Task.Delay(1000);\n    return 42;\n}\n\nvar t = new Thread(() =&gt; Thread.Sleep(1000));\nt.Start();</pre>"
    },
    {
        "question": "Why is async void considered dangerous?",
        "options": [
            "It is slower.",
            "You cannot await it, and exceptions cannot be caught by the caller — they crash the app.",
            "It cannot take parameters.",
            "It is invalid C#."
        ],
        "correctIndex": 1,
        "justification": "async void is only safe for event handlers. Exceptions propagate to the SynchronizationContext (often crashing the process). Callers cannot await it. Always use async Task (or async Task<T>) unless writing an event handler.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">private async void Button_Click(object s, EventArgs e)\n{\n    try { await SaveAsync(); }\n    catch (Exception ex) { ShowError(ex); }\n}\n\npublic async Task SaveAsync() =&gt; await _db.SaveChangesAsync();</pre>"
    },
    {
        "question": "What does ConfigureAwait(false) do?",
        "options": [
            "Is required in ASP.NET Core.",
            "Continues on any available thread instead of forcing the original SynchronizationContext.",
            "Makes the method synchronous.",
            "Disables async."
        ],
        "correctIndex": 1,
        "justification": "By default, await captures the current SynchronizationContext and resumes on it. ConfigureAwait(false) skips that — better for libraries to avoid deadlocks and context switches.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public async Task&lt;string&gt; FetchAsync()\n{\n    var data = await _http.GetStringAsync(url)\n                         .ConfigureAwait(false);\n    return data;\n}</pre>"
    },
    {
        "question": "What is the difference between Task.WhenAll and Task.WaitAll?",
        "options": [
            "WhenAll is awaitable and non-blocking; WaitAll blocks the thread synchronously.",
            "They are identical.",
            "WaitAll is deprecated.",
            "WhenAll blocks; WaitAll awaits."
        ],
        "correctIndex": 0,
        "justification": "await Task.WhenAll(t1, t2) waits for all tasks without blocking. Task.WaitAll() blocks synchronously — risky in UI/ASP.NET (can deadlock). Use WhenAll.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var t1 = FetchAsync(1);\nvar t2 = FetchAsync(2);\nawait Task.WhenAll(t1, t2);\n\n// ❌ Task.WaitAll(t1, t2); — blocks</pre>"
    },
    {
        "question": "How do you pass a cancellation token to async code?",
        "options": [
            "Set a global variable.",
            "Cannot cancel tasks.",
            "Accept a CancellationToken parameter and pass it to awaited methods: await Task.Delay(ms, token).",
            "Use Thread.Abort()."
        ],
        "correctIndex": 2,
        "justification": "CancellationToken is passed by convention and observed by async APIs. Check token.ThrowIfCancellationRequested() or pass it down. Cancellation is cooperative — nothing forces a task to stop.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">async Task DownloadAsync(string url, CancellationToken ct)\n{\n    using var http = new HttpClient();\n    var data = await http.GetStringAsync(url, ct);\n}\n\nvar cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));\nawait DownloadAsync(\"https://x.com\", cts.Token);</pre>"
    },
    {
        "question": "What is the difference between Task.Run and Task.Factory.StartNew?",
        "options": [
            "Task.Run is a higher-level wrapper with safe defaults; StartNew is lower-level and easy to misuse.",
            "Task.Run is deprecated.",
            "They are identical.",
            "StartNew is newer."
        ],
        "correctIndex": 0,
        "justification": "Task.Run(() => Work()) uses thread-pool scheduler and safe defaults. Task.Factory.StartNew requires explicit options and is easy to misuse (e.g., passing async delegates without Unwrap).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var t1 = Task.Run(() =&gt; Compute());\n\nvar t2 = Task.Factory.StartNew(() =&gt; Compute(),\n    CancellationToken.None,\n    TaskCreationOptions.None,\n    TaskScheduler.Default);</pre>"
    },
    {
        "question": "What does the finally block guarantee?",
        "options": [
            "It runs only on success.",
            "It runs only on failure.",
            "It replaces catch.",
            "It always runs — whether try succeeded, threw, or was caught."
        ],
        "correctIndex": 3,
        "justification": "finally always executes (except StackOverflow / Environment.FailFast). Perfect for cleanup: closing connections, releasing locks, disposing resources. But using/await using often replace it.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">try { throw new InvalidOperationException(); }\ncatch (InvalidOperationException) { Console.WriteLine(\"catch\"); }\nfinally { Console.WriteLine(\"always\"); }</pre>"
    },
    {
        "question": "What is the difference between throw and throw ex; in a catch block?",
        "options": [
            "throw is deprecated.",
            "throw re-throws preserving the stack trace; throw ex; resets it to the current line.",
            "They are identical.",
            "throw ex preserves the stack trace."
        ],
        "correctIndex": 1,
        "justification": "throw; preserves the original stack trace — correct for re-throwing. throw ex; resets the trace, hiding where the exception originated. Never use throw ex;.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">try { MethodThatThrows(); }\ncatch (Exception ex)\n{\n    _log.Error(ex);\n    throw;            // ✅ preserves stack trace\n    // throw ex;      // ❌ resets stack trace\n}</pre>"
    },
    {
        "question": "How do you create a custom exception class?",
        "options": [
            "Inherit from Exception and provide standard constructors.",
            "Inherit from Error.",
            "Use the exception keyword.",
            "Cannot create custom exceptions."
        ],
        "correctIndex": 0,
        "justification": "public class MyException : Exception with the three standard constructors. Makes it compatible with serialization, wrapping, and standard catch patterns.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class OrderNotFoundException : Exception\n{\n    public int OrderId { get; }\n    public OrderNotFoundException(int id)\n        : base($\"Order {id} not found\")\n    {\n        OrderId = id;\n    }\n}\n\nthrow new OrderNotFoundException(42);</pre>"
    },
    {
        "question": "What does a when clause do on a catch block?",
        "options": [
            "Logs automatically.",
            "Filters catches so the block runs only when the expression is true.",
            "Disables the exception.",
            "Delays the catch."
        ],
        "correctIndex": 1,
        "justification": "catch (Exception ex) when (cond) filters by condition. If false, the exception continues to the next catch or is re-thrown. Useful for distinguishing sub-cases without extra type hierarchy.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">try { await CallApiAsync(); }\ncatch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.NotFound)\n{\n    return null;   // 404 is expected\n}</pre>"
    },
    {
        "question": "What is a generic constraint like where T : class?",
        "options": [
            "Makes T static.",
            "Is deprecated.",
            "Restricts what types can be T — here, only reference types.",
            "Prevents inheritance."
        ],
        "correctIndex": 2,
        "justification": "Constraints tell the compiler what T can be: class (reference), struct (value), new() (parameterless ctor), IFoo (interface/base), unmanaged. Enables type-safe API design and unlocks T-specific members.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public T Max&lt;T&gt;(T a, T b) where T : IComparable&lt;T&gt;\n    =&gt; a.CompareTo(b) &gt; 0 ? a : b;\n\nConsole.WriteLine(Max(3, 7));     // 7\nConsole.WriteLine(Max(\"a\", \"b\")); // \"b\"</pre>"
    },
    {
        "question": "What does where T : new() mean?",
        "options": [
            "T must have a public parameterless constructor.",
            "T is static.",
            "T must be a new type.",
            "T cannot be instantiated."
        ],
        "correctIndex": 0,
        "justification": "where T : new() allows the generic method to do new T(). Requires a public parameterless constructor. Often combined: where T : class, new(). Must appear last among constraints.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public T Create&lt;T&gt;() where T : new() =&gt; new T();\n\nvar list = Create&lt;List&lt;int&gt;&gt;();\nvar sb   = Create&lt;System.Text.StringBuilder&gt;();</pre>"
    },
    {
        "question": "What is generic covariance (out T)?",
        "options": [
            "Is deprecated.",
            "Prevents inheritance.",
            "Makes T readonly.",
            "Allows assigning IEnumerable<string> to IEnumerable<object> — derived to base."
        ],
        "correctIndex": 3,
        "justification": "Covariance (out) is safe for read-only outputs. Contravariance (in) is the reverse for inputs. Only interfaces and delegates support variance.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">IEnumerable&lt;string&gt; strings = new List&lt;string&gt; { \"a\" };\nIEnumerable&lt;object&gt; objects = strings;   // ✅ covariance\n\nIComparer&lt;object&gt; objCmp = Comparer&lt;object&gt;.Default;\nIComparer&lt;string&gt; strCmp = objCmp;        // ✅ contravariance</pre>"
    },
    {
        "question": "What is the difference between Action, Func, and Predicate?",
        "options": [
            "Predicate returns int.",
            "They are identical.",
            "Action has no return; Func returns a value; Predicate returns bool.",
            "Action returns void only."
        ],
        "correctIndex": 2,
        "justification": "Action<T>(...) → void. Func<T, TResult>(...) → TResult. Predicate<T>(T) → bool. All are built-in generic delegates.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Action&lt;string&gt; log   = s =&gt; Console.WriteLine(s);\nFunc&lt;int,int&gt; square  = x =&gt; x * x;\nPredicate&lt;int&gt; isEven = n =&gt; n % 2 == 0;\n\nlog(\"hi\"); Console.WriteLine(square(4)); Console.WriteLine(isEven(6));</pre>"
    },
    {
        "question": "What does the event keyword do?",
        "options": [
            "Creates a method.",
            "Wraps a delegate so only the declaring class can raise it — subscribers use += / -=.",
            "Same as public delegate.",
            "Is deprecated."
        ],
        "correctIndex": 1,
        "justification": "A public delegate field could be invoked by any code. event encapsulates it — subscribers use += / -=, but only the declaring class can invoke. Standard observer pattern.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Button\n{\n    public event EventHandler? Click;\n    public void RaiseClick() =&gt; Click?.Invoke(this, EventArgs.Empty);\n}\n\nvar b = new Button();\nb.Click += (s, e) =&gt; Console.WriteLine(\"clicked\");\nb.RaiseClick();</pre>"
    },
    {
        "question": "What is a multicast delegate?",
        "options": [
            "A delegate with multiple parameters.",
            "A deprecated type.",
            "A delegate that holds references to multiple methods and invokes all of them in order.",
            "A delegate with no return."
        ],
        "correctIndex": 2,
        "justification": "Delegates use += to chain methods. When invoked, all run in order; the last return value wins. This is how events work under the hood.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Action greet = () =&gt; Console.Write(\"Hi \");\ngreet += () =&gt; Console.Write(\"there \");\ngreet += () =&gt; Console.Write(\"friend\");\ngreet();  // \"Hi there friend\"</pre>"
    },
    {
        "question": "What is the difference between a lambda and a local function?",
        "options": [
            "They are identical.",
            "Lambdas are slower.",
            "Lambdas are anonymous delegates; local functions are named methods inside a method — can be recursive and often allocate less.",
            "Local functions cannot capture variables."
        ],
        "correctIndex": 2,
        "justification": "Lambdas (x => x * 2) become delegates — may allocate. Local functions are compiled into the containing method — can be recursive, avoid allocation in many cases, easier to debug.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Func&lt;int,int&gt; sq = x =&gt; x * x;\n\nint Square(int x) =&gt; x * x;\nint Fact(int n) =&gt; n &lt;= 1 ? 1 : n * Fact(n - 1);  // recursive</pre>"
    },
    {
        "question": "What does using do for IDisposable objects?",
        "options": [
            "Calls GC.Collect().",
            "Ensures Dispose() is called when the block exits, even on exception.",
            "Deletes the object from memory.",
            "Imports a namespace."
        ],
        "correctIndex": 1,
        "justification": "using (var s = new StreamReader(...)) { } is sugar for try/finally { s?.Dispose(); }. Guarantees deterministic cleanup (files, connections). C# 8+ allows using declarations: using var s = ...;.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">using var reader = new StreamReader(\"file.txt\");\nstring line = reader.ReadLine();\n// Dispose() runs at end of scope</pre>"
    },
    {
        "question": "When does the Garbage Collector reclaim memory?",
        "options": [
            "Every second.",
            "Never automatically.",
            "Immediately after a variable goes out of scope.",
            "At nondeterministic times — when pressure builds or on explicit GC.Collect()."
        ],
        "correctIndex": 3,
        "justification": "The GC runs when allocation pressure triggers it. Objects are eligible when no references point to them. This is why using/IDisposable exists — deterministic cleanup for unmanaged resources.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var obj = new byte[10_000_000];\nobj = null;               // eligible for GC\nGC.Collect();             // force collection (rare)</pre>"
    },
    {
        "question": "What is boxing and unboxing?",
        "options": [
            "boxing: value → object; unboxing: object → value. Both have performance costs.",
            "A deprecated concept.",
            "A C# 9 feature.",
            "boxing: object → value."
        ],
        "correctIndex": 0,
        "justification": "Boxing wraps a value type in an object on the heap (allocates). Unboxing extracts it. Avoid in hot paths. Generics and Span<T> eliminate most boxing.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int n = 42;\nobject boxed = n;       // boxing\nint back = (int)boxed;  // unboxing\n\nList&lt;int&gt; list = new(); // no boxing\nlist.Add(n);</pre>"
    },
    {
        "question": "What is a switch expression in C# 8+?",
        "options": [
            "A compact expression form: var r = value switch { 1 => \"one\", _ => \"other\" };",
            "An extension of switch statement.",
            "An iterator.",
            "A deprecated feature."
        ],
        "correctIndex": 0,
        "justification": "switch expressions return a value from each arm, use pattern matching, and require a discard (_) or exhaustive coverage.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">static string Describe(int n) =&gt; n switch\n{\n    &lt; 0          =&gt; \"negative\",\n    0            =&gt; \"zero\",\n    &gt; 0 and &lt; 10 =&gt; \"small\",\n    _            =&gt; \"large\"\n};</pre>"
    },
    {
        "question": "What is the null-conditional operator (?.)?",
        "options": [
            "Assigns a default.",
            "Is deprecated.",
            "Short-circuits to null instead of throwing NullReferenceException when the left side is null.",
            "Throws if null."
        ],
        "correctIndex": 2,
        "justification": "person?.Address?.City returns null if any link is null — no exception. Combine with ?? for defaults: person?.Name ?? \"Anon\".",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Person? p = null;\nstring name = p?.Name;\nstring safe = p?.Name ?? \"Anonymous\";</pre>"
    },
    {
        "question": "What are nullable reference types (NRT) in C# 8+?",
        "options": [
            "A deprecated feature.",
            "Compiler warnings for null-safety: string is non-nullable by default; string? may be null.",
            "Struct-based strings.",
            "A new reference type."
        ],
        "correctIndex": 1,
        "justification": "<Nullable>enable</Nullable> makes the compiler warn about potential nulls. NRTs are erased at runtime — the safety is compile-time only.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">#nullable enable\n\nstring  name = \"Ann\";      // non-nullable\nstring? nick = null;       // nullable ✅\nint safe = nick?.Length ?? 0;</pre>"
    },
    {
        "question": "What does the with expression do on a record?",
        "options": [
            "Creates a shallow copy with specified properties changed — non-destructive mutation.",
            "Is deprecated.",
            "Removes the record.",
            "Deletes properties."
        ],
        "correctIndex": 0,
        "justification": "var bob = alice with { Age = 31 }; copies all fields, then sets Age. Because records are immutable, this is the idiomatic 'modification'.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public record Person(string Name, int Age);\nvar p1 = new Person(\"Ann\", 30);\nvar p2 = p1 with { Age = 31 };   // new record</pre>"
    },
    {
        "question": "What is string interpolation ($\"...\")?",
        "options": [
            "Embeds expressions inside string literals using { }: $\"Hello {name}\".",
            "A deprecated feature.",
            "An XML tool.",
            "Same as string.Format only."
        ],
        "correctIndex": 0,
        "justification": "The $ prefix turns the string into an interpolated string — expressions in {} are evaluated. Supports format specifiers {x:F2} and alignment {x,10}.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">string name = \"Ann\";\ndouble price = 19.987;\nConsole.WriteLine($\"Hello {name}\");\nConsole.WriteLine($\"Price: {price:F2}\");   // 19.99</pre>"
    },
    {
        "question": "What is target-typed new in C# 9+?",
        "options": [
            "Alternative to var.",
            "A new keyword.",
            "Allows new() when the type is inferred from context: List<int> x = new();",
            "Is deprecated."
        ],
        "correctIndex": 2,
        "justification": "List<int> list = new(); reduces redundancy without losing type information. Works with fields, properties, and method arguments.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">List&lt;int&gt; numbers = new();\nDictionary&lt;string,int&gt; ages = new() { [\"Ann\"] = 30 }; </pre>"
    },
    {
        "question": "What is the difference between ref, out, and in parameters?",
        "options": [
            "ref: pass-by-ref (must be initialized); out: pass-by-ref (must be assigned by method); in: read-only reference.",
            "out: read-only; ref: write-only.",
            "in is deprecated.",
            "They are identical."
        ],
        "correctIndex": 0,
        "justification": "ref requires caller initialization; out requires method assignment. in is a read-only reference (avoids copying large structs). All three need the modifier at the call site.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">void Inc(ref int x) =&gt; x++;\nvoid GetValue(out int x) { x = 42; }\nvoid Print(in DateTime when) =&gt; Console.WriteLine(when);\n\nint a = 1; Inc(ref a);\nint b; GetValue(out b);</pre>"
    },
    {
        "question": "What is an extension method?",
        "options": [
            "A method in a struct.",
            "A static method that appears as an instance method — first parameter has `this`.",
            "A deprecated feature.",
            "A new keyword."
        ],
        "correctIndex": 1,
        "justification": "Extension methods live in static classes; the first parameter uses `this`. This is how LINQ extends IEnumerable<T>. Great for adding helpers to types you don't control.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public static class StringExt\n{\n    public static bool IsPalindrome(this string s)\n        =&gt; s == new string(s.Reverse().ToArray());\n}\n\n\"racecar\".IsPalindrome();  // True</pre>"
    },
    {
        "question": "What is an indexer in C#?",
        "options": [
            "A compiler bug.",
            "An iterator.",
            "A private field.",
            "A member that lets instances be accessed with [] like an array: public T this[int i] { get; set; }"
        ],
        "correctIndex": 3,
        "justification": "Indexers let custom types support obj[key] syntax. Can be overloaded with different parameter types (int, string).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Bag\n{\n    private readonly Dictionary&lt;string, int&gt; _items = new();\n    public int this[string key]\n    {\n        get =&gt; _items.TryGetValue(key, out var v) ? v : 0;\n        set =&gt; _items[key] = value;\n    }\n}</pre>"
    },
    {
        "question": "What is pattern matching with the is keyword?",
        "options": [
            "Is deprecated.",
            "Same as GetType().",
            "Tests type AND binds a variable: if (obj is string s) { ... s.Length ... }",
            "Assigns a default."
        ],
        "correctIndex": 2,
        "justification": "is with a pattern checks type and binds a strongly-typed variable in one expression. Works with reference types, nullable types, and constant patterns.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">object obj = \"hello\";\nif (obj is string s)\n    Console.WriteLine(s.Length);   // 5\nif (obj is int n and &gt; 0)\n    Console.WriteLine($\"positive {n}\");</pre>"
    },
    {
        "question": "What is the difference between == and Equals() for reference types?",
        "options": [
            "== defaults to reference equality (unless overloaded); Equals() can be overridden for value equality.",
            "Equals is deprecated.",
            "== is always overridden.",
            "They are identical."
        ],
        "correctIndex": 0,
        "justification": "By default, == compares references for classes. Equals() is virtual — override it for value semantics. string overrides both so == does content comparison.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var a = new Person { Name = \"Ann\" };\nvar b = new Person { Name = \"Ann\" };\nConsole.WriteLine(a == b);       // False (reference)\n\nvar s1 = \"hello\"; var s2 = \"hel\" + \"lo\";\nConsole.WriteLine(s1 == s2);     // True (string overload)</pre>"
    }
];
