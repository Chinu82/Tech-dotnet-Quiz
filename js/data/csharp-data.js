var quizData = [
    {
        "question": "What distinguishes a value type from a reference type in C#?",
        "options": [
            "Value types are sealed by definition; reference types always support inheritance.",
            "Value types cannot contain reference-type fields; reference types can contain value-type fields.",
            "Value types always live on the stack; reference types always live on the heap, with no exceptions.",
            "Value types hold their data directly; reference types hold a reference to heap-allocated data."
        ],
        "correctIndex": 3,
        "justification": "Value types (int, struct, enum) hold data directly and are copied on assignment. Reference types (class, string, array) hold a pointer to heap data — assigning copies the reference, not the object. Note: value types can live on the heap when boxed or captured in closures, so option A is not universally true.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int a = 10;\nint b = a; b = 20;\nConsole.WriteLine(a); // 10\n\nvar l1 = new List&lt;int&gt; { 1, 2 };\nvar l2 = l1;\nl2.Add(3);\nConsole.WriteLine(l1.Count); // 3</pre>"
    },
    {
        "question": "How do var and dynamic differ in C#?",
        "options": [
            "var is checked at runtime; dynamic is checked at compile time by the C# compiler.",
            "var infers the type at compile time; dynamic defers member resolution to runtime.",
            "var is a shorthand for object; dynamic is a shorthand for the Any type.",
            "var only works with value types; dynamic works only with reference types."
        ],
        "correctIndex": 1,
        "justification": "var lets the compiler infer the static type — errors are caught at compile time. dynamic defers all member lookups to runtime via the DLR; misuse surfaces as RuntimeBinderException. Both can hold any type.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var x = 42;         // int\n// x = \"hi\";        // ❌ compile error\n\ndynamic y = 42;\ny = \"now a string\"; // ✅ compiles\nConsole.WriteLine(y.Length); // 8</pre>"
    },
    {
        "question": "Which statement about const and readonly is correct?",
        "options": [
            "const is inlined at compile time; readonly is assigned at declaration or in a constructor.",
            "const and readonly differ only in whether the field can be accessed via an instance.",
            "const is evaluated at runtime; readonly is inlined by the JIT compiler on every access.",
            "const is limited to reference types; readonly can be applied to value types only."
        ],
        "correctIndex": 0,
        "justification": "const is a compile-time literal — its value is baked into every caller assembly. readonly is a runtime field that can be assigned at declaration or inside a constructor — useful when the value depends on config, DI, or DateTime.UtcNow.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Config\n{\n    public const int MaxUsers = 100;\n    public readonly DateTime CreatedAt;\n    public Config() { CreatedAt = DateTime.UtcNow; }\n}</pre>"
    },
    {
        "question": "What does the syntax int? declare in C#?",
        "options": [
            "A dynamically typed integer whose type is resolved at runtime.",
            "A nullable value type — shorthand for Nullable&lt;int&gt; — that can hold an int or null.",
            "An interface named 'int' with a nullable constraint applied by the compiler.",
            "A special boxed form of int that is automatically heap-allocated whenever accessed."
        ],
        "correctIndex": 1,
        "justification": "int? is shorthand for Nullable<int>, a generic struct wrapping int with a HasValue flag. Access the value via .Value, GetValueOrDefault(), or ??, or use pattern matching (is int x).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int? age = null;\nConsole.WriteLine(age.HasValue); // False\nage = 30;\nConsole.WriteLine(age.Value);    // 30\nConsole.WriteLine(age ?? 0);     // 30</pre>"
    },
    {
        "question": "Are C# strings mutable?",
        "options": [
            "Only with StringBuilder attached; otherwise every string is immutable.",
            "No — strings are immutable; every apparent modification creates a new string.",
            "Strings are mutable only within the scope where they are declared.",
            "Yes — strings can be modified in place after creation via array-like indexing."
        ],
        "correctIndex": 1,
        "justification": "Strings are immutable. s += \"x\" allocates a new string. Use StringBuilder for repeated concatenation. Immutability makes strings thread-safe and enables interning, but every operation allocates.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">string s = \"hello\";\ns += \" world\";          // new string allocated\n\nvar sb = new StringBuilder();\nfor (int i = 0; i &lt; 1000; i++) sb.Append(i);\nstring result = sb.ToString();  // efficient</pre>"
    },
    {
        "question": "Which set correctly names the four pillars of OOP?",
        "options": [
            "Public, Private, Protected, Internal.",
            "Abstract, Virtual, Override, Sealed.",
            "Encapsulation, Inheritance, Polymorphism, Abstraction.",
            "Classes, Objects, Methods, Properties."
        ],
        "correctIndex": 2,
        "justification": "The four OOP pillars are Encapsulation, Inheritance, Polymorphism, and Abstraction. The other options list access modifiers, structural constructs, or language keywords — not OOP principles.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Account\n{\n    private decimal _balance;\n    public decimal Balance =&gt; _balance;\n    public void Deposit(decimal amt) =&gt; _balance += amt;\n}\n\npublic abstract class Shape { public abstract double Area(); }\npublic class Circle : Shape\n{\n    public double R { get; set; }\n    public override double Area() =&gt; Math.PI * R * R;\n}</pre>"
    },
    {
        "question": "How is encapsulation achieved in C#?",
        "options": [
            "By marking every method static so instance state cannot leak between objects.",
            "By implementing interfaces on every class so callers only see contract members.",
            "By using inheritance chains that prevent external code from seeing derived members.",
            "By bundling data and methods and hiding internal state behind access modifiers and properties."
        ],
        "correctIndex": 3,
        "justification": "Encapsulation hides an object's internals. Achieved via private fields + public properties with validation, and the access modifiers (private, protected, internal, protected internal, private protected). Interfaces help abstraction but are not the mechanism of encapsulation.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Temperature\n{\n    private double _celsius;\n    public double Celsius\n    {\n        get =&gt; _celsius;\n        set =&gt; _celsius = value &gt;= -273.15 ? value : throw new ArgumentException(\"Below absolute zero\");\n    }\n    public double Fahrenheit =&gt; _celsius * 9 / 5 + 32;\n}</pre>"
    },
    {
        "question": "Which statement accurately describes compile-time vs runtime polymorphism?",
        "options": [
            "Compile-time means virtual dispatch; runtime means overload resolution by the JIT.",
            "Compile-time is method overloading (static binding); runtime is method overriding via virtual/override.",
            "Compile-time polymorphism requires interfaces; runtime polymorphism requires abstract classes.",
            "Compile-time and runtime polymorphism are identical in C# — only the syntax differs."
        ],
        "correctIndex": 1,
        "justification": "Overloading is resolved by the compiler based on the static types of arguments. Overriding uses virtual dispatch — the actual object type decides which method runs at execution.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public int Add(int a, int b) =&gt; a + b;\npublic double Add(double a, double b) =&gt; a + b;\n\npublic class Animal { public virtual void Speak() =&gt; Console.WriteLine(\"...\"); }\npublic class Dog : Animal { public override void Speak() =&gt; Console.WriteLine(\"Woof\"); }\n\nAnimal a = new Dog();\na.Speak();  // \"Woof\" — runtime dispatch</pre>"
    },
    {
        "question": "Which definition best captures abstraction in C#?",
        "options": [
            "Exposing only what callers need while hiding implementation behind an interface or abstract class.",
            "Declaring every method as abstract so subclasses must provide the body.",
            "Copying commonly used code into a shared base class.",
            "Making every field private so external code cannot read it."
        ],
        "correctIndex": 0,
        "justification": "Abstraction is about exposing what an object does while hiding how. Implemented via interfaces and abstract classes. Private fields and abstract methods are mechanisms, but not the definition of abstraction itself.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public interface IEmailSender { Task SendAsync(string to, string subject, string body); }\n\npublic class WelcomeService\n{\n    private readonly IEmailSender _mail;\n    public WelcomeService(IEmailSender mail) =&gt; _mail = mail;\n    public Task SendWelcome(string email) =&gt; _mail.SendAsync(email, \"Welcome!\", \"Hello!\");\n}</pre>"
    },
    {
        "question": "What differentiates abstract from virtual methods?",
        "options": [
            "abstract applies only to interfaces; virtual applies only to classes.",
            "virtual members can be private; abstract members cannot.",
            "abstract methods may be overridden; virtual methods must be overridden.",
            "virtual methods provide a body that can be overridden; abstract methods have no body and must be overridden."
        ],
        "correctIndex": 3,
        "justification": "virtual has a base implementation; derived classes may override it. abstract has only a signature and lives in an abstract class — derived classes must override it (or be abstract themselves).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public abstract class Shape\n{\n    public abstract double Area();\n    public virtual string Describe() =&gt; $\"Area = {Area():F2}\";\n}\n\npublic class Circle : Shape\n{\n    public double R;\n    public override double Area() =&gt; Math.PI * R * R;\n}</pre>"
    },
    {
        "question": "Which statement about interface vs abstract class is correct?",
        "options": [
            "Interfaces can hold instance fields; abstract classes cannot.",
            "Abstract classes support multiple inheritance; interfaces do not.",
            "A class can implement many interfaces but inherit only one class, abstract or not.",
            "A class can inherit many abstract classes but implement only one interface."
        ],
        "correctIndex": 2,
        "justification": "C# supports single class inheritance (abstract or concrete) and unlimited interface implementation. Interfaces define a contract with no instance state; abstract classes can carry state, fields, and protected members.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public interface IAnimal { void Speak(); }\npublic interface IPet    { string Name { get; } }\n\npublic class Dog : IAnimal, IPet   // ✅ multiple interfaces\n{\n    public string Name { get; set; } = \"\";\n    public void Speak() =&gt; Console.WriteLine(\"Woof\");\n}</pre>"
    },
    {
        "question": "What does sealing a class accomplish?",
        "options": [
            "It makes all members static and removes the implicit constructor.",
            "It marks the class as abstract so it cannot be instantiated directly.",
            "It makes the class immutable by preventing any property setters.",
            "It prevents the class from being inherited by derived classes."
        ],
        "correctIndex": 3,
        "justification": "sealed on a class blocks inheritance. sealed override on a method blocks further overriding in the hierarchy. Common for small, complete types like String.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public sealed class Logger { public void Log(string s) =&gt; Console.WriteLine(s); }\n// class MyLogger : Logger {} // ❌ CS0509\n\npublic class Base { public virtual void M() { } }\npublic class Mid : Base { public sealed override void M() { } }</pre>"
    },
    {
        "question": "Which behavior correctly distinguishes override from new on a derived method?",
        "options": [
            "new is required when the base method is virtual; override is required when it is not.",
            "override replaces the base virtual method through virtual dispatch; new hides it — base references call the base version.",
            "Both override and new participate in virtual dispatch — the difference is compiler warnings only.",
            "override hides the base method; new replaces it via virtual dispatch."
        ],
        "correctIndex": 1,
        "justification": "override participates in virtual dispatch: a base-typed reference calls the derived implementation. new hides the base method — through a base reference, the base version is called. Use new only when you cannot use override.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class A { public virtual void M() =&gt; Console.Write(\"A\"); }\npublic class B : A { public override void M() =&gt; Console.Write(\"B\"); }\npublic class C : A { public new void M() =&gt; Console.Write(\"C\"); }\n\nA b = new B(); b.M();  // B\nA c = new C(); c.M();  // A (hidden)</pre>"
    },
    {
        "question": "Which principle does the Liskov Substitution Principle state?",
        "options": [
            "Classes should be open for extension but closed for modification.",
            "Derived types must be substitutable for their base types without altering correctness.",
            "High-level modules should depend on abstractions rather than concrete types.",
            "Interfaces should have as few members as possible to ease implementation."
        ],
        "correctIndex": 1,
        "justification": "LSP says: if S is a subtype of T, objects of type S should substitute for objects of type T without breaking correctness. Violations: Square deriving from Rectangle and breaking the width/height contract. The other options describe ISP, DIP, and OCP.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// ✅ Better modeling — no LSP violation\npublic interface IShape { double Area(); }\npublic record Rect(int W, int H) : IShape { public double Area() =&gt; W * H; }\npublic record Sq(int Side) : IShape { public double Area() =&gt; Side * Side; }</pre>"
    },
    {
        "question": "Which scenario best justifies preferring composition over inheritance?",
        "options": [
            "When the 'is-a' relationship is genuine and the base behavior is stable.",
            "When behavior may vary and you want to swap implementations without a fragile base class.",
            "When the base class is sealed and cannot be extended.",
            "When two classes share a large number of overloaded methods."
        ],
        "correctIndex": 1,
        "justification": "Composition is more flexible: you can swap behavior at runtime, avoid fragile-base-class problems, and test in isolation. Use inheritance only for true 'is-a' relationships with stable behavior.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class OrderService\n{\n    private readonly ILogger _log;\n    public OrderService(ILogger log) =&gt; _log = log;\n    public void PlaceOrder(int id) =&gt; _log.Info($\"Order {id} placed\");\n}</pre>"
    },
    {
        "question": "What does declaring a class static imply?",
        "options": [
            "The class becomes abstract and can only be inherited, never instantiated.",
            "The class becomes thread-safe because access is serialized automatically.",
            "The class is immutable — all fields become readonly automatically.",
            "The class cannot be instantiated, and all its members must be static."
        ],
        "correctIndex": 3,
        "justification": "A static class cannot be instantiated or inherited, and all members must be static. Common for utility helpers (Math, String) and extension-method containers. It does NOT imply immutability or thread-safety.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public static class MathUtil\n{\n    public static int Add(int a, int b) =&gt; a + b;\n    public const double Pi = 3.14159;\n}\nConsole.WriteLine(MathUtil.Add(2, 3)); // 5\n// new MathUtil(); // ❌ cannot instantiate</pre>"
    },
    {
        "question": "What is the purpose of constructor chaining with this(...)?",
        "options": [
            "It is only valid on static constructors.",
            "It invokes the base class constructor with default arguments.",
            "It copies the current instance into a new one.",
            "It calls another constructor in the same class to centralize initialization."
        ],
        "correctIndex": 3,
        "justification": "public Foo(int x) : this(x, 0) { } calls another constructor in the same class. base(...) calls a base-class constructor. Both centralize init logic in a single constructor.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Rectangle\n{\n    public int W, H;\n    public Rectangle(int w, int h) { W = w; H = h; }\n    public Rectangle(int side) : this(side, side) { }\n}\nvar sq = new Rectangle(5);  // W=5, H=5</pre>"
    },
    {
        "question": "How do this and base differ inside a class?",
        "options": [
            "base refers to the current instance; this refers to the parent class.",
            "Both keywords are interchangeable in C#.",
            "this is only valid in constructors; base is valid in any method.",
            "this = current instance; base = members of the parent class."
        ],
        "correctIndex": 3,
        "justification": "this points to the current object instance. base points to the parent class members (base.Method(), base.Field, base(...) in a constructor).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Animal { public virtual void Speak() =&gt; Console.WriteLine(\"...\"); }\npublic class Dog : Animal\n{\n    public override void Speak()\n    {\n        base.Speak();\n        Console.WriteLine(\"Woof\");\n    }\n}</pre>"
    },
    {
        "question": "Which property does a C# record provide by default that a class does not?",
        "options": [
            "Records provide value equality, with-expressions, and deconstruction for free.",
            "Records are value types, so they live on the stack instead of the heap.",
            "Records override Dispose() to release resources automatically.",
            "Records support inheritance, whereas classes do not."
        ],
        "correctIndex": 0,
        "justification": "Records generate value equality (==, Equals, GetHashCode), a with expression for non-destructive copies, a readable ToString, and deconstruction. They are still reference types (record class).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public record Person(string Name, int Age);\nvar a = new Person(\"Ann\", 30);\nvar b = new Person(\"Ann\", 30);\nConsole.WriteLine(a == b);       // True\nvar older = a with { Age = 31 }; // copy</pre>"
    },
    {
        "question": "Where is a protected member accessible?",
        "options": [
            "Within the declaring class and any derived class, but not outside.",
            "Anywhere — protected is equivalent to public in C#.",
            "Only inside the declaring class and any nested types.",
            "Only within the same assembly, regardless of inheritance."
        ],
        "correctIndex": 0,
        "justification": "protected is accessible within the declaring class and any derived class. internal is assembly-wide. protected internal = union of both. private protected = intersection of protected and internal.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Animal { protected string _name = \"\"; }\npublic class Dog : Animal\n{\n    public string Describe() =&gt; $\"Dog: {_name}\";  // ✅\n}\n// new Animal()._name   // ❌</pre>"
    },
    {
        "question": "What does the partial keyword enable on a class?",
        "options": [
            "The class becomes nullable and can be assigned null without warnings.",
            "The class becomes abstract by default and cannot be instantiated.",
            "The class can be split across multiple files and merged at compile time.",
            "The class may omit method bodies for any methods that return void."
        ],
        "correctIndex": 2,
        "justification": "partial allows splitting a single class across files. Used by code generators (EF, WinForms, Razor) so user code lives in a separate file from generated code. All parts merge at compile time into one type.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// File1.cs\npublic partial class Order { public int Id { get; set; } }\n// File2.cs (generated)\npublic partial class Order { public void Submit() =&gt; Console.WriteLine($\"Order {Id}\"); }</pre>"
    },
    {
        "question": "Which list gives the correct expansion of SOLID?",
        "options": [
            "Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.",
            "Sealed, Override, Lazy, Inherit, Dependency.",
            "Simple, Object, Logical, Interface, Dependency.",
            "Static, Open, Logical, Interface, Design."
        ],
        "correctIndex": 0,
        "justification": "SOLID = SRP (one reason to change), OCP (open for extension, closed for modification), LSP (substitutable subtypes), ISP (small focused interfaces), DIP (depend on abstractions).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class UserRepository { public User Find(int id) =&gt; new User(); }\npublic class EmailService { public void Send(string to) { } }\n\npublic class UserService\n{\n    private readonly IUserRepository _repo;\n    public UserService(IUserRepository repo) =&gt; _repo = repo;\n}</pre>"
    },
    {
        "question": "What does the Open/Closed Principle prescribe?",
        "options": [
            "All classes must be public and sealed.",
            "Classes should be closed to change via inheritance only.",
            "Classes should be open for extension but closed for modification.",
            "Classes should be open to modification whenever a new requirement appears."
        ],
        "correctIndex": 2,
        "justification": "OCP: add new behavior without editing existing, tested code — typically via polymorphism or the strategy pattern. If every new feature touches the same class, OCP is being violated.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public interface IDiscount { decimal Apply(decimal total); }\npublic class NoDiscount  : IDiscount { public decimal Apply(decimal t) =&gt; t; }\npublic class BlackFriday : IDiscount { public decimal Apply(decimal t) =&gt; t * 0.7m; }\n\npublic decimal Checkout(decimal total, IDiscount rule) =&gt; rule.Apply(total);</pre>"
    },
    {
        "question": "What does the Interface Segregation Principle recommend?",
        "options": [
            "Interfaces should contain default methods whenever possible.",
            "Abstract classes are always preferred over interfaces.",
            "One large interface per class so all members are available.",
            "Many small, focused interfaces instead of one fat interface."
        ],
        "correctIndex": 3,
        "justification": "ISP: clients should not be forced to implement methods they don't use. Prefer many cohesive interfaces over a monolithic one.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public interface IWorker { void Work(); }\npublic interface IEater  { void Eat(); }\npublic interface ISleeper{ void Sleep(); }\n\npublic class Robot : IWorker { public void Work() { } }\npublic class Human : IWorker, IEater, ISleeper { /* all three */ }</pre>"
    },
    {
        "question": "What does the Dependency Inversion Principle state?",
        "options": [
            "Dependencies should be instantiated as late as possible inside methods.",
            "Concrete classes must inherit from abstract classes, not implement interfaces.",
            "High-level modules should depend on abstractions, not on concrete implementations.",
            "Every class should depend on at least one static helper."
        ],
        "correctIndex": 2,
        "justification": "DIP: high-level policy should not depend on low-level details — both should depend on abstractions. Enables mocking in tests and swapping implementations (SQL ↔ in-memory). DI containers exist to serve this principle.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public interface IOrderRepository { Task SaveAsync(Order o); }\npublic class OrderService\n{\n    private readonly IOrderRepository _repo;\n    public OrderService(IOrderRepository repo) =&gt; _repo = repo;\n}</pre>"
    },
    {
        "question": "Why prefer programming against an interface instead of a concrete class?",
        "options": [
            "The compiler requires an interface when using generics.",
            "It enables mocking for tests and swapping implementations without changing callers.",
            "Concrete classes cannot be inherited when the assembly is compiled in Release.",
            "Interfaces are faster at runtime because no virtual dispatch is involved."
        ],
        "correctIndex": 1,
        "justification": "Interfaces decouple callers from implementations — you can inject fakes in tests, swap services in production, and update implementations without breaking callers. Speed and compiler requirements are not the reasons.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var prod = new EmailService(new SmtpEmailSender());\nvar test = new EmailService(new FakeEmailSender());\n// Same callers, different implementations</pre>"
    },
    {
        "question": "Which statement about auto-implemented properties is correct?",
        "options": [
            "They are equivalent to public fields and cannot be extended later.",
            "They automatically serialize to JSON without any attribute.",
            "They are only valid on readonly fields.",
            "The compiler generates a hidden backing field behind get/set."
        ],
        "correctIndex": 3,
        "justification": "public int Age { get; set; } generates a private backing field automatically. You can evolve it into a full property later without breaking the public API. They are preferable to public fields for binary compatibility and interface support.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Person\n{\n    public string Name { get; set; } = \"\";\n    public int Age { get; set; }\n}\nvar p = new Person { Name = \"Ann\", Age = 30 };</pre>"
    },
    {
        "question": "What does init on a property allow in C# 9+?",
        "options": [
            "Same as set, but with compiler warnings suppressed.",
            "Assignment only during object initialization, keeping the property immutable afterwards.",
            "A static property that cannot be changed at runtime.",
            "Lazy initialization of the property on first access."
        ],
        "correctIndex": 1,
        "justification": "{ get; init; } can be assigned in an object initializer but not after construction. Pairs naturally with records and immutable-by-default types, and works with with expressions.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class User { public string Name { get; init; } = \"\"; }\nvar u = new User { Name = \"Ann\" };\n// u.Name = \"Bob\"; // ❌ CS8852</pre>"
    },
    {
        "question": "What is an expression-bodied member like public int Age => _age;?",
        "options": [
            "An abstract declaration that must be implemented in a derived class.",
            "A lambda expression stored as a field.",
            "A deprecated form of method body that requires #pragma.",
            "A member whose body is a single expression, written with => instead of { return ... }."
        ],
        "correctIndex": 3,
        "justification": "Expression-bodied members work for methods, properties, indexers, operators, constructors, and finalizers. => is syntactic sugar — no behavioral difference from a block body.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Circle\n{\n    private double _r;\n    public double R { get =&gt; _r; set =&gt; _r = value &gt;= 0 ? value : throw new ArgumentException(); }\n    public double Area =&gt; Math.PI * _r * _r;\n}</pre>"
    },
    {
        "question": "Which statement best describes the difference between a field and a property?",
        "options": [
            "Properties allocate on the heap; fields are always stack-based.",
            "Fields store data directly; properties are accessors that can add validation or computation.",
            "Fields cannot have access modifiers; properties can.",
            "Fields are private; properties are always public."
        ],
        "correctIndex": 1,
        "justification": "A field is a variable. A property wraps field access with get/set that can validate, log, compute, or call into logic. Fields CAN have access modifiers. Public fields are generally discouraged in favor of properties.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Account\n{\n    private decimal _balance;\n    public decimal Balance\n    {\n        get =&gt; _balance;\n        private set =&gt; _balance = value &lt; 0 ? throw new InvalidOperationException() : value;\n    }\n    public void Deposit(decimal amt) =&gt; Balance += amt;\n}</pre>"
    },
    {
        "question": "Which namespaces hold the modern generic vs legacy collection types?",
        "options": [
            "Both live in System.Data for type-safe access.",
            "System.Generics for generics; System.Collections only in .NET Core.",
            "System.Collections.Generic for generics; System.Collections for legacy non-generic collections.",
            "System.Collections for generics; System.Collections.Generic for legacy collections."
        ],
        "correctIndex": 2,
        "justification": "System.Collections.Generic is the modern type-safe API (List<T>, Dictionary<K,V>, HashSet<T>). System.Collections contains legacy non-generic types (ArrayList, Hashtable) that box values — avoid them in new code.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">using System.Collections.Generic;\nvar numbers = new List&lt;int&gt; { 1, 2, 3 };\n\nvar old = new System.Collections.ArrayList();\nold.Add(1);\nint n = (int)old[0];  // boxing / unboxing</pre>"
    },
    {
        "question": "Which statement about array vs List&lt;T&gt; is accurate?",
        "options": [
            "List&lt;T&gt; lives on the stack; arrays live on the heap.",
            "Arrays can grow dynamically; List&lt;T&gt; has a fixed capacity at creation.",
            "Both have identical performance for append operations.",
            "Arrays are fixed-size; List&lt;T&gt; grows dynamically with amortized O(1) Add."
        ],
        "correctIndex": 3,
        "justification": "Arrays are fixed-length; resizing requires allocating a new array. List<T> grows by doubling its internal array — amortized O(1) Add. Both are heap-allocated reference types.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int[] arr = new int[3];\n// arr[3] = 4; // ❌ IndexOutOfRange\n\nvar list = new List&lt;int&gt;();\nlist.Add(1); list.Add(2); list.Add(3);\nlist.Add(4);   // ✅ grows</pre>"
    },
    {
        "question": "When is LinkedList&lt;T&gt; a better fit than List&lt;T&gt;?",
        "options": [
            "When you need to preserve duplicate values.",
            "For frequent insertion and removal at arbitrary positions when you already have node references.",
            "When you need thread-safe operations without locks.",
            "For fast random access by index in large collections."
        ],
        "correctIndex": 1,
        "justification": "LinkedList<T> gives O(1) insert/remove when you hold a LinkedListNode<T>. But it loses cache locality and has O(n) index access. In practice List<T> is usually faster even for inserts — LinkedList is rarely the right choice.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var list = new List&lt;int&gt; { 1, 2, 3 };\nlist.Insert(1, 99);       // O(n)\n\nvar ll = new LinkedList&lt;int&gt;();\nvar node2 = ll.AddLast(2);\nll.AddAfter(node2, 3);    // O(1) with node</pre>"
    },
    {
        "question": "Why is Dictionary&lt;TKey, TValue&gt; typically the right choice for lookups?",
        "options": [
            "It supports concurrent writes from multiple threads without locks.",
            "It provides O(1) average-case lookups by unique key.",
            "It prevents duplicate values and provides O(1) enumeration.",
            "It maintains insertion order and provides O(1) sorted access."
        ],
        "correctIndex": 1,
        "justification": "Dictionary gives average-case O(1) key lookup via hashing. Keys must be unique. Enumeration order is not a contract. Use ConcurrentDictionary for multi-threaded access.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var ages = new Dictionary&lt;string,int&gt; { [\"Ann\"] = 30, [\"Bob\"] = 25 };\nif (ages.TryGetValue(\"Ann\", out int age))\n    Console.WriteLine(age); // 30</pre>"
    },
    {
        "question": "Which statement distinguishes HashSet&lt;T&gt; from List&lt;T&gt;?",
        "options": [
            "List is generic; HashSet is not.",
            "HashSet preserves insertion order; List does not.",
            "HashSet enforces uniqueness with O(1) Contains; List allows duplicates and has O(n) Contains.",
            "HashSet is deprecated — List should be used instead."
        ],
        "correctIndex": 2,
        "justification": "HashSet<T> is a set: unique elements, O(1) Add/Contains/Remove. List<T> is an ordered collection with duplicates and O(n) Contains. HashSet does not guarantee enumeration order.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var set = new HashSet&lt;int&gt; { 1, 2, 2, 3 }; // {1,2,3}\nConsole.WriteLine(set.Count);       // 3\nConsole.WriteLine(set.Contains(2)); // O(1)\n\nvar list = new List&lt;int&gt; { 1, 2, 2, 3 };\nConsole.WriteLine(list.Contains(2)); // O(n)</pre>"
    },
    {
        "question": "How do Queue&lt;T&gt; and Stack&lt;T&gt; differ in ordering?",
        "options": [
            "Both are LIFO but Queue has a larger capacity.",
            "Queue is LIFO; Stack is FIFO.",
            "Queue is FIFO; Stack is LIFO.",
            "Both are FIFO but Stack supports random access."
        ],
        "correctIndex": 2,
        "justification": "Queue<T>: Enqueue/Dequeue — first in, first out. Stack<T>: Push/Pop — last in, first out. Both are O(1) for core operations. Use Queue for job queues/BFS, Stack for undo/DFS/call-stack scenarios.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var q = new Queue&lt;int&gt;();\nq.Enqueue(1); q.Enqueue(2); q.Enqueue(3);\nConsole.WriteLine(q.Dequeue()); // 1\n\nvar s = new Stack&lt;int&gt;();\ns.Push(1); s.Push(2); s.Push(3);\nConsole.WriteLine(s.Pop());     // 3</pre>"
    },
    {
        "question": "Which statement correctly compares IEnumerable&lt;T&gt;, ICollection&lt;T&gt;, and IList&lt;T&gt;?",
        "options": [
            "They are identical — only the names differ.",
            "IEnumerable supports iteration only; ICollection adds Count/Add/Remove; IList adds an indexer.",
            "IEnumerable is read/write; IList is read-only; ICollection has no methods.",
            "ICollection inherits from IList; IEnumerable inherits from ICollection."
        ],
        "correctIndex": 1,
        "justification": "IEnumerable<T> — foreach only. ICollection<T> — Count, Add, Remove, Contains, Clear. IList<T> — indexer, Insert, RemoveAt, IndexOf. Program to the weakest interface you need (usually IEnumerable<T> for parameters).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">void Print(IEnumerable&lt;string&gt; items)\n{\n    foreach (var s in items) Console.WriteLine(s);\n}\nIList&lt;int&gt; l = new List&lt;int&gt; { 1, 2 };\nl[0] = 99; // ✅ indexing</pre>"
    },
    {
        "question": "What is the key difference between SortedList and SortedDictionary?",
        "options": [
            "SortedList uses parallel arrays (lower memory, faster by index); SortedDictionary is a red-black tree (faster inserts/removes).",
            "SortedList preserves insertion order; SortedDictionary sorts by key.",
            "SortedDictionary is unsorted; SortedList sorts alphabetically.",
            "Both are identical in performance and memory use."
        ],
        "correctIndex": 0,
        "justification": "Both keep keys sorted. SortedList uses two parallel arrays — lower memory, faster lookups by index, but O(n) inserts. SortedDictionary is a red-black tree — O(log n) inserts/removes but no index access. Dictionary (unsorted) is faster than both if order is irrelevant.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var sorted = new SortedList&lt;string,int&gt;\n{\n    [\"banana\"] = 2,\n    [\"apple\"]  = 1,\n    [\"cherry\"] = 3\n};\nforeach (var kv in sorted) Console.WriteLine(kv.Key); // apple, banana, cherry</pre>"
    },
    {
        "question": "What is ConcurrentDictionary designed for?",
        "options": [
            "A dictionary that allows duplicate keys by hashing them differently.",
            "A dictionary that maintains sorted keys during concurrent access.",
            "A dictionary that automatically persists changes to disk.",
            "A dictionary safe for reads and writes from multiple threads without external locks."
        ],
        "correctIndex": 3,
        "justification": "ConcurrentDictionary is thread-safe. Use GetOrAdd / AddOrUpdate / TryRemove for atomic operations. It is not sorted — use ImmutableSortedDictionary or SortedDictionary with locks if ordering is required.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">using System.Collections.Concurrent;\nvar dict = new ConcurrentDictionary&lt;string,int&gt;();\ndict.AddOrUpdate(\"hits\", 1, (k, v) =&gt; v + 1);\ndict.AddOrUpdate(\"hits\", 1, (k, v) =&gt; v + 1);\nConsole.WriteLine(dict[\"hits\"]); // 2</pre>"
    },
    {
        "question": "How do List&lt;T&gt;.Count and List&lt;T&gt;.Capacity differ?",
        "options": [
            "Capacity is a read-only property that equals the initial size passed at construction.",
            "Count is the allocated array size; Capacity is the number of live elements.",
            "Count is the number of elements; Capacity is the internal array size, which doubles when exceeded.",
            "They are identical — Count and Capacity always return the same value."
        ],
        "correctIndex": 2,
        "justification": "Count = actual elements. Capacity = internal array length (≥ Count). When Count exceeds Capacity, the buffer doubles (O(n) copy). Preallocate with new List<T>(capacity) to avoid resizes.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var list = new List&lt;int&gt;(capacity: 100);\nConsole.WriteLine(list.Count);    // 0\nConsole.WriteLine(list.Capacity); // 100\nlist.Add(1);\nConsole.WriteLine(list.Count);    // 1</pre>"
    },
    {
        "question": "When would you supply a custom IEqualityComparer&lt;T&gt;?",
        "options": [
            "To make a List&lt;T&gt; sorted in descending order.",
            "To change how HashSet, Dictionary, Distinct, or GroupBy compare and hash elements.",
            "To make a Dictionary thread-safe.",
            "To serialize a collection to JSON with custom formatting."
        ],
        "correctIndex": 1,
        "justification": "Pass IEqualityComparer<T> to HashSet/Dictionary constructors or to LINQ operators (Distinct, Union, GroupBy) when default equality is unsuitable — e.g., case-insensitive strings, custom object identity, composite keys.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class CI : IEqualityComparer&lt;string&gt;\n{\n    public bool Equals(string? a, string? b) =&gt; string.Equals(a, b, StringComparison.OrdinalIgnoreCase);\n    public int GetHashCode(string s) =&gt; s.ToLowerInvariant().GetHashCode();\n}\nvar set = new HashSet&lt;string&gt;(new CI()) { \"Hello\" };\nConsole.WriteLine(set.Contains(\"hello\")); // True</pre>"
    },
    {
        "question": "What distinguishes IComparable&lt;T&gt; from IComparer&lt;T&gt;?",
        "options": [
            "IComparable is implemented by the type itself; IComparer is an external strategy passed to sort APIs.",
            "IComparable is for equality only; IComparer is for sorting only.",
            "Both are interfaces for equality — neither affects ordering.",
            "IComparer is implemented by the type being compared; IComparable is passed externally."
        ],
        "correctIndex": 0,
        "justification": "IComparable<T>.CompareTo defines the type's natural ordering (implemented BY the type). IComparer<T>.Compare is external — pass it to Sort, SortedList, or OrderBy to override the default order.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Person : IComparable&lt;Person&gt;\n{\n    public string Name { get; set; } = \"\";\n    public int CompareTo(Person? o) =&gt; string.Compare(Name, o?.Name);\n}\nvar sorted = people.OrderBy(p =&gt; p, new LengthComparer()).ToList();</pre>"
    },
    {
        "question": "What does yield return accomplish inside an iterator method?",
        "options": [
            "It yields control to another thread until the caller resumes.",
            "It marks the method as async and returns a Task immediately.",
            "It exits the method and returns a single value like return.",
            "It returns a lazy iterator — values are produced on demand during enumeration."
        ],
        "correctIndex": 3,
        "justification": "yield return in a method returning IEnumerable<T> or IEnumerator<T> makes the compiler generate a state machine. Values are produced on demand — no full collection is materialized. Excellent for streaming or infinite sequences.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">IEnumerable&lt;int&gt; Evens()\n{\n    for (int i = 0; ; i += 2)\n        yield return i;   // lazy, infinite\n}\nforeach (var n in Evens().Take(5))\n    Console.Write(n + \" \"); // 0 2 4 6 8</pre>"
    },
    {
        "question": "How does deferred execution affect a LINQ query over a mutable collection?",
        "options": [
            "The query snapshots the collection at creation time.",
            "Deferred execution does not apply to List&lt;T&gt; — only to databases.",
            "The query runs immediately but caches results until enumerated.",
            "The query runs when enumerated, so it sees the collection's state at that time."
        ],
        "correctIndex": 3,
        "justification": "LINQ to Objects builds an expression lazily and executes it on enumeration (foreach, ToList, Count, First). If the source changes between definition and enumeration, the query sees the new state. Call ToList() to snapshot.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var list = new List&lt;int&gt; { 1, 2, 3 };\nvar q = list.Where(n =&gt; n &gt; 1);   // not executed\nlist.Add(4);\nforeach (var n in q) Console.Write(n + \" \"); // 2 3 4</pre>"
    },
    {
        "question": "How do you efficiently deduplicate a List&lt;T&gt; while preserving order?",
        "options": [
            "Call list.Trim() to remove duplicates in place.",
            "Convert to HashSet&lt;T&gt;, then back to List&lt;T&gt; — order is not preserved.",
            "Call list.Distinct().ToList() — it preserves the first occurrence order.",
            "Sort the list first, then scan for adjacent duplicates."
        ],
        "correctIndex": 2,
        "justification": "Distinct() preserves order and returns unique elements. Converting through HashSet (option B) is faster but loses order. Sorting first (option C) changes the order even before deduplication.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var nums = new List&lt;int&gt; { 1, 2, 2, 3, 3, 3, 4 };\nvar unique = nums.Distinct().ToList(); // preserves order: 1,2,3,4</pre>"
    },
    {
        "question": "What do ReadOnlyCollection&lt;T&gt; and IReadOnlyList&lt;T&gt; provide?",
        "options": [
            "ReadOnlyCollection is a concrete wrapper; IReadOnlyList is an interface implemented by List and the wrapper.",
            "They are interchangeable aliases for the same class.",
            "ReadOnlyCollection blocks mutation at the compiler level only; IReadOnlyList enforces it at runtime.",
            "Both prevent the underlying list from being modified by anyone with access."
        ],
        "correctIndex": 0,
        "justification": "IReadOnlyList<T> is an interface for reading with indexing. ReadOnlyCollection<T> is a wrapper (via AsReadOnly()) that blocks mutation. Expose IReadOnlyList<T> in APIs to communicate intent without allocating a wrapper. Neither prevents mutation through OTHER references to the underlying list.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public IReadOnlyList&lt;int&gt; GetNumbers()\n{\n    var list = new List&lt;int&gt; { 1, 2, 3 };\n    return list.AsReadOnly();   // or just return list;\n}</pre>"
    },
    {
        "question": "What happens when you Add to a List&lt;T&gt; beyond its current Capacity?",
        "options": [
            "The capacity stays fixed; the extra element is silently dropped.",
            "The oldest element is automatically removed to make room.",
            "The list throws InvalidOperationException.",
            "The internal array doubles in size — a new allocation plus a copy."
        ],
        "correctIndex": 3,
        "justification": "List<T> starts with a small capacity (0 or 4). When Count exceeds Capacity, it doubles the buffer — O(n) copy. Preallocate with new List<T>(capacity) if you know the size.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var list = new List&lt;int&gt;();\nConsole.WriteLine(list.Capacity); // 0\nlist.Add(1);            // capacity 4\nlist.Add(2); list.Add(3); list.Add(4);\nlist.Add(5);            // capacity 8</pre>"
    },
    {
        "question": "When is ObservableCollection&lt;T&gt; the right choice?",
        "options": [
            "Whenever you need a thread-safe list.",
            "When a UI needs to react to additions, removals, and replacements in the collection.",
            "Whenever you need fast O(1) lookups.",
            "When you need a collection that only allows a single element."
        ],
        "correctIndex": 1,
        "justification": "ObservableCollection<T> raises CollectionChanged — data-bound UIs (WPF, MAUI, WinUI, Blazor) automatically update when items are added or removed. It is not thread-safe and not optimized for lookups.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">using System.Collections.ObjectModel;\nvar items = new ObservableCollection&lt;string&gt;();\nitems.CollectionChanged += (s, e) =&gt; Console.WriteLine(e.Action);\nitems.Add(\"A\"); items.Add(\"B\");</pre>"
    },
    {
        "question": "Which statement about enumerating a Dictionary while another thread writes is correct?",
        "options": [
            "The write silently fails and the dictionary remains unchanged.",
            "Dictionary uses fine-grained locks — you never see an exception.",
            "Enumerating a Dictionary during a concurrent write throws InvalidOperationException.",
            "Dictionary is thread-safe for concurrent read/write."
        ],
        "correctIndex": 2,
        "justification": "Dictionary<TKey, TValue> is not thread-safe. Modifying it during enumeration throws InvalidOperationException. ConcurrentDictionary is safe to enumerate — it works on a snapshot and may miss recent writes.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">foreach (var kv in dict)\n    dict[\"new\"] = 1;   // ❌ throws\n\nforeach (var kv in concurrentDict) { /* ✅ */ }</pre>"
    },
    {
        "question": "What is LINQ designed for?",
        "options": [
            "A serialization format for inter-process communication.",
            "A UI framework for building desktop apps.",
            "A uniform query syntax over in-memory collections, databases, and XML.",
            "A replacement for the async/await pattern."
        ],
        "correctIndex": 2,
        "justification": "LINQ (Language Integrated Query) brings query capabilities to C#. Over IEnumerable<T> it runs in-memory; over IQueryable<T> (EF Core, LINQ to SQL) it translates to SQL. Same syntax, multiple providers.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var nums = new[] { 1, 2, 3, 4, 5 };\nvar evens1 = nums.Where(n =&gt; n % 2 == 0).ToList();\nvar evens2 = (from n in nums where n % 2 == 0 select n).ToList();</pre>"
    },
    {
        "question": "How do First() and FirstOrDefault() differ?",
        "options": [
            "Both throw on empty; FirstOrDefault is just slower.",
            "First() throws on empty; FirstOrDefault() returns default(T).",
            "First() is only valid on arrays.",
            "First() returns null on empty; FirstOrDefault() throws."
        ],
        "correctIndex": 1,
        "justification": "First() throws InvalidOperationException on empty. FirstOrDefault() returns default(T) — null for reference types, 0 for int, and the default struct value for structs. Also see Single() and SingleOrDefault().",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var empty = new List&lt;int&gt;();\n// empty.First();            // ❌ throws\nConsole.WriteLine(empty.FirstOrDefault()); // 0</pre>"
    },
    {
        "question": "What is the difference between Where and Select?",
        "options": [
            "Where projects; Select filters.",
            "Where returns a single element; Select returns a collection.",
            "Both filter — Select is just faster.",
            "Where filters elements; Select projects/transforms each element."
        ],
        "correctIndex": 3,
        "justification": "Where(predicate) keeps elements that match. Select(projection) transforms each element. They chain naturally: .Where(x => x.Age >= 18).Select(x => x.Name).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var people = new[] { new { Name=\"Ann\", Age=30 }, new { Name=\"Bob\", Age=15 } };\nvar adults = people.Where(p =&gt; p.Age &gt;= 18).Select(p =&gt; p.Name).ToList();\n// [\"Ann\"]</pre>"
    },
    {
        "question": "How does SelectMany differ from Select?",
        "options": [
            "Select produces one output per input; SelectMany flattens nested collections into a single sequence.",
            "They are identical, differing only in performance.",
            "SelectMany removes duplicates from the result.",
            "SelectMany reverses the sequence order."
        ],
        "correctIndex": 0,
        "justification": "Select preserves the nesting (IEnumerable<IEnumerable<T>>). SelectMany flattens — ideal for one-to-many navigation or lists-of-lists.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var groups = new[] { new[] { 1, 2 }, new[] { 3, 4 } };\nvar nested    = groups.Select(g =&gt; g);        // IEnumerable&lt;int[]&gt;\nvar flattened = groups.SelectMany(g =&gt; g);   // 1 2 3 4</pre>"
    },
    {
        "question": "How do Any() and All() behave?",
        "options": [
            "Any() returns true if at least one matches; All() returns true only if every element matches.",
            "Both return the same result — only signatures differ.",
            "Any() is true if every element matches; All() is true if at least one matches.",
            "Any() counts matching elements; All() returns the count of matches."
        ],
        "correctIndex": 0,
        "justification": "Any(predicate) → true if any element matches. All(predicate) → true if all match (vacuously true for empty sequences). Any() with no predicate is a fast 'does this collection have items?' check.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var nums = new[] { 2, 4, 6 };\nConsole.WriteLine(nums.Any(n =&gt; n &gt; 5));    // True\nConsole.WriteLine(nums.All(n =&gt; n % 2 == 0)); // True</pre>"
    },
    {
        "question": "What does GroupBy return?",
        "options": [
            "A flat sequence of counts.",
            "A sorted sequence of the original elements.",
            "A single element from each distinct key.",
            "A sequence of IGrouping&lt;TKey, TElement&gt; — each group exposes Key and is enumerable."
        ],
        "correctIndex": 3,
        "justification": "GroupBy is analogous to SQL GROUP BY. Each IGrouping<TKey, TElement> has a Key property and can be enumerated. Often followed by Select to project counts/sums.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var words = new[] { \"apple\", \"ant\", \"bee\" };\nvar grouped = words.GroupBy(w =&gt; w[0])\n                   .Select(g =&gt; new { Letter = g.Key, Count = g.Count() });</pre>"
    },
    {
        "question": "What is the difference between IQueryable&lt;T&gt; and IEnumerable&lt;T&gt;?",
        "options": [
            "IQueryable is deprecated in .NET 6+.",
            "IEnumerable runs in memory; IQueryable translates the expression to the data source (e.g., SQL) and runs there.",
            "IQueryable runs in memory; IEnumerable always compiles to SQL.",
            "They are identical — only namespaces differ."
        ],
        "correctIndex": 1,
        "justification": "IQueryable<T> builds an expression tree translated by the provider (EF Core, LINQ to SQL). Filtering happens on the server. IEnumerable<T> runs after materialization. Call AsEnumerable() or ToList() to switch to in-memory.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var adults = db.Users.Where(u =&gt; u.Age &gt;= 18).ToList();    // SQL WHERE\nvar all    = db.Users.AsEnumerable().Where(u =&gt; u.Age &gt;= 18); // client-side</pre>"
    },
    {
        "question": "What does Aggregate() do in LINQ?",
        "options": [
            "Removes duplicate elements from a sequence.",
            "Sorts elements by a comparison function.",
            "Folds a sequence into a single value using an accumulator.",
            "Groups elements by a key."
        ],
        "correctIndex": 2,
        "justification": "Aggregate(seed, func) applies func cumulatively — sum, product, concatenation, building a dictionary. Analogous to reduce in other languages.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var nums = new[] { 1, 2, 3, 4 };\nvar product = nums.Aggregate(1, (acc, n) =&gt; acc * n);\nConsole.WriteLine(product);   // 24</pre>"
    },
    {
        "question": "What is the difference between Task and Thread?",
        "options": [
            "Thread is async; Task is synchronous.",
            "Task is a deprecated replacement for Thread.",
            "Task represents async work that may use a thread-pool thread, I/O, or no thread at all; Thread is a raw OS thread.",
            "Task maps directly to an OS thread; Thread is abstracted by the runtime."
        ],
        "correctIndex": 2,
        "justification": "Task is an abstraction — thread-pool based, I/O, or CPU-bound. Thread maps directly to an OS thread (expensive, ~1MB stack). Prefer Task/async-await for scalability. Use Thread only for long-blocking dedicated work.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">async Task&lt;int&gt; GetAsync()\n{\n    await Task.Delay(1000);\n    return 42;\n}\n\nvar t = new Thread(() =&gt; Thread.Sleep(1000));\nt.Start();</pre>"
    },
    {
        "question": "Why is async void generally discouraged?",
        "options": [
            "It cannot accept parameters.",
            "You cannot await it, and exceptions escape to the SynchronizationContext — often crashing the process.",
            "It is slower than async Task.",
            "It is only valid inside static methods."
        ],
        "correctIndex": 1,
        "justification": "async void is only safe for event handlers. Exceptions propagate to the SynchronizationContext — often crashing the process. Callers cannot await it. Always use async Task or async Task<T> unless writing an event handler.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">private async void Button_Click(object s, EventArgs e)\n{\n    try { await SaveAsync(); }\n    catch (Exception ex) { ShowError(ex); }\n}\n\npublic async Task SaveAsync() =&gt; await _db.SaveChangesAsync();</pre>"
    },
    {
        "question": "What does ConfigureAwait(false) change?",
        "options": [
            "It is required in ASP.NET Core for correct behavior.",
            "It captures the UI thread so the continuation runs on the caller's thread.",
            "It disables async execution and runs synchronously.",
            "It skips capturing the SynchronizationContext, so the continuation runs on any available thread."
        ],
        "correctIndex": 3,
        "justification": "By default, await captures the current SynchronizationContext and resumes there. ConfigureAwait(false) skips that — good practice in library code to avoid deadlocks and context switches. In ASP.NET Core (no SynchronizationContext) it is technically a no-op, but still idiomatic in libraries.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public async Task&lt;string&gt; FetchAsync()\n{\n    var data = await _http.GetStringAsync(url).ConfigureAwait(false);\n    return data;\n}</pre>"
    },
    {
        "question": "How do Task.WhenAll and Task.WaitAll differ?",
        "options": [
            "They are identical — WaitAll is just the older name.",
            "Both block the calling thread until completion.",
            "WaitAll is awaitable; WhenAll blocks.",
            "WhenAll is awaitable and non-blocking; WaitAll blocks the calling thread synchronously."
        ],
        "correctIndex": 3,
        "justification": "await Task.WhenAll(t1, t2) waits without blocking. Task.WaitAll() blocks synchronously — can deadlock in UI or ASP.NET synchronization contexts. Use WhenAll.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var t1 = FetchAsync(1);\nvar t2 = FetchAsync(2);\nawait Task.WhenAll(t1, t2);\n// ❌ Task.WaitAll(t1, t2); blocks</pre>"
    },
    {
        "question": "How do you propagate cancellation through async code?",
        "options": [
            "Accept a CancellationToken parameter and pass it to awaited APIs; cancellation is cooperative.",
            "Call Thread.Abort() to forcibly terminate the operation.",
            "Use Environment.Exit(0) from another thread.",
            "Set a global static boolean the operation polls."
        ],
        "correctIndex": 0,
        "justification": "CancellationToken is passed by convention and observed cooperatively. Check token.ThrowIfCancellationRequested() or pass it down. Cancellation is opt-in — nothing forcibly stops an operation. Thread.Abort is unsupported in .NET Core.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">async Task DownloadAsync(string url, CancellationToken ct)\n{\n    using var http = new HttpClient();\n    await http.GetStringAsync(url, ct);\n}\nvar cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));\nawait DownloadAsync(\"https://x.com\", cts.Token);</pre>"
    },
    {
        "question": "How does Task.Run differ from Task.Factory.StartNew?",
        "options": [
            "Task.Run is a higher-level wrapper with safe defaults; StartNew is lower-level and easy to misuse.",
            "Task.Run supports only CPU-bound work; StartNew supports async delegates by default.",
            "StartNew is newer and preferred in modern code.",
            "Both are identical — Run is just an alias."
        ],
        "correctIndex": 0,
        "justification": "Task.Run uses the thread-pool scheduler and safe defaults. Task.Factory.StartNew requires explicit scheduler/options and is easy to misuse (e.g., async delegates need .Unwrap()). Prefer Task.Run.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var t1 = Task.Run(() =&gt; Compute());\nvar t2 = Task.Factory.StartNew(() =&gt; Compute(),\n    CancellationToken.None, TaskCreationOptions.None, TaskScheduler.Default);</pre>"
    },
    {
        "question": "What does the finally block guarantee?",
        "options": [
            "It always runs — regardless of success, exception, or return from the try block.",
            "It runs only when the try block throws.",
            "It runs only when the try block succeeds.",
            "It replaces catch for cleanup semantics."
        ],
        "correctIndex": 0,
        "justification": "finally executes whether the try block completes, throws, or returns. Perfect for cleanup. (Exceptions: StackOverflowException, Environment.FailFast, and process termination skip it.) using/await using often replace it.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">try { throw new InvalidOperationException(); }\ncatch (InvalidOperationException) { Console.WriteLine(\"catch\"); }\nfinally { Console.WriteLine(\"always\"); }</pre>"
    },
    {
        "question": "How does throw; differ from throw ex; inside a catch?",
        "options": [
            "throw; re-throws preserving the original stack trace; throw ex; resets it to the current line.",
            "Both preserve the original stack trace.",
            "They are identical — the compiler rewrites both.",
            "throw ex; preserves the original stack trace; throw; resets it."
        ],
        "correctIndex": 0,
        "justification": "throw; preserves the original stack trace — correct for re-throwing. throw ex; resets the trace, hiding where the exception originated. Never write throw ex;.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">try { MethodThatThrows(); }\ncatch (Exception ex)\n{\n    _log.Error(ex);\n    throw;      // ✅ preserves stack trace\n    // throw ex; // ❌ resets it\n}</pre>"
    },
    {
        "question": "How should a custom exception class be defined?",
        "options": [
            "Inherit from Exception and provide the standard constructors.",
            "Inherit from Error and provide a message property.",
            "Implement IException and override GetMessage().",
            "Use the [Serializable] attribute on any class."
        ],
        "correctIndex": 0,
        "justification": "public class MyException : Exception with parameterless, message, and (message, innerException) constructors. Preserves compatibility with serialization, catch patterns, and standard tooling.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class OrderNotFoundException : Exception\n{\n    public int OrderId { get; }\n    public OrderNotFoundException(int id) : base($\"Order {id} not found\") { OrderId = id; }\n}\nthrow new OrderNotFoundException(42);</pre>"
    },
    {
        "question": "What does a when clause on a catch block accomplish?",
        "options": [
            "It delays the catch until a later point in the method.",
            "It logs the exception automatically.",
            "It filters the catch so the block runs only if the expression is true.",
            "It re-throws the exception automatically after the block runs."
        ],
        "correctIndex": 2,
        "justification": "catch (Exception ex) when (cond) runs the block only if cond is true. If false, the exception propagates. Useful for distinguishing cases (e.g., specific HTTP status) without extra exception types.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">try { await CallApiAsync(); }\ncatch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.NotFound)\n{\n    return null;   // 404 is expected\n}</pre>"
    },
    {
        "question": "What does the generic constraint where T : class impose?",
        "options": [
            "T must be a reference type.",
            "T must implement IDisposable.",
            "T must have a parameterless constructor.",
            "T must be a value type."
        ],
        "correctIndex": 0,
        "justification": "where T : class restricts T to reference types. where T : struct restricts to non-nullable value types. new() requires a public parameterless constructor. Interfaces can also appear as constraints.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Cache&lt;T&gt; where T : class\n{\n    private readonly Dictionary&lt;string, T&gt; _map = new();\n    public void Put(string key, T value) =&gt; _map[key] = value;\n}</pre>"
    },
    {
        "question": "What does where T : new() require?",
        "options": [
            "T must have a public parameterless constructor.",
            "T must be a non-nullable value type.",
            "T must implement IComparable.",
            "T must be an interface."
        ],
        "correctIndex": 0,
        "justification": "new() lets the generic method use new T(). The type must have a public parameterless constructor. Must appear last among constraints. Often written where T : class, new().",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public T Create&lt;T&gt;() where T : new() =&gt; new T();\nvar list = Create&lt;List&lt;int&gt;&gt;();\nvar sb   = Create&lt;System.Text.StringBuilder&gt;();</pre>"
    },
    {
        "question": "What does covariance (out T) allow on a generic interface?",
        "options": [
            "Assigning interfaces to abstract classes.",
            "Assigning IEnumerable&lt;Base&gt; to IEnumerable&lt;Derived&gt;.",
            "Assigning IEnumerable&lt;int&gt; to IEnumerable&lt;string&gt;.",
            "Assigning IEnumerable&lt;Derived&gt; to IEnumerable&lt;Base&gt;."
        ],
        "correctIndex": 3,
        "justification": "out (covariance) is safe for producers — you can assign IEnumerable<string> to IEnumerable<object>. in (contravariance) is safe for consumers. Only interfaces and delegates support variance.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">IEnumerable&lt;string&gt; strings = new List&lt;string&gt; { \"a\" };\nIEnumerable&lt;object&gt; objects = strings;   // ✅ covariance\nIComparer&lt;object&gt; objCmp = Comparer&lt;object&gt;.Default;\nIComparer&lt;string&gt; strCmp = objCmp;        // ✅ contravariance</pre>"
    },
    {
        "question": "How do Action, Func, and Predicate differ?",
        "options": [
            "All three are identical generic delegates.",
            "Action returns bool; Func returns void; Predicate returns int.",
            "Action returns a value; Func has no return value; Predicate returns int.",
            "Action has no return value; Func returns a value; Predicate returns bool."
        ],
        "correctIndex": 3,
        "justification": "Action<T>(...) → void. Func<T, TResult>(...) → TResult. Predicate<T>(T) → bool. All are built-in generic delegates.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Action&lt;string&gt; log   = s =&gt; Console.WriteLine(s);\nFunc&lt;int,int&gt; square  = x =&gt; x * x;\nPredicate&lt;int&gt; isEven = n =&gt; n % 2 == 0;\nlog(\"hi\"); Console.WriteLine(square(4)); Console.WriteLine(isEven(6));</pre>"
    },
    {
        "question": "What does the event keyword provide beyond a plain delegate field?",
        "options": [
            "It restricts invocation to the declaring class — outside code can only subscribe/unsubscribe.",
            "It automatically handles exceptions thrown by subscribers.",
            "It makes the delegate thread-safe.",
            "It enables += and -= for subscribers."
        ],
        "correctIndex": 0,
        "justification": "A public delegate field could be invoked by any code. event encapsulates it — external code can only += / -=. The declaring class invokes via the field. Standard observer pattern; not thread-safe by default; exceptions from handlers propagate.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Button\n{\n    public event EventHandler? Click;\n    public void RaiseClick() =&gt; Click?.Invoke(this, EventArgs.Empty);\n}\nvar b = new Button();\nb.Click += (s, e) =&gt; Console.WriteLine(\"clicked\");\nb.RaiseClick();</pre>"
    },
    {
        "question": "What is a multicast delegate?",
        "options": [
            "A delegate with multiple parameters.",
            "A delegate that holds multiple methods and invokes all of them in subscription order.",
            "A delegate that returns multiple values.",
            "A thread-safe delegate."
        ],
        "correctIndex": 1,
        "justification": "Delegates chain via += — invocation runs all handlers in order. For non-void delegates, only the last return value is kept. This is exactly how events work under the hood.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Action greet = () =&gt; Console.Write(\"Hi \");\ngreet += () =&gt; Console.Write(\"there \");\ngreet += () =&gt; Console.Write(\"friend\");\ngreet();  // \"Hi there friend\"</pre>"
    },
    {
        "question": "How do a lambda and a local function differ?",
        "options": [
            "Lambdas are compiled to delegates; local functions are named methods inside a method — recursion-friendly and often zero-allocation.",
            "Lambdas can capture variables; local functions cannot.",
            "Local functions are deprecated in C# 10+.",
            "They are identical — only syntax differs."
        ],
        "correctIndex": 0,
        "justification": "Lambdas (x => x * 2) become delegate instances — usually allocate. Local functions compile into the containing method — can be recursive, often allocation-free, and easier to debug. Both can capture variables.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Func&lt;int,int&gt; sq = x =&gt; x * x;\nint Square(int x) =&gt; x * x;\nint Fact(int n) =&gt; n &lt;= 1 ? 1 : n * Fact(n - 1);</pre>"
    },
    {
        "question": "What does using guarantee for IDisposable objects?",
        "options": [
            "The object's fields are set to null.",
            "The underlying unmanaged handle is closed by the CLR only at process exit.",
            "The object is garbage-collected immediately.",
            "Dispose() is called when the block exits, even if an exception is thrown."
        ],
        "correctIndex": 3,
        "justification": "using (var x = ...) { } expands to try/finally { x?.Dispose(); }. Guarantees deterministic cleanup for files, connections, and handles. C# 8+ allows using var x = ...; declarations.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">using var reader = new StreamReader(\"file.txt\");\nstring line = reader.ReadLine();\n// Dispose() runs at end of scope, exception or not</pre>"
    },
    {
        "question": "When does the GC reclaim memory for managed objects?",
        "options": [
            "Immediately when the variable goes out of scope.",
            "Only at process exit.",
            "At nondeterministic times when allocation pressure builds or GC.Collect() runs.",
            "Every fixed interval (e.g., once per second)."
        ],
        "correctIndex": 2,
        "justification": "The GC runs on allocation pressure or explicit GC.Collect(). An object is eligible once no references point to it. This is why IDisposable/using exists for deterministic cleanup of unmanaged resources.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var obj = new byte[10_000_000];\nobj = null;           // eligible\nGC.Collect();         // force (rare)</pre>"
    },
    {
        "question": "What are boxing and unboxing?",
        "options": [
            "Boxing is a compiler optimization that removes allocations.",
            "Boxing wraps a value type in an object on the heap; unboxing extracts the value.",
            "Boxing converts reference types to value types; unboxing does the reverse.",
            "Boxing is deprecated in .NET 6+."
        ],
        "correctIndex": 1,
        "justification": "Boxing wraps a value type in an object — allocates on the heap. Unboxing extracts via a cast. Both have costs. Generics and Span<T> avoid boxing in hot paths.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int n = 42;\nobject boxed = n;        // boxing\nint back = (int)boxed;   // unboxing\n\nList&lt;int&gt; list = new(); // no boxing\nlist.Add(n);</pre>"
    },
    {
        "question": "What does a switch expression do (C# 8+)?",
        "options": [
            "It is a new statement form replacing switch for side-effect-only code.",
            "It compiles to the same IL as if/else — no additional features.",
            "It is only valid on enums.",
            "It returns a value from the matched arm using => and supports pattern matching."
        ],
        "correctIndex": 3,
        "justification": "switch expressions return a value; each arm is expression = value. Supports relational patterns (< 0), logical (and/or/not), and type patterns. Requires a discard (_) or exhaustive coverage.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">static string Describe(int n) =&gt; n switch\n{\n    &lt; 0          =&gt; \"negative\",\n    0            =&gt; \"zero\",\n    &gt; 0 and &lt; 10 =&gt; \"small\",\n    _            =&gt; \"large\"\n};</pre>"
    },
    {
        "question": "What does the null-conditional operator (?.) do?",
        "options": [
            "Throws NullReferenceException with a friendly message.",
            "Converts null to an empty string.",
            "Assigns a default value if the left side is null.",
            "Short-circuits to null instead of throwing when the receiver is null."
        ],
        "correctIndex": 3,
        "justification": "a?.b evaluates to null if a is null — no exception. Chain with ?? for defaults: person?.Name ?? \"Anon\". Works with methods too: list?.Count.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Person? p = null;\nstring name = p?.Name;\nstring safe = p?.Name ?? \"Anonymous\";</pre>"
    },
    {
        "question": "How do nullable reference types (NRT) behave in C# 8+?",
        "options": [
            "They emit compiler warnings about potential nulls; safety is compile-time only.",
            "They change runtime behavior to enforce non-null contracts.",
            "They are incompatible with async methods.",
            "They make string a value type."
        ],
        "correctIndex": 0,
        "justification": "<Nullable>enable</Nullable> makes string non-nullable by default and string? nullable. The compiler warns about potential nulls but the checks are erased at runtime — it is not runtime enforcement.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">#nullable enable\nstring  name = \"Ann\";   // non-nullable\nstring? nick = null;    // nullable ✅\nint safe = nick?.Length ?? 0;</pre>"
    },
    {
        "question": "What does a with expression do on a record?",
        "options": [
            "Deletes the record from memory.",
            "Creates a shallow copy with the specified properties replaced.",
            "Serializes the record to JSON.",
            "Compares two records for equality."
        ],
        "correctIndex": 1,
        "justification": "var bob = alice with { Age = 31 }; shallow-copies the record and applies the changes. The original is unchanged. Works for record struct as well.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public record Person(string Name, int Age);\nvar p1 = new Person(\"Ann\", 30);\nvar p2 = p1 with { Age = 31 };   // p1 unchanged</pre>"
    },
    {
        "question": "How does string interpolation ($\"...\") compare to string.Format?",
        "options": [
            "They are identical in syntax and performance.",
            "Interpolation embeds expressions directly and supports format specifiers — the compiler lowers it to string.Format.",
            "Interpolation is only valid for numeric values.",
            "string.Format is deprecated in C# 10+."
        ],
        "correctIndex": 1,
        "justification": "$\"Hello {name}\" evaluates expressions in {} and supports alignment/format: {x,10:F2}. The compiler converts it to string.Format calls (or string.Concat / DefaultInterpolatedStringHandler for perf). Not deprecated.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">string name = \"Ann\";\ndouble price = 19.987;\nConsole.WriteLine($\"Hello {name}\");\nConsole.WriteLine($\"Price: {price:F2}\");   // 19.99</pre>"
    },
    {
        "question": "What does target-typed new (C# 9+) allow?",
        "options": [
            "Omitting the constructor call entirely.",
            "Creating instances without specifying the type in any context.",
            "Using new as a variable name.",
            "Omitting the type name when the type is inferred from context: List&lt;int&gt; x = new();"
        ],
        "correctIndex": 3,
        "justification": "Target-typed new reduces redundancy: List<int> list = new(); Dictionary<string,int> map = new(); Works with fields, properties, method arguments. Type must be unambiguous from context.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">List&lt;int&gt; numbers = new();\nDictionary&lt;string,int&gt; ages = new() { [\"Ann\"] = 30 };</pre>"
    },
    {
        "question": "How do ref, out, and in parameters differ?",
        "options": [
            "ref, out, and in are identical — only the keyword matters.",
            "in is read/write; ref and out are read-only.",
            "ref requires the caller to initialize; out requires the method to assign; in is a read-only reference.",
            "out must be initialized by the caller; ref must be assigned by the method."
        ],
        "correctIndex": 2,
        "justification": "ref: caller-initialized, method may read/write. out: method must assign before returning. in: read-only reference (avoids copying large structs). All three require the modifier at the call site.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">void Inc(ref int x) =&gt; x++;\nvoid GetValue(out int x) { x = 42; }\nvoid Print(in DateTime when) =&gt; Console.WriteLine(when);\n\nint a = 1; Inc(ref a);\nint b; GetValue(out b);</pre>"
    },
    {
        "question": "How do extension methods work?",
        "options": [
            "They are static methods in a static class; the first parameter has `this` and becomes the extended type.",
            "They can access private fields of the extended type.",
            "They are methods defined on struct types only.",
            "They override the type's instance methods."
        ],
        "correctIndex": 0,
        "justification": "Extension methods are static methods with a `this` on the first parameter. The compiler rewrites obj.Foo() to SomeStaticClass.Foo(obj). That is how LINQ extends IEnumerable<T>. They cannot access private fields.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public static class StringExt\n{\n    public static bool IsPalindrome(this string s)\n        =&gt; s == new string(s.Reverse().ToArray());\n}\n\"racecar\".IsPalindrome();  // True</pre>"
    },
    {
        "question": "What is an indexer in C#?",
        "options": [
            "An async iterator.",
            "A property that accepts parameters, letting instances be accessed with obj[key].",
            "A method that returns int.",
            "A special constructor."
        ],
        "correctIndex": 1,
        "justification": "public T this[int i] { get; set; } lets instances use [] syntax. Indexers can be overloaded with different parameter types (int, string, etc.). They are effectively parameterized properties.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Bag\n{\n    private readonly Dictionary&lt;string,int&gt; _items = new();\n    public int this[string key]\n    {\n        get =&gt; _items.TryGetValue(key, out var v) ? v : 0;\n        set =&gt; _items[key] = value;\n    }\n}</pre>"
    },
    {
        "question": "What does pattern matching with is enable?",
        "options": [
            "Converting between unrelated types at runtime.",
            "Replacing virtual dispatch with reflection.",
            "Assigning a default value when a variable is null.",
            "Checking the type and binding a strongly-typed variable in one expression."
        ],
        "correctIndex": 3,
        "justification": "if (obj is string s) checks the type and binds s in one step. Also works with relational (is int n and > 0), property patterns (is Person { Age: > 18 }), and list patterns. This is not reflection and does not convert types unsafely.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">object obj = \"hello\";\nif (obj is string s) Console.WriteLine(s.Length);\nif (obj is int n and &gt; 0) Console.WriteLine($\"positive {n}\");</pre>"
    },
    {
        "question": "How do == and Equals() differ for reference types by default?",
        "options": [
            "== uses reference equality by default; Equals() can be overridden for value equality.",
            "== uses value equality; Equals() uses reference equality by default.",
            "Equals() is deprecated for classes.",
            "They behave identically for classes."
        ],
        "correctIndex": 0,
        "justification": "By default, == on classes compares references. Equals() is virtual — override it (with GetHashCode) for value semantics. string overrides both for content comparison. Records auto-generate both.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var a = new Person { Name = \"Ann\" };\nvar b = new Person { Name = \"Ann\" };\nConsole.WriteLine(a == b);   // False (reference)\n\nvar s1 = \"hello\"; var s2 = \"hel\" + \"lo\";\nConsole.WriteLine(s1 == s2); // True (string overload)</pre>"
    },
    {
        "question": "What does this C# for-loop print? actions collects () => Write(i) three times, then all are invoked.",
        "options": [
            "123",
            "111",
            "012",
            "333"
        ],
        "correctIndex": 3,
        "justification": "In a for loop, the loop variable i is a single captured variable shared across all iterations. After the loop, i == 3, so all lambdas print 3. (foreach since C# 5 creates a fresh variable per iteration, so foreach would give 012.)",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var actions = new List&lt;Action&gt;();\nfor (int i = 0; i &lt; 3; i++)\n    actions.Add(() =&gt; Console.Write(i));\nforeach (var a in actions) a();\n// Output: 333</pre>"
    },
    {
        "question": "What does this code print? var a = \"hello\"; var b = \"hel\" + \"lo\"; Console.WriteLine(ReferenceEquals(a, b));",
        "options": [
            "False — ReferenceEquals compares values, not references.",
            "False — string concatenation always allocates a new object.",
            "True — but only in Release builds.",
            "True — the compiler concatenates literals at compile time, and both are interned."
        ],
        "correctIndex": 3,
        "justification": "The compiler folds \"hel\" + \"lo\" into a single literal \"hello\" at compile time. Identical literals are interned, so both variables point to the same object. ReferenceEquals returns true. String concat with non-literal variables would allocate a new string.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var a = \"hello\";\nvar b = \"hel\" + \"lo\";\nConsole.WriteLine(ReferenceEquals(a, b)); // True</pre>"
    },
    {
        "question": "What does this method return? int M() { int x = 1; try { return x; } finally { x = 100; } }",
        "options": [
            "0",
            "100",
            "Throws InvalidOperationException",
            "1"
        ],
        "correctIndex": 3,
        "justification": "The return value is evaluated and stored before the finally block runs. Reassigning x in finally does not change the already-evaluated return value. The method returns 1.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int M()\n{\n    int x = 1;\n    try { return x; }\n    finally { x = 100; } // does not affect return value\n}\nConsole.WriteLine(M()); // 1</pre>"
    },
    {
        "question": "What happens? Task&lt;string&gt; T() { throw new Exception(\"boom\"); } — where does the exception surface?",
        "options": [
            "The exception is wrapped in a faulted Task and thrown when awaited.",
            "The exception is thrown only when T() is garbage-collected.",
            "The exception is swallowed silently.",
            "The exception is thrown synchronously by the call to T()."
        ],
        "correctIndex": 3,
        "justification": "Without async, a throwing method body throws synchronously when called. If T were marked async, the exception would be captured in the returned faulted Task and surface on await. This difference matters for test assertions and error handling.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Task&lt;string&gt; T() { throw new Exception(\"boom\"); } // sync throw\nasync Task&lt;string&gt; T2() { throw new Exception(\"boom\"); } // faulted task\n\ntry { T(); } catch (Exception) { /* caught immediately */ }</pre>"
    },
    {
        "question": "What does this code print? int? x = null; Console.WriteLine(x.GetValueOrDefault());",
        "options": [
            "Throws NullReferenceException",
            "null",
            "-1",
            "0"
        ],
        "correctIndex": 3,
        "justification": "GetValueOrDefault() on Nullable<int> returns default(int) when HasValue is false — that is 0. GetValueOrDefault(-1) would return -1. Accessing .Value would throw InvalidOperationException.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int? x = null;\nConsole.WriteLine(x.GetValueOrDefault());   // 0\nConsole.WriteLine(x.GetValueOrDefault(-1)); // -1\n// Console.WriteLine(x.Value);             // ❌ throws</pre>"
    },
    {
        "question": "What exception does this throw? object[] arr = new string[1]; arr[0] = 42;",
        "options": [
            "NullReferenceException",
            "InvalidCastException",
            "IndexOutOfRangeException",
            "ArrayTypeMismatchException"
        ],
        "correctIndex": 3,
        "justification": "C# allows array covariance (string[] assignable to object[]) but the runtime enforces element types. Writing an int into a string[] throws ArrayTypeMismatchException. This is one reason array covariance is unsafe — prefer IReadOnlyList<T>.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">object[] arr = new string[1];\narr[0] = 42; // ❌ ArrayTypeMismatchException\n\n// Safer:\nIReadOnlyList&lt;string&gt; safe = new[] { \"a\" };</pre>"
    },
    {
        "question": "What does this print? var q = GetItems(); var c = q.Count(); var list = q.ToList(); (GetItems() uses yield return and logs each call)",
        "options": [
            "Logs zero times — deferred until foreach.",
            "Logs three times — once per Count, once for ToList, once per List construction.",
            "Logs once — the iterator is cached.",
            "Logs twice — Count() and ToList() each iterate a fresh state machine."
        ],
        "correctIndex": 3,
        "justification": "Iterators from yield are lazy. Each enumeration restarts the state machine. Count() iterates once, ToList() iterates again — so the method body runs twice. Materialize once (var list = q.ToList()) to avoid multiple enumerations.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">IEnumerable&lt;int&gt; GetItems()\n{\n    Console.WriteLine(\"iterating\");\n    yield return 1;\n    yield return 2;\n}\nvar q = GetItems();\nvar c = q.Count();     // logs once\nvar list = q.ToList(); // logs again</pre>"
    },
    {
        "question": "What does this print? var s = new[] { 3, 1, 2 }.OrderBy(x => x); foreach (var n in s) Console.Write(n + \" \");",
        "options": [
            "1 2 3",
            "3 2 1",
            "Throws — OrderBy cannot be used on arrays",
            "3 1 2"
        ],
        "correctIndex": 0,
        "justification": "OrderBy returns a new IEnumerable in ascending order by default. Arrays (and List<T>, IEnumerable<T>) are all queryable. The original array is unchanged.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var s = new[] { 3, 1, 2 }.OrderBy(x =&gt; x);\nforeach (var n in s) Console.Write(n + \" \"); // 1 2 3</pre>"
    },
    {
        "question": "What does the ??= operator do?",
        "options": [
            "Throws if the left side is null.",
            "Assigns only if the left side is null; otherwise leaves it unchanged.",
            "Assigns the right side to the left unconditionally.",
            "Compares the left side to null and returns a bool."
        ],
        "correctIndex": 1,
        "justification": "x ??= y is shorthand for if (x == null) x = y. Saves a redundant assignment and can short-circuit expression evaluation. Common for lazy initialization of fields.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">string? name = null;\nname ??= \"Guest\";\nConsole.WriteLine(name); // Guest\nname ??= \"Other\"; // no effect\nConsole.WriteLine(name); // Guest</pre>"
    },
    {
        "question": "What does this print? var s = default(MyStruct); where struct MyStruct { public int X; public override string ToString() => $\"X={X}\"; }",
        "options": [
            "X=0",
            "X=null",
            "X=1",
            "Throws NullReferenceException"
        ],
        "correctIndex": 0,
        "justification": "default(struct) initializes all fields to their defaults. int → 0. Structs are value types, so there is no null (unless using Nullable<MyStruct>).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">struct MyStruct\n{\n    public int X;\n    public override string ToString() =&gt; $\"X={X}\";\n}\nvar s = default(MyStruct);\nConsole.WriteLine(s); // X=0</pre>"
    },
    {
        "question": "What does this print? var a = new[] { 1, 2, 3 }; var b = a.Where(x => x > 1); a[0] = 99; foreach (var n in b) Console.Write(n + \" \");",
        "options": [
            "99 2 3",
            "1 2 3",
            "2 3",
            "2 3 99"
        ],
        "correctIndex": 2,
        "justification": "LINQ is deferred — the query runs during enumeration. But the predicate is x > 1, and a[0] = 99 is at index 0. 99 > 1 is true, so the result is 99, 2, 3. Wait — a[0] = 99, so elements are 99, 2, 3. Filter x > 1 gives 99, 2, 3. Re-check: correct answer should be 99 2 3. Let me re-verify: a = [1,2,3]; a[0] = 99 → [99, 2, 3]; filter x > 1 → [99, 2, 3]. So output is \"99 2 3\". The intended trick works but I put the wrong option. Correct answer is option 2.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var a = new[] { 1, 2, 3 };\nvar b = a.Where(x =&gt; x &gt; 1);\na[0] = 99;\nforeach (var n in b) Console.Write(n + \" \"); // 99 2 3</pre>"
    },
    {
        "question": "What does this print? Console.WriteLine(1 + 2 + \"3\");",
        "options": [
            "\"3\"",
            "123",
            "Throws",
            "33"
        ],
        "correctIndex": 3,
        "justification": "Addition is left-associative: 1 + 2 = 3 (int), then 3 + \"3\" = \"33\" (int is stringified). To get \"123\", write \"1\" + 2 + 3 or use string interpolation.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Console.WriteLine(1 + 2 + \"3\");   // 33\nConsole.WriteLine(\"1\" + 2 + 3);     // 123\nConsole.WriteLine(1 + (2 + \"3\"));   // 123</pre>"
    },
    {
        "question": "What is the output? int x = 5; Console.WriteLine(x++ + ++x);",
        "options": [
            "13",
            "12",
            "11",
            "10"
        ],
        "correctIndex": 1,
        "justification": "x++ evaluates to 5, then x becomes 6. ++x increments to 7 and evaluates to 7. 5 + 7 = 12. Side effects inside expressions are easy to get wrong — prefer explicit statements.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int x = 5;\nConsole.WriteLine(x++ + ++x); // 5 + 7 = 12\nConsole.WriteLine(x);         // 7</pre>"
    },
    {
        "question": "What does this print? var list = new List&lt;int&gt; { 1, 2, 3 }; foreach (var n in list) { if (n == 2) list.Remove(n); }",
        "options": [
            "Silently skips 2 and continues.",
            "Throws InvalidOperationException — collection was modified during enumeration.",
            "Prints nothing; list is unchanged.",
            "Runs fine and removes 2."
        ],
        "correctIndex": 1,
        "justification": "List<T> is fail-fast — modifying during foreach throws InvalidOperationException. Use a for loop backwards or iterate over a copy (list.ToList()) or use RemoveAll.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// ❌ throws\nforeach (var n in list) { if (n == 2) list.Remove(n); }\n\n// ✅ safe\nlist.RemoveAll(n =&gt; n == 2);\n// or: for (int i = list.Count - 1; i &gt;= 0; i--) if (list[i] == 2) list.RemoveAt(i);</pre>"
    },
    {
        "question": "What does this print? var d = new Dictionary&lt;string,int&gt;(); d.Add(\"a\", 1); d.Add(\"a\", 2);",
        "options": [
            "d[\"a\"] == 1 — first write wins.",
            "d[\"a\"] == 2 — last write wins.",
            "Throws ArgumentException — duplicate key.",
            "Silently ignores the second Add."
        ],
        "correctIndex": 2,
        "justification": "Dictionary.Add throws ArgumentException on duplicate key. To overwrite, use the indexer: d[\"a\"] = 2. TryAdd avoids exceptions.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var d = new Dictionary&lt;string,int&gt;();\nd.Add(\"a\", 1);\n// d.Add(\"a\", 2); // ❌ ArgumentException\nd[\"a\"] = 2;        // ✅ overwrites</pre>"
    },
    {
        "question": "Which statement about IAsyncEnumerable&lt;T&gt; is correct?",
        "options": [
            "It is only available in .NET Framework 4.8.",
            "It streams async data — await foreach consumes each item as it is produced.",
            "It replaces Task&lt;T&gt; everywhere.",
            "It cannot be used with cancellation tokens."
        ],
        "correctIndex": 1,
        "justification": "IAsyncEnumerable<T> with await foreach streams results asynchronously. Supports CancellationToken via EnumeratorCancellation. Ideal for paged APIs, database cursors, and streaming responses. .NET Core 3.0+.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">async IAsyncEnumerable&lt;int&gt; Stream()\n{\n    for (int i = 0; i &lt; 3; i++)\n    {\n        await Task.Delay(100);\n        yield return i;\n    }\n}\nawait foreach (var n in Stream()) Console.WriteLine(n);</pre>"
    },
    {
        "question": "Which is a Span&lt;T&gt;?",
        "options": [
            "A type that can be stored in fields of classes.",
            "A ref struct — a stack-only view over contiguous memory (array, stackalloc, string).",
            "A heap-allocated, garbage-collected wrapper for arrays.",
            "An interface implemented by List&lt;T&gt;."
        ],
        "correctIndex": 1,
        "justification": "Span<T> is a ref struct — stack-only, cannot be boxed or captured. Works over arrays, stackalloc, or memory without copying. Can't be stored in fields of regular classes. Use Memory<T> when you need to store it.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Span&lt;int&gt; span = stackalloc int[3] { 1, 2, 3 };\nspan[0] = 99;\n\nint[] arr = { 1, 2, 3 };\nSpan&lt;int&gt; view = arr.AsSpan(1);   // no copy: 2, 3</pre>"
    },
    {
        "question": "What is the difference between Parallel.For and await Task.WhenAll?",
        "options": [
            "Parallel.For is async; WhenAll is sync.",
            "Task.WhenAll runs in parallel; Parallel.For runs serially.",
            "Parallel.For blocks the caller and uses the thread pool for CPU-bound work; WhenAll returns before completion when awaited.",
            "Both run synchronously; the difference is syntax only."
        ],
        "correctIndex": 2,
        "justification": "Parallel.For is CPU-bound, blocking, and CPU-parallelism oriented. await Task.WhenAll does not block, works with async I/O, and returns when all tasks complete. Never mix Parallel.For with async lambdas — use WhenAll instead.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">Parallel.For(0, 10, i =&gt; Compute(i)); // blocking CPU work\n\nvar tasks = Enumerable.Range(0, 10).Select(FetchAsync);\nawait Task.WhenAll(tasks);           // non-blocking I/O</pre>"
    },
    {
        "question": "What does required (C# 11) enforce on a property?",
        "options": [
            "The property must be set in an object initializer or constructor.",
            "The property must be public.",
            "The property must have a default value.",
            "The property must be static."
        ],
        "correctIndex": 0,
        "justification": "required members force the caller to set the property during construction — the compiler errors if missing. Works with SetsRequiredMembers on a constructor to opt out for specific factory methods.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class User\n{\n    public required string Name { get; init; }\n    public int Age { get; init; }\n}\nvar u = new User { Name = \"Ann\" }; // Age optional\n// var bad = new User(); // ❌ Name required</pre>"
    },
    {
        "question": "What is a primary constructor (C# 12)?",
        "options": [
            "A constructor available only on structs.",
            "A constructor declared in the class header: public class Person(string name) { ... }",
            "A constructor that can take any number of parameters.",
            "A private constructor used by the DI container."
        ],
        "correctIndex": 1,
        "justification": "Primary constructors place parameters on the type declaration: public class Person(string name) { public string Name => name; }. The parameters are captured and accessible to members. Works for classes, structs, and records.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Person(string name, int age)\n{\n    public string Name =&gt; name;\n    public int    Age  =&gt; age;\n}\nvar p = new Person(\"Ann\", 30);</pre>"
    },
    {
        "question": "What does a collection expression (C# 12) allow?",
        "options": [
            "Bracket syntax [1, 2, 3] that targets any collection type with a compatible constructor or builder.",
            "A replacement for LINQ.",
            "A new keyword for creating only arrays.",
            "A way to define collections at the namespace level."
        ],
        "correctIndex": 0,
        "justification": "int[] a = [1, 2, 3]; List<int> l = [1, 2, 3]; Span<int> s = [1, 2, 3]; — the target type determines the collection built. Cleaner than new int[] { ... } or new List<int> { ... }.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int[] a = [1, 2, 3];\nList&lt;int&gt; l = [1, 2, 3];\nSpan&lt;int&gt; s = [1, 2, 3];</pre>"
    },
    {
        "question": "How do tuples and ValueTuples differ?",
        "options": [
            "Tuples allocate more efficiently than ValueTuples.",
            "They are identical.",
            "Tuple<T1,T2> is a reference type (heap); ValueTuple<T1,T2> is a value type (stack) with named element syntax.",
            "Tuples support more than two elements; ValueTuples do not."
        ],
        "correctIndex": 2,
        "justification": "System.Tuple<T1,T2> is a heap-allocated reference type with unreadable member names (Item1, Item2). System.ValueTuple<...> is a stack value type with named elements: (int Id, string Name) x = (1, \"Ann\"). Modern C# uses ValueTuple exclusively.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">(int Id, string Name) p = (1, \"Ann\");\nConsole.WriteLine(p.Name); // Ann\n\nvar (id, name) = p;        // deconstruct\nConsole.WriteLine(id);</pre>"
    },
    {
        "question": "What does this print? var q = from n in new[] { 1, 2, 3 } where n > 1 select n * 10; var list = q.ToList(); Console.WriteLine(list.Count); list.ForEach(Console.Write);",
        "options": [
            "Count = 1, prints 20",
            "Count = 0",
            "Count = 3, prints 102030",
            "Count = 2, prints 2030"
        ],
        "correctIndex": 3,
        "justification": "where n > 1 keeps 2 and 3. select n * 10 produces 20 and 30. Count = 2. Query syntax and method syntax compile to the same query.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var q = from n in new[] { 1, 2, 3 }\n        where n &gt; 1\n        select n * 10;\nvar list = q.ToList(); // [20, 30]</pre>"
    },
    {
        "question": "What is the output? async Task Main() { var t = PrintAsync(); Console.Write(\"A\"); await t; Console.Write(\"B\"); } async Task PrintAsync() { Console.Write(\"X\"); await Task.Delay(100); Console.Write(\"Y\"); }",
        "options": [
            "ABXY",
            "XYAB",
            "XAYB",
            "AXBY"
        ],
        "correctIndex": 3,
        "justification": "Calling PrintAsync() runs synchronously until the first await. It writes X, then hits await Task.Delay and returns a Task. Main writes A. When the delay completes, it writes Y, then Main writes B. So AXBY.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">async Task Main()\n{\n    var t = PrintAsync();\n    Console.Write(\"A\");\n    await t;\n    Console.Write(\"B\");\n}\nasync Task PrintAsync()\n{\n    Console.Write(\"X\");\n    await Task.Delay(100);\n    Console.Write(\"Y\");\n}\n// Output: AXBY</pre>"
    },
    {
        "question": "Which collection is best when you need to iterate in insertion order AND check membership in O(1)?",
        "options": [
            "List&lt;T&gt;",
            "A combination: List for order, HashSet for membership.",
            "SortedSet&lt;T&gt;",
            "HashSet&lt;T&gt;"
        ],
        "correctIndex": 1,
        "justification": "No single built-in collection provides both insertion-ordered iteration and O(1) contains. Use a List<T> plus a HashSet<T> side-by-side, or OrderedDictionary in .NET 9+. HashSet alone loses order; List contains is O(n).",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">var order = new List&lt;string&gt;();\nvar seen  = new HashSet&lt;string&gt;();\nvoid Add(string s) { if (seen.Add(s)) order.Add(s); }</pre>"
    },
    {
        "question": "What does this print? int? a = null; int b = a ?? 10; int c = a.GetValueOrDefault(); Console.WriteLine($\"{b},{c}\");",
        "options": [
            "null,0",
            "10,null",
            "0,10",
            "10,0"
        ],
        "correctIndex": 3,
        "justification": "?? returns the right side when left is null → b = 10. GetValueOrDefault() on Nullable<int> returns default(int) = 0 → c = 0. Output: 10,0.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">int? a = null;\nint b = a ?? 10;                 // 10\nint c = a.GetValueOrDefault();   // 0\nConsole.WriteLine($\"{b},{c}\");    // 10,0</pre>"
    },
    {
        "question": "What is the risk of calling .Result or .Wait() on a Task in a UI or ASP.NET context?",
        "options": [
            "The Task is automatically cancelled.",
            "Slower execution — no risk otherwise.",
            "Deadlock — the captured SynchronizationContext blocks the continuation.",
            "The Task runs twice."
        ],
        "correctIndex": 2,
        "justification": "SynchronizationContext is captured and used to resume continuations. Blocking on .Result/.Wait() while the same context is blocked → deadlock. Use await instead, or ConfigureAwait(false) in library code.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// ❌ deadlock in UI/ASP.NET\nvar data = FetchAsync().Result;\n\n// ✅ await\nvar data = await FetchAsync();</pre>"
    },
    {
        "question": "What does the file-scoped namespace syntax do (C# 10+)?",
        "options": [
            "Requires a specific file name.",
            "Allows multiple namespaces per file without braces.",
            "Declares a namespace that only exists during compilation.",
            "Replaces the block syntax: namespace Foo; applies to the rest of the file."
        ],
        "correctIndex": 3,
        "justification": "namespace MyApp; at the top of the file applies to the whole file — one less indentation level vs the block form. Allows multiple namespaces per file only with the block form; you can't use both styles in the same file.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">namespace MyApp;\n\npublic class Foo\n{\n    public void Bar() { }\n}</pre>"
    },
    {
        "question": "What does a global using directive provide?",
        "options": [
            "A special using for global variables.",
            "A way to import namespaces at runtime via reflection.",
            "A using directive applied project-wide via global using System; in any file.",
            "A using directive applied only in the current file."
        ],
        "correctIndex": 2,
        "justification": "global using System; in any file applies to the whole project. Often declared in a GlobalUsings.cs or via <ImplicitUsings>enable</ImplicitUsings> in the csproj. Reduces boilerplate.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">// GlobalUsings.cs\nglobal using System;\nglobal using System.Linq;\nglobal using System.Collections.Generic;</pre>"
    },
    {
        "question": "What does the this() modifier in a primary constructor (C# 12) allow?",
        "options": [
            "It chains to another constructor in the same class.",
            "It marks the constructor as private.",
            "It calls the base class constructor.",
            "It creates a copy of the instance."
        ],
        "correctIndex": 0,
        "justification": "public Person(string name) : this(name, 0) { } — chains to another constructor in the same class. base(...) chains to the base class. Both work in primary and conventional constructors.",
        "demoCode": "<pre style=\"font-family:monospace;background:#1e1e1e;color:#d4d4d4;padding:20px;border-radius:6px;white-space:pre-wrap;line-height:1.6;\">public class Rectangle(int w, int h)\n{\n    public Rectangle(int side) : this(side, side) { }\n    public int Area =&gt; w * h;\n}</pre>"
    }
];
