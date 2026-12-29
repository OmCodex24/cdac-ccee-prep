// C-DAC PGCP-AC (Aug 2026) — AC07: Microsoft .NET Technologies (C# 13 & .NET 9)
// Extra Question Bank: 120 Easy & Medium MCQs (+10 per session d1–d12: 5 Easy, 5 Medium)

window.CCEE_QUESTIONS = (window.CCEE_QUESTIONS || []).concat([
    // =========================================================================
    // SESSION d1: .NET Framework & CLR (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d1_em01",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "Intermediate Language (IL) & Assemblies (EXEs/DLLs)",
        difficulty: "Easy",
        q: "Which .NET CLI command compiles the C# source files in the current project folder into an assembly (.dll or .exe)?",
        options: [
            "dotnet build",
            "dotnet format",
            "dotnet list",
            "dotnet clean"
        ],
        ans: 0,
        exp: "'dotnet build' restores dependencies (unless skipped) and invokes the Roslyn compiler to emit the project's .dll/.exe assembly and supporting files."
    },
    {
        id: "d1_em02",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "Intermediate Language (IL) & Assemblies (EXEs/DLLs)",
        difficulty: "Easy",
        q: "What type of .NET assembly is designed to hold reusable types for other apps to reference and has NO Main entry point?",
        options: [
            "Native kernel driver (.sys)",
            "Class Library (.dll)",
            "Console host executable (.exe)",
            "Configuration file (.json)"
        ],
        ans: 1,
        exp: "A Class Library compiles to a .dll containing reusable classes, interfaces, and methods without an application entry point."
    },
    {
        id: "d1_em03",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "Intermediate Language (IL) & Assemblies (EXEs/DLLs)",
        difficulty: "Medium",
        q: "What is the purpose of a .pdb (Program Database) file generated alongside a .NET assembly during compilation?",
        options: [
            "It stores SQL Server database tables offline",
            "It encrypts the assembly with a strong-name key",
            "It maps IL instructions back to source files and line numbers for debugging and stack traces",
            "It caches NuGet packages inside the bin folder"
        ],
        ans: 2,
        exp: "PDB symbol files allow debuggers and exception stack traces to resolve exact C# filenames and line numbers corresponding to compiled IL."
    },
    {
        id: "d1_em04",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "CLR: JIT Compilation, Memory Mgmt & GC, AppDomain, CLS, CTS, Security",
        difficulty: "Easy",
        q: "What does JIT stand for in the .NET CLR, and what is its primary role?",
        options: [
            "Java Integration Tool — imports JAR libraries into C#",
            "Joint Index Table — speeds up array bounds checking",
            "JSON Interchange Type — serializes objects over HTTP",
            "Just-In-Time compiler — converts IL into native machine code at runtime as methods execute"
        ],
        ans: 3,
        exp: "The CLR's JIT compiler translates CIL instructions into CPU-specific native machine code on demand and caches it for the lifetime of the process."
    },
    {
        id: "d1_em05",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "CLR: JIT Compilation, Memory Mgmt & GC, AppDomain, CLS, CTS, Security",
        difficulty: "Medium",
        q: "In .NET Garbage Collection, what happens to a Generation 0 object that is still reachable after surviving a Gen 0 collection cycle?",
        options: [
            "It is promoted to Generation 1",
            "It is immediately moved to the stack",
            "It is converted into a value type struct",
            "It is deleted on the next frame regardless of references"
        ],
        ans: 0,
        exp: "The generational GC promotes surviving Gen 0 objects to Gen 1, and survivors of Gen 1 collections eventually move to Gen 2."
    },
    {
        id: "d1_em06",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "CLR: JIT Compilation, Memory Mgmt & GC, AppDomain, CLS, CTS, Security",
        difficulty: "Medium",
        q: "Which types of objects are allocated on the Large Object Heap (LOH) in the .NET Garbage Collector?",
        options: [
            "All reference types declared inside static classes",
            "Objects that are 85,000 bytes or larger (such as very large arrays)",
            "Every string longer than 16 characters",
            "Only objects implementing IDisposable"
        ],
        ans: 1,
        exp: "By default, objects of 85,000 bytes or more go straight onto the LOH to avoid costly copying during Gen 0/Gen 1 compactions."
    },
    {
        id: "d1_em07",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: ".NET Framework vs .NET Core vs Mono vs Xamarin",
        difficulty: "Easy",
        q: "In Microsoft's modern .NET release cadence, what support tier applies to odd-numbered releases such as .NET 9?",
        options: [
            "Legacy Maintenance Only",
            "End-of-Life on release day",
            "Standard Term Support (STS), while even-numbered releases like .NET 8 are Long Term Support (LTS)",
            "Windows-Only Support (WOS)"
        ],
        ans: 2,
        exp: "Even-numbered .NET releases (.NET 6, 8, 10) are LTS releases, while odd-numbered releases (.NET 7, 9) are STS releases receiving patches for a shorter support window."
    },
    {
        id: "d1_em08",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: ".NET Framework vs .NET Core vs Mono vs Xamarin",
        difficulty: "Medium",
        q: "How does a 'self-contained' deployment in .NET 9 differ from a 'framework-dependent' deployment?",
        options: [
            "Framework-dependent apps cannot run on Linux or macOS",
            "Self-contained apps require Visual Studio installed on the target machine",
            "Framework-dependent apps compile C# directly to JavaScript",
            "Self-contained apps bundle the .NET runtime with the app; framework-dependent apps require the runtime to be pre-installed on the host"
        ],
        ans: 3,
        exp: "Self-contained publishing produces a larger output that runs without an existing .NET runtime install, whereas framework-dependent apps stay small and share the host runtime."
    },
    {
        id: "d1_em09",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "Managed vs Unmanaged Code & ILDASM",
        difficulty: "Easy",
        q: "Which of the following is an example of unmanaged code invoked from a .NET application?",
        options: [
            "A native C/C++ DLL function compiled for Windows or Linux",
            "A C# class compiled to CIL inside a .dll",
            "A Razor View compiled by ASP.NET Core",
            "A LINQ query over a List<string>"
        ],
        ans: 0,
        exp: "Native C/C++ binaries execute directly on the OS outside the CLR's garbage collector and type safety checks, making them unmanaged code."
    },
    {
        id: "d1_em10",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "Managed vs Unmanaged Code & ILDASM",
        difficulty: "Medium",
        q: "Which interoperability mechanism lets managed C# code call functions exported by unmanaged native libraries (such as C DLLs)?",
        options: [
            "Entity Framework Core Migrations",
            "Platform Invoke (P/Invoke) using [DllImport] or source-generated [LibraryImport]",
            "LINQ to Objects",
            "Razor Tag Helpers"
        ],
        ans: 1,
        exp: "P/Invoke marshals data types between managed .NET code and native C/C++ libraries. .NET 7+ recommends [LibraryImport] for source-generated marshaling."
    },

    // =========================================================================
    // SESSION d2: C# Basics, Methods & Properties (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d2_em01",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Method Overloading, Optional, Named & params Parameters",
        difficulty: "Easy",
        q: "Where must optional parameters (parameters with default values) be placed in a C# method parameter list?",
        options: [
            "Before all required parameters",
            "Inside square brackets before the method name",
            "After all required parameters",
            "They can only be placed in constructors"
        ],
        ans: 2,
        exp: "C# requires optional parameters to appear after all required parameters (and before any 'params' parameter) so positional arguments remain unambiguous."
    },
    {
        id: "d2_em02",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Method Overloading, Optional, Named & params Parameters",
        difficulty: "Medium",
        q: "How many 'params' parameters may a single C# method declare, and where must it appear in the signature?",
        options: [
            "Up to two, placed at the start and end",
            "Unlimited, as long as each has a different type",
            "One, placed anywhere before optional parameters",
            "At most one, and it must be the last parameter in the method signature"
        ],
        ans: 3,
        exp: "A method can have at most one 'params' parameter and it must be listed last so the compiler knows where the variable argument list ends."
    },
    {
        id: "d2_em03",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "C# Data Types & CTS Equivalents",
        difficulty: "Easy",
        q: "Which CTS struct corresponds to the C# 'bool' keyword, and what is its default value as a field?",
        options: [
            "System.Boolean, default false",
            "System.Bool, default 0",
            "System.Bit, default true",
            "System.Flag, default null"
        ],
        ans: 0,
        exp: "C# 'bool' is an alias for System.Boolean; uninitialized boolean fields default to false and cannot be implicitly converted to/from int."
    },
    {
        id: "d2_em04",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "C# Data Types & CTS Equivalents",
        difficulty: "Medium",
        q: "What is the fundamental difference between 'var' and 'dynamic' in C#?",
        options: [
            "'var' can change types at runtime; 'dynamic' is immutable",
            "'var' is statically inferred and locked at compile time; 'dynamic' defers type checking to runtime",
            "'dynamic' can only store numeric types",
            "Both disable all compiler type checking"
        ],
        ans: 1,
        exp: "'var' still gives full compile-time static typing (the compiler infers the type from the initializer), whereas 'dynamic' bypasses compile-time checks using the DLR."
    },
    {
        id: "d2_em05",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Local Functions",
        difficulty: "Easy",
        q: "Which access modifier (such as public, protected, or private) can be applied to a local function declared inside a method?",
        options: [
            "public only",
            "private only",
            "None — local functions cannot have access modifiers because they are always private to the enclosing member",
            "internal only"
        ],
        ans: 2,
        exp: "Local functions are strictly scoped to their containing method/constructor/accessor, so C# disallows access modifiers on them."
    },
    {
        id: "d2_em06",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Local Functions",
        difficulty: "Medium",
        q: "Inside a C# method, can you invoke a local function on a line that appears BEFORE the local function's declaration in that same method?",
        options: [
            "No — it always causes a CS0103 compile error",
            "Only if the local function is marked async",
            "Only if the local function returns void",
            "Yes — a local function is in scope throughout its enclosing method block, even above its declaration"
        ],
        ans: 3,
        exp: "Unlike lambda variables that must be assigned before use, local functions are hoisted into the enclosing block's scope and may be called before their declaration line."
    },
    {
        id: "d2_em07",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Properties (get/set, readonly)",
        difficulty: "Easy",
        q: "What does the C# compiler automatically generate behind the scenes for an auto-implemented property like 'public string Title { get; set; }'?",
        options: [
            "A hidden private backing field along with get and set accessor methods",
            "A public static constant field",
            "A database column mapping automatically",
            "A thread-safe lock object"
        ],
        ans: 0,
        exp: "Auto-implemented properties eliminate boilerplate by having the compiler synthesize a private anonymous backing field and accessor methods."
    },
    {
        id: "d2_em08",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Properties (get/set, readonly)",
        difficulty: "Medium",
        q: "Which declaration lets external classes read a 'Balance' property while restricting updates to code inside the declaring class only?",
        options: [
            "private decimal Balance { public get; set; }",
            "public decimal Balance { get; private set; }",
            "readonly decimal Balance { get; set; }",
            "public readonly decimal Balance { set; }"
        ],
        ans: 1,
        exp: "Adding 'private' to the 'set' accessor keeps reading public while ensuring only methods inside the declaring type can mutate the property."
    },
    {
        id: "d2_em09",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Constructors, Object Initializers & Destructors",
        difficulty: "Easy",
        q: "What happens when you define a parameterized constructor in a C# class WITHOUT explicitly writing a parameterless constructor?",
        options: [
            "The compiler always generates a public parameterless constructor anyway",
            "The class becomes abstract automatically",
            "The compiler does NOT generate a default parameterless constructor, so 'new MyClass()' fails to compile",
            "The runtime invokes the parameterized constructor with nulls"
        ],
        ans: 2,
        exp: "C# synthesizes an implicit parameterless constructor only when a class declares NO constructors at all."
    },
    {
        id: "d2_em10",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Constructors, Object Initializers & Destructors",
        difficulty: "Medium",
        q: "What is the purpose of ': this(...)' in a C# constructor declaration (e.g., public User(string name) : this(name, \"Member\"))?",
        options: [
            "To inherit fields from the parent class",
            "To invoke a static destructor after creation",
            "To make the constructor execute asynchronously",
            "To chain and execute another constructor in the same class before running the current constructor's body"
        ],
        ans: 3,
        exp: "Constructor chaining with ': this(...)' reuses initialization logic from an overloaded constructor in the same type, avoiding duplication."
    },

    // =========================================================================
    // SESSION d3: Inheritance, Interfaces & Static (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d3_em01",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Method Hiding (new) vs override, Sealed Methods/Classes",
        difficulty: "Easy",
        q: "Which modifier must a concrete base class place on a method so that a derived class can override it for runtime polymorphism?",
        options: [
            "static",
            "virtual",
            "sealed",
            "readonly"
        ],
        ans: 1,
        exp: "Methods in C# are non-virtual by default. A base class must mark a method 'virtual' (or 'abstract' in an abstract class) to allow 'override' in subclasses."
    },
    {
        id: "d3_em02",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Method Hiding (new) vs override, Sealed Methods/Classes",
        difficulty: "Medium",
        q: "On which kind of method is the 'sealed' modifier allowed in C#?",
        options: [
            "Any private helper method",
            "Any static constructor",
            "Only a method that is also marked 'override', preventing further derived classes from overriding it",
            "Any interface method declaration"
        ],
        ans: 2,
        exp: "'sealed override' stops the override chain at the current class so subclasses below it cannot override that virtual member further."
    },
    {
        id: "d3_em03",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Explicit Interface Implementation & Default Interface Methods",
        difficulty: "Medium",
        q: "What problem is explicit interface implementation primarily used to solve in C#?",
        options: [
            "Allowing interfaces to store instance fields",
            "Improving garbage collection speed",
            "Making private constructors callable from outside the class",
            "Resolving naming conflicts when a class implements two interfaces that define members with the exact same signature"
        ],
        ans: 3,
        exp: "Explicit implementation (e.g., void IPrintable.Print() and void ISaveable.Print()) lets a class give distinct implementations to colliding interface members."
    },
    {
        id: "d3_em04",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Access Specifiers, Constructors in Hierarchy",
        difficulty: "Easy",
        q: "What is the DEFAULT access modifier of a top-level class declared inside a namespace when no modifier is specified?",
        options: [
            "internal",
            "public",
            "private",
            "protected"
        ],
        ans: 0,
        exp: "Top-level classes and structs default to 'internal' (visible anywhere within the same assembly). Class members default to 'private'."
    },
    {
        id: "d3_em05",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Access Specifiers, Constructors in Hierarchy",
        difficulty: "Medium",
        q: "Which syntax invokes a specific parameterized constructor of the base class from a derived class constructor?",
        options: [
            "public Dog(string name) : super(name) { }",
            "public Dog(string name) : base(name) { }",
            "public Dog(string name) extends base(name) { }",
            "public Dog(string name) : parent(name) { }"
        ],
        ans: 1,
        exp: "C# uses ': base(...)' (not 'super') on derived constructors to select and forward arguments to a base class constructor."
    },
    {
        id: "d3_em06",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Abstract Classes & Methods",
        difficulty: "Easy",
        q: "Can a C# class directly inherit from two different abstract classes at the same time?",
        options: [
            "Yes, if both classes have no fields",
            "Yes, by separating them with semicolons",
            "No — C# allows inheriting from only ONE class (abstract or concrete), though a class may implement multiple interfaces",
            "Yes, as long as one is marked sealed"
        ],
        ans: 2,
        exp: "C# enforces single class inheritance to avoid the diamond problem, while permitting multiple interface implementations."
    },
    {
        id: "d3_em07",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Abstract Classes & Methods",
        difficulty: "Medium",
        q: "Which capability does an abstract class have that a C# interface still does NOT allow?",
        options: [
            "Declaring method signatures without bodies",
            "Being used as a variable reference type",
            "Declaring properties and events",
            "Declaring instance fields and instance constructors"
        ],
        ans: 3,
        exp: "Even with default interface methods, C# interfaces cannot hold instance state fields or instance constructors; abstract classes can."
    },
    {
        id: "d3_em08",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Static Members, Static Classes & Static Local Functions",
        difficulty: "Easy",
        q: "How are static methods and properties (such as Math.Max) accessed in C#?",
        options: [
            "Through the type name itself (e.g., Math.Max(4, 9)), not via an object instance",
            "Only through a variable created with 'new Math()'",
            "Only using Reflection",
            "Only inside the Program.cs Main method"
        ],
        ans: 0,
        exp: "Static members belong to the type rather than any instance, so C# requires qualifying them with the class/struct name."
    },
    {
        id: "d3_em09",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Operator Overloading, IDisposable, IComparable",
        difficulty: "Easy",
        q: "Which single method is defined by the System.IDisposable interface for releasing unmanaged resources?",
        options: [
            "void Close()",
            "void Dispose()",
            "void Finalize()",
            "void Release()"
        ],
        ans: 1,
        exp: "IDisposable defines 'void Dispose()', enabling deterministic cleanup of unmanaged handles like file streams, sockets, and database connections."
    },
    {
        id: "d3_em10",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Operator Overloading, IDisposable, IComparable",
        difficulty: "Medium",
        q: "Which C# construct acts as syntactic sugar for calling Dispose() inside a try/finally block on an IDisposable object?",
        options: [
            "The lock statement",
            "The checked block",
            "The using statement or using declaration",
            "The yield return statement"
        ],
        ans: 2,
        exp: "A 'using' statement or C# 8+ 'using var res = ...;' declaration guarantees Dispose() executes even if an exception occurs inside the scope."
    },

    // =========================================================================
    // SESSION d4: Value/Ref Types & Arrays (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d4_em01",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "out & ref parameters",
        difficulty: "Easy",
        q: "When calling a C# method declared as 'void Increment(ref int x)', how must the caller pass the variable 'count'?",
        options: [
            "Increment(count);",
            "Increment(*count);",
            "Increment(&count);",
            "Increment(ref count);"
        ],
        ans: 3,
        exp: "C# requires the 'ref' keyword at both the method declaration and the call site so pass-by-reference mutation is explicit to readers."
    },
    {
        id: "d4_em02",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "out & ref parameters",
        difficulty: "Medium",
        q: "When calling 'GetMinMax(out int min, out int max)' in C# 7+ if you only care about 'min', which syntax ignores the 'max' out argument?",
        options: [
            "GetMinMax(out int min, out _);",
            "GetMinMax(out int min, null);",
            "GetMinMax(out int min, void);",
            "GetMinMax(out int min, skip);"
        ],
        ans: 0,
        exp: "The discard '_' tells the compiler to ignore the unassigned 'out' value without allocating or naming an unused variable."
    },
    {
        id: "d4_em03",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Value Types (struct, enum) vs Reference Types",
        difficulty: "Easy",
        q: "Given a custom struct 'Point', what happens when you execute 'Point p2 = p1;' and then modify 'p2.X = 99;'?",
        options: [
            "p1.X also changes to 99 because structs share heap references",
            "p1.X remains unchanged because struct assignment copies the value",
            "A NullReferenceException is thrown",
            "The code fails to compile"
        ],
        ans: 1,
        exp: "Structs are value types; assignment copies all field data into the new variable, so subsequent changes to p2 do not affect p1."
    },
    {
        id: "d4_em04",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Value Types (struct, enum) vs Reference Types",
        difficulty: "Easy",
        q: "Which attribute marks an enum so its members can be combined as bitwise flags (e.g., Permissions.Read | Permissions.Write)?",
        options: [
            "[Bitmask]",
            "[EnumSet]",
            "[Flags]",
            "[Combine]"
        ],
        ans: 2,
        exp: "The [Flags] attribute indicates bitfield usage and makes ToString() format combined enum values as comma-separated names (e.g., 'Read, Write')."
    },
    {
        id: "d4_em05",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Value Types (struct, enum) vs Reference Types",
        difficulty: "Medium",
        q: "What happens at runtime when executing: object obj = 42; double d = (double)obj; ?",
        options: [
            "d cleanly becomes 42.0",
            "d becomes 0.0 silently",
            "The code fails to compile",
            "InvalidCastException is thrown because a boxed value type must be unboxed to its exact original type (int) first"
        ],
        ans: 3,
        exp: "Unboxing enforces exact type matching: you must write 'double d = (int)obj;' to unbox as int before widening to double."
    },
    {
        id: "d4_em06",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Nullable Types, Nullable Reference Types, ?? and ??=",
        difficulty: "Easy",
        q: "What does the null-coalescing expression 'string label = title ?? \"Untitled\";' evaluate to when 'title' is null?",
        options: [
            "\"Untitled\"",
            "null",
            "string.Empty",
            "Throws ArgumentNullException"
        ],
        ans: 0,
        exp: "The '??' operator returns its left operand if non-null; otherwise it evaluates and returns the fallback right operand."
    },
    {
        id: "d4_em07",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Nullable Types, Nullable Reference Types, ?? and ??=",
        difficulty: "Medium",
        q: "Given 'string? name = null;', what is the value of 'int? len = name?.Length;' using the null-conditional operator?",
        options: [
            "0",
            "null (no exception is thrown)",
            "-1",
            "Throws NullReferenceException"
        ],
        ans: 1,
        exp: "The '?.' operator short-circuits when the receiver is null and produces null (making the result type int? for value-type members like Length)."
    },
    {
        id: "d4_em08",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Arrays (single, multidim, jagged), Indices & Ranges, Indexers",
        difficulty: "Easy",
        q: "For a 2D rectangular array declared as 'int[,] matrix = new int[3, 4];', what value does matrix.Length return?",
        options: [
            "3",
            "4",
            "12",
            "7"
        ],
        ans: 2,
        exp: "Length returns the total element count across all dimensions (3 × 4 = 12). Use matrix.GetLength(0) for rows (3) and GetLength(1) for columns (4)."
    },
    {
        id: "d4_em09",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Arrays (single, multidim, jagged), Indices & Ranges, Indexers",
        difficulty: "Medium",
        q: "Given 'int[] nums = { 5, 10, 15, 20, 25 };', what array does the slice expression 'nums[..2]' produce?",
        options: [
            "{ 5, 10, 15 }",
            "{ 15, 20, 25 }",
            "{ 10, 15 }",
            "{ 5, 10 }"
        ],
        ans: 3,
        exp: "Omitting the start index defaults to 0, and range end index 2 is exclusive, returning elements at indices 0 and 1: { 5, 10 }."
    },
    {
        id: "d4_em10",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Arrays (single, multidim, jagged), Indices & Ranges, Indexers",
        difficulty: "Medium",
        q: "Which syntax correctly declares an indexer inside a C# class so callers can read/write items using obj[index]?",
        options: [
            "public string this[int index] { get { ... } set { ... } }",
            "public string operator[](int index) { get { ... } }",
            "public string index(int index) { get { ... } }",
            "public indexer string[int index] { get { ... } }"
        ],
        ans: 0,
        exp: "C# indexers are declared like properties using the 'this' keyword followed by square-bracketed parameter(s)."
    },

    // =========================================================================
    // SESSION d5: Generics & Collections (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d5_em01",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic vs Non-Generic Collections",
        difficulty: "Easy",
        q: "Which generic collection operates in LIFO (Last-In, First-Out) order using Push() and Pop() methods?",
        options: [
            "Stack<T>",
            "Queue<T>",
            "HashSet<T>",
            "LinkedList<T>"
        ],
        ans: 0,
        exp: "Stack<T> adds elements to the top with Push() and removes the most recently added item with Pop()."
    },
    {
        id: "d5_em02",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic vs Non-Generic Collections",
        difficulty: "Easy",
        q: "Which generic collection operates in FIFO (First-In, First-Out) order using Enqueue() and Dequeue() methods?",
        options: [
            "Stack<T>",
            "Queue<T>",
            "SortedSet<T>",
            "Dictionary<TKey, TValue>"
        ],
        ans: 1,
        exp: "Queue<T> appends items at the rear via Enqueue() and removes the oldest item from the front via Dequeue()."
    },
    {
        id: "d5_em03",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic vs Non-Generic Collections",
        difficulty: "Medium",
        q: "How does SortedDictionary<TKey, TValue> differ from Dictionary<TKey, TValue> in System.Collections.Generic?",
        options: [
            "SortedDictionary allows duplicate keys",
            "Dictionary sorts keys alphabetically automatically",
            "Dictionary uses a hash table (unordered, O(1) avg lookup); SortedDictionary uses a balanced tree keeping keys sorted (O(log n) lookup)",
            "SortedDictionary cannot hold reference types"
        ],
        ans: 2,
        exp: "Use Dictionary for fastest unordered key lookups and SortedDictionary when keys must stay sorted during frequent inserts/deletes."
    },
    {
        id: "d5_em04",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic vs Non-Generic Collections",
        difficulty: "Medium",
        q: "Which namespace contains the legacy non-generic collections such as ArrayList and Hashtable?",
        options: [
            "System.Linq",
            "System.Collections.Generic",
            "System.Collections.Concurrent",
            "System.Collections"
        ],
        ans: 3,
        exp: "System.Collections holds the older object-based non-generic types, while System.Collections.Generic provides modern type-safe generic collections."
    },
    {
        id: "d5_em05",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic Classes, Methods & Generic Constraints",
        difficulty: "Easy",
        q: "Which C# keyword introduces constraints on a generic type parameter (e.g., restricting T to reference types or interfaces)?",
        options: [
            "where",
            "extends",
            "requires",
            "constraint"
        ],
        ans: 0,
        exp: "Generic constraints use 'where T : ...' clauses after the class/method signature."
    },
    {
        id: "d5_em06",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic Classes, Methods & Generic Constraints",
        difficulty: "Medium",
        q: "Inside a generic method 'T GetDefault<T>() => default(T);', what values are returned for GetDefault<int>() and GetDefault<string>()?",
        options: [
            "null and \"\"",
            "0 and null",
            "1 and string.Empty",
            "Throws InvalidOperationException for int"
        ],
        ans: 1,
        exp: "default(T) evaluates to zeroed memory for value types (0 for int, false for bool) and null for reference types (like string)."
    },
    {
        id: "d5_em07",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic Classes, Methods & Generic Constraints",
        difficulty: "Medium",
        q: "When combining multiple constraints on the same type parameter (such as base class, interface, and new()), where must 'new()' appear?",
        options: [
            "First, before the base class",
            "In the middle between base class and interfaces",
            "Last, after base class and interface constraints",
            "Order never matters in C#"
        ],
        ans: 2,
        exp: "C# requires constraint ordering: primary constraint (class/struct/base class) first, interface constraints next, and 'new()' always last."
    },
    {
        id: "d5_em08",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "ICollection, IList, IDictionary, foreach & Tuples",
        difficulty: "Easy",
        q: "Which interface is standardly implemented by a collection so it can be traversed using a C# 'foreach' loop?",
        options: [
            "ICloneable",
            "IDisposable",
            "IComparable<T>",
            "IEnumerable (or IEnumerable<T>)"
        ],
        ans: 3,
        exp: "foreach consumes the iterator returned by GetEnumerator(), which is exposed by IEnumerable / IEnumerable<T> (or via duck-typing pattern)."
    },
    {
        id: "d5_em09",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "ICollection, IList, IDictionary, foreach & Tuples",
        difficulty: "Easy",
        q: "Given a method returning a tuple '(int Id, string Name) GetUser()', which syntax deconstructs the return value directly into local variables?",
        options: [
            "var (id, name) = GetUser();",
            "var [id, name] = GetUser();",
            "var { id, name } = GetUser();",
            "unpack (id, name) from GetUser();"
        ],
        ans: 0,
        exp: "Parentheses syntax 'var (id, name) = GetUser();' unpacks ValueTuple fields positionally into separate local variables."
    },
    {
        id: "d5_em10",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "ICollection, IList, IDictionary, foreach & Tuples",
        difficulty: "Medium",
        q: "When iterating directly over a 'Dictionary<string, int>' with 'foreach (var entry in scores)', what is the type of 'entry'?",
        options: [
            "string",
            "KeyValuePair<string, int>",
            "Tuple<string, int>",
            "DictionaryEntry"
        ],
        ans: 1,
        exp: "Generic Dictionary<TKey, TValue> yields KeyValuePair<TKey, TValue> structs (which also support deconstruction via var (k, v) in scores)."
    },

    // =========================================================================
    // SESSION d6: Delegates & Lambdas (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d6_em01",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Built-in Action, Func, Predicate Delegates",
        difficulty: "Easy",
        q: "What method signature does 'Func<string>' (with only one generic argument) represent?",
        options: [
            "Takes one string and returns void",
            "Takes one string and returns bool",
            "Takes no parameters and returns a string",
            "Takes one string and returns a string"
        ],
        ans: 2,
        exp: "In Func<TResult>, the single type parameter is the return type, so Func<string> represents a parameterless method returning string."
    },
    {
        id: "d6_em02",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Built-in Action, Func, Predicate Delegates",
        difficulty: "Medium",
        q: "Which statement accurately compares Predicate<string> and Func<string, bool> in C#?",
        options: [
            "Predicate<string> returns void instead of bool",
            "Func<string, bool> accepts two string parameters",
            "They are identical aliases so you can assign a Predicate<string> variable directly to Func<string, bool>",
            "They have the same signature, but are distinct delegate types so direct variable assignment between them fails to compile"
        ],
        ans: 3,
        exp: "C# delegates are nominally typed: even though both take string and return bool, Predicate<string> and Func<string, bool> are not directly assignable without wrapping."
    },
    {
        id: "d6_em03",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Built-in Action, Func, Predicate Delegates",
        difficulty: "Medium",
        q: "Which built-in delegate type represents a method taking NO parameters and returning void?",
        options: [
            "Action",
            "Func<void>",
            "Predicate<void>",
            "Action<void>"
        ],
        ans: 0,
        exp: "The non-generic System.Action delegate encapsulates a method with zero parameters and a void return type."
    },
    {
        id: "d6_em04",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Delegates & Multicast Delegates",
        difficulty: "Easy",
        q: "From which base class do all custom C# delegate types implicitly derive?",
        options: [
            "System.Action",
            "System.MulticastDelegate",
            "System.EventArgs",
            "System.MethodInfo"
        ],
        ans: 1,
        exp: "Every delegate declaration compiles to a sealed class inheriting from System.MulticastDelegate (which itself inherits from System.Delegate)."
    },
    {
        id: "d6_em05",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Delegates & Multicast Delegates",
        difficulty: "Easy",
        q: "Which C# keyword is used to declare a custom delegate type such as a callback signature?",
        options: [
            "callback",
            "funcptr",
            "delegate",
            "handler"
        ],
        ans: 2,
        exp: "The 'delegate' keyword defines a type-safe reference type for methods matching a specified parameter list and return type."
    },
    {
        id: "d6_em06",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Delegates & Multicast Delegates",
        difficulty: "Medium",
        q: "Which method lets you inspect or invoke each individual target inside a multicast delegate's invocation list?",
        options: [
            "GetMethods()",
            "ListSubscribers()",
            "SplitHandlers()",
            "GetInvocationList()"
        ],
        ans: 3,
        exp: "GetInvocationList() returns a Delegate[] array of all combined methods so callers can handle exceptions per handler or collect every return value."
    },
    {
        id: "d6_em07",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Delegates & Multicast Delegates",
        difficulty: "Medium",
        q: "Suppose a multicast delegate has handlers A, B, and C attached in order. If B throws an unhandled exception when the delegate is invoked, what happens to C?",
        options: [
            "C does NOT execute; execution stops at B and the exception propagates to the caller",
            "C still executes automatically before the exception is thrown",
            "The CLR silently ignores B's exception and runs C",
            "A is re-executed to retry"
        ],
        ans: 0,
        exp: "Multicast delegates invoke handlers sequentially in a single call chain; an uncaught exception in one aborts subsequent handlers unless you manually loop over GetInvocationList()."
    },
    {
        id: "d6_em08",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Anonymous Methods & Lambda Expressions",
        difficulty: "Easy",
        q: "Which of the following is valid C# syntax for a statement lambda taking two explicit int parameters and returning their sum?",
        options: [
            "(int a, int b) -> { a + b }",
            "(int a, int b) => { return a + b; }",
            "int a, int b => { return a + b; }",
            "delegate(a, b) => a + b"
        ],
        ans: 1,
        exp: "Explicitly typed lambda parameters must be enclosed in parentheses, followed by '=>', and statement blocks require curly braces and 'return'."
    },
    {
        id: "d6_em09",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Anonymous Methods & Lambda Expressions",
        difficulty: "Easy",
        q: "How does an expression lambda (e.g., x => x * 2) differ from a statement lambda (e.g., x => { return x * 2; })?",
        options: [
            "Expression lambdas cannot take parameters",
            "Statement lambdas cannot return values",
            "An expression lambda has a single expression on the right of '=>' with an implicit return; a statement lambda uses braces { } for one or more statements",
            "Only statement lambdas can be assigned to Func<T, TResult>"
        ],
        ans: 2,
        exp: "Expression lambdas are concise single-expression forms (and can also convert to Expression<T> trees), while statement lambdas allow multi-line blocks."
    },
    {
        id: "d6_em10",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Anonymous Methods & Lambda Expressions",
        difficulty: "Medium",
        q: "What does adding the 'static' modifier to a lambda expression (e.g., static x => x + 1, introduced in C# 9) guarantee?",
        options: [
            "It runs in parallel across all CPU cores",
            "It makes the lambda callable from external assemblies",
            "It caches all return values automatically",
            "It prevents the lambda from capturing local variables or 'this' from the enclosing scope"
        ],
        ans: 3,
        exp: "Static lambdas enforce zero closure capture, protecting hot code paths from unintentional heap allocations."
    },

    // =========================================================================
    // SESSION d7: Exception Handling & Events (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d7_em01",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "try, catch, finally & User-Defined Exceptions",
        difficulty: "Easy",
        q: "Which base class provides common properties like Message, StackTrace, and InnerException for all .NET exceptions?",
        options: [
            "System.Object",
            "System.Exception",
            "System.RuntimeError",
            "System.Error"
        ],
        ans: 1,
        exp: "Every throwable exception in C# derives directly or indirectly from System.Exception."
    },
    {
        id: "d7_em02",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "try, catch, finally & User-Defined Exceptions",
        difficulty: "Easy",
        q: "Which exception is thrown at runtime when you invoke a method or read a property on a reference variable whose value is null?",
        options: [
            "IndexOutOfRangeException",
            "FormatException",
            "NullReferenceException",
            "InvalidCastException"
        ],
        ans: 2,
        exp: "Dereferencing a null reference throws NullReferenceException. Null checks, ?. and NRT compiler warnings help prevent it."
    },
    {
        id: "d7_em03",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "try, catch, finally & User-Defined Exceptions",
        difficulty: "Medium",
        q: "What is the primary purpose of the InnerException property when catching and throwing a new exception?",
        options: [
            "To silence errors so they don't appear in logs",
            "To store the HTTP status code automatically",
            "To replace the finally block",
            "To retain the original root-cause exception inside the newly thrown wrapper exception"
        ],
        ans: 3,
        exp: "Passing the caught exception into 'new CustomException(\"msg\", ex)' preserves diagnostic context in InnerException."
    },
    {
        id: "d7_em04",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "try, catch, finally & User-Defined Exceptions",
        difficulty: "Medium",
        q: "What happens in C# when dividing an 'int' by zero compared to dividing a 'double' by zero?",
        options: [
            "int / 0 throws DivideByZeroException; double / 0.0 evaluates to Infinity (or NaN for 0.0 / 0.0) without throwing",
            "Both always throw DivideByZeroException",
            "Both return 0 silently",
            "double / 0.0 crashes the CLR immediately"
        ],
        ans: 0,
        exp: "Integral (and decimal) division by zero throws DivideByZeroException, while IEEE 754 float/double arithmetic yields ±Infinity or NaN."
    },
    {
        id: "d7_em05",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "checked & unchecked statements",
        difficulty: "Easy",
        q: "What is the default overflow-checking context for runtime integer arithmetic in a standard C# project?",
        options: [
            "checked (throws OverflowException)",
            "unchecked (silently wraps around on overflow)",
            "decimal-only checking",
            "Overflow checking is chosen randomly by the JIT"
        ],
        ans: 1,
        exp: "By default, C# evaluates runtime integer arithmetic in an unchecked context for performance, wrapping around unless checked is specified."
    },
    {
        id: "d7_em06",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "checked & unchecked statements",
        difficulty: "Medium",
        q: "What happens if you write 'int x = int.MaxValue + 1;' directly inside a normal C# method without an 'unchecked' wrapper?",
        options: [
            "x silently becomes int.MinValue at runtime",
            "x becomes 0 at runtime",
            "The C# compiler reports a compile-time constant overflow error",
            "x is automatically promoted to long"
        ],
        ans: 2,
        exp: "Constant expressions that overflow are checked at compile time by default. Wrapping in unchecked(int.MaxValue + 1) allows it to wrap to int.MinValue."
    },
    {
        id: "d7_em07",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "checked & unchecked statements",
        difficulty: "Medium",
        q: "Which MSBuild property in a .csproj file turns on 'checked' integer overflow detection globally for the entire project?",
        options: [
            "<StrictMath>true</StrictMath>",
            "<OverflowMode>Throw</OverflowMode>",
            "<EnableArithmeticGuards>true</EnableArithmeticGuards>",
            "<CheckForOverflowUnderflow>true</CheckForOverflowUnderflow>"
        ],
        ans: 3,
        exp: "Setting <CheckForOverflowUnderflow>true</CheckForOverflowUnderflow> in the .csproj passes the -checked flag to Roslyn."
    },
    {
        id: "d7_em08",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "Declaring, Raising & Handling Events",
        difficulty: "Easy",
        q: "Why do .NET publishers pass 'EventArgs.Empty' when raising an event that carries no payload data?",
        options: [
            "To reuse a single static empty instance and avoid allocating a new EventArgs object on every raise",
            "Because passing null causes a compile-time error even for EventHandler",
            "To automatically unsubscribe all handlers afterward",
            "To trigger garbage collection immediately"
        ],
        ans: 0,
        exp: "EventArgs.Empty is a cached singleton instance representing an event with no extra data, avoiding unnecessary heap allocations."
    },
    {
        id: "d7_em09",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "Declaring, Raising & Handling Events",
        difficulty: "Easy",
        q: "In the .NET event model, what is the class that defines and raises an event called?",
        options: [
            "Subscriber",
            "Publisher",
            "Dispatcher",
            "Observer"
        ],
        ans: 1,
        exp: "The publisher defines the event and raises it when something happens; subscribers register handler methods using '+='."
    },
    {
        id: "d7_em10",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "Declaring, Raising & Handling Events",
        difficulty: "Medium",
        q: "When defining a custom event data class such as 'OrderPlacedEventArgs', which base class does it conventionally inherit from?",
        options: [
            "System.Delegate",
            "System.Exception",
            "System.EventArgs",
            "System.Attribute"
        ],
        ans: 2,
        exp: "Inheriting from System.EventArgs follows the standard .NET event design pattern and ensures compatibility with EventHandler<TEventArgs>."
    },

    // =========================================================================
    // SESSION d8: LINQ (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d8_em01",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Deferred Execution & LINQ Methods",
        difficulty: "Easy",
        q: "Which LINQ method returns true as soon as it finds at least one element matching a predicate (without scanning the entire collection unnecessarily)?",
        options: [
            "Count()",
            "All()",
            "Where()",
            "Any()"
        ],
        ans: 3,
        exp: "Any(predicate) short-circuits on the first matching element, making it faster than Count(predicate) > 0 for existence checks."
    },
    {
        id: "d8_em02",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Deferred Execution & LINQ Methods",
        difficulty: "Easy",
        q: "Which pair of LINQ methods fetches page 3 of a sorted list assuming 10 items per page?",
        options: [
            "Skip(20).Take(10)",
            "Skip(30).Take(10)",
            "Take(20).Skip(10)",
            "Drop(20).Limit(10)"
        ],
        ans: 0,
        exp: "Page 1 skips 0, page 2 skips 10, and page 3 skips (3 - 1) × 10 = 20 items, then Take(10) grabs items 21–30."
    },
    {
        id: "d8_em03",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Deferred Execution & LINQ Methods",
        difficulty: "Medium",
        q: "How do First() and FirstOrDefault() behave when called on an EMPTY sequence?",
        options: [
            "Both return null",
            "First() throws InvalidOperationException; FirstOrDefault() returns default(T)",
            "First() returns default(T); FirstOrDefault() throws an exception",
            "Both return the last element"
        ],
        ans: 1,
        exp: "First() asserts that at least one element exists; FirstOrDefault() safely returns default(T) (null for reference types, 0 for int) if empty."
    },
    {
        id: "d8_em04",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Anonymous Types, Extension Methods, Partial Classes/Methods",
        difficulty: "Easy",
        q: "Which namespace defines standard LINQ extension methods such as Where(), Select(), and OrderBy() for IEnumerable<T>?",
        options: [
            "System.Collections",
            "System.Text",
            "System.Linq",
            "System.Data"
        ],
        ans: 2,
        exp: "System.Linq provides the Enumerable and Queryable static classes containing standard LINQ extension methods."
    },
    {
        id: "d8_em05",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Anonymous Types, Extension Methods, Partial Classes/Methods",
        difficulty: "Medium",
        q: "Can a C# extension method directly read or write 'private' fields of the class it extends?",
        options: [
            "Yes, because it uses the 'this' parameter modifier",
            "Yes, if it is placed inside the same namespace",
            "Yes, but only for value types",
            "No — extension methods are external static methods and can only access accessible public/internal members"
        ],
        ans: 3,
        exp: "Extension methods are syntactic sugar for static helper calls; they respect normal encapsulation and cannot touch private members."
    },
    {
        id: "d8_em06",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Anonymous Types, Extension Methods, Partial Classes/Methods",
        difficulty: "Medium",
        q: "Which rule must be satisfied by two parts of the same 'partial class' split across FileA.cs and FileB.cs?",
        options: [
            "Both declarations must use 'partial' and belong to the same namespace and assembly",
            "One part must be static and the other non-static",
            "Both files must be inside different projects",
            "Only one file is allowed to contain the 'partial' keyword"
        ],
        ans: 0,
        exp: "All partial declarations of a type must reside in the same assembly and namespace and carry the 'partial' keyword."
    },
    {
        id: "d8_em07",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "LINQ to Objects & Query Syntax",
        difficulty: "Easy",
        q: "In LINQ query syntax, which keyword stores the result of a sub-expression into a range variable for reuse in later where/select clauses?",
        options: [
            "var",
            "let",
            "set",
            "with"
        ],
        ans: 1,
        exp: "The 'let' clause introduces a new read-only range variable (e.g., 'let upper = s.ToUpper()') inside a query expression."
    },
    {
        id: "d8_em08",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "LINQ to Objects & Query Syntax",
        difficulty: "Medium",
        q: "What type does employees.GroupBy(e => e.Department) return if Department is a string?",
        options: [
            "Dictionary<string, Employee>",
            "List<List<Employee>>",
            "IEnumerable<IGrouping<string, Employee>>",
            "IEnumerable<Employee>"
        ],
        ans: 2,
        exp: "GroupBy yields IGrouping<TKey, TElement> items, where each group exposes its Key property and is itself enumerable over its matching elements."
    },
    {
        id: "d8_em09",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "PLINQ (Parallel LINQ)",
        difficulty: "Easy",
        q: "Which PLINQ method executes an Action delegate concurrently on worker threads for each element without merging results back to one thread?",
        options: [
            "ToList()",
            "Sequential()",
            "MergeAll()",
            "ForAll()"
        ],
        ans: 3,
        exp: "ParallelQuery<T>.ForAll() processes elements directly on parallel threads, avoiding the overhead of combining results into a single sequence."
    },
    {
        id: "d8_em10",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "PLINQ (Parallel LINQ)",
        difficulty: "Medium",
        q: "How does PLINQ report exceptions thrown by one or more parallel worker threads back to the calling thread?",
        options: [
            "Bundled inside an AggregateException whose InnerExceptions collection holds them",
            "It silently swallows all exceptions",
            "Only the alphabetically first exception is printed to the console",
            "It restarts the entire query sequentially"
        ],
        ans: 0,
        exp: "Because multiple parallel threads can fail simultaneously, PLINQ collects their exceptions into a single System.AggregateException."
    },

    // =========================================================================
    // SESSION d9: Assemblies, Reflection & File I/O (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d9_em01",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Reflection (Exploring & Dynamically Loading Assemblies)",
        difficulty: "Easy",
        q: "Which method on a System.Type object returns metadata (MethodInfo[]) for the public methods defined on that type?",
        options: [
            "GetMethods()",
            "ListFunctions()",
            "FindMembersOnly()",
            "ReadSignatures()"
        ],
        ans: 0,
        exp: "type.GetMethods() returns MethodInfo objects describing public methods (and accepts BindingFlags to include non-public or declared-only members)."
    },
    {
        id: "d9_em02",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Reflection (Exploring & Dynamically Loading Assemblies)",
        difficulty: "Medium",
        q: "What does Assembly.GetExecutingAssembly() return at runtime?",
        options: [
            "The Windows OS kernel binary",
            "The Assembly object representing the assembly containing the code currently being executed",
            "Every NuGet package installed on the machine",
            "A list of all running OS processes"
        ],
        ans: 1,
        exp: "Assembly.GetExecutingAssembly() retrieves metadata for the assembly in which the calling method is compiled."
    },
    {
        id: "d9_em03",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Shared Assemblies & Custom Attributes",
        difficulty: "Easy",
        q: "Which built-in attribute marks a class or method as deprecated so the compiler issues a warning (or error) when used?",
        options: [
            "[Legacy]",
            "[Deprecated]",
            "[Obsolete]",
            "[Ignored]"
        ],
        ans: 2,
        exp: "[Obsolete(\"Use NewMethod instead\")] emits a compiler warning by default, or a compile error when its second boolean argument is true."
    },
    {
        id: "d9_em04",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Shared Assemblies & Custom Attributes",
        difficulty: "Medium",
        q: "How do frameworks like ASP.NET Core inspect custom attributes (such as [HttpGet] or [Required]) applied to controllers and models at runtime?",
        options: [
            "By parsing the raw .cs source code on disk every request",
            "By querying the Windows Registry",
            "By reading comments with Regex",
            "Using Reflection APIs such as GetCustomAttributes() or Attribute.GetCustomAttribute()"
        ],
        ans: 3,
        exp: "Custom attributes are embedded directly into assembly metadata and read at runtime via Reflection."
    },
    {
        id: "d9_em05",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "File I/O, Streams, Directories",
        difficulty: "Easy",
        q: "Which System.IO class provides static helper methods such as Exists(), CreateDirectory(), and GetFiles() for folders?",
        options: [
            "Directory",
            "FolderManager",
            "Path",
            "StreamReader"
        ],
        ans: 0,
        exp: "System.IO.Directory provides static directory operations, while DirectoryInfo exposes instance-based operations."
    },
    {
        id: "d9_em06",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "File I/O, Streams, Directories",
        difficulty: "Easy",
        q: "Which static File method adds text to the end of an existing file (creating it if missing) WITHOUT erasing prior contents?",
        options: [
            "File.WriteAllText()",
            "File.AppendAllText()",
            "File.ReplaceText()",
            "File.ReadAllText()"
        ],
        ans: 1,
        exp: "File.WriteAllText() overwrites the target file, whereas File.AppendAllText() opens for append and preserves existing content."
    },
    {
        id: "d9_em07",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "File I/O, Streams, Directories",
        difficulty: "Medium",
        q: "What is the primary use of MemoryStream in System.IO?",
        options: [
            "Reading directly from a physical SSD sector",
            "Sending UDP packets across a local network",
            "Reading and writing a sequence of bytes backed by RAM instead of a disk file or network socket",
            "Managing database connection pools"
        ],
        ans: 2,
        exp: "MemoryStream treats an in-memory byte array as a Stream, ideal for buffering, serialization, image processing, or unit tests without disk I/O."
    },
    {
        id: "d9_em08",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Serialization/Deserialization & ISerializable",
        difficulty: "Easy",
        q: "In System.Text.Json, which attribute prevents a sensitive property (like PasswordHash) from being serialized or deserialized?",
        options: [
            "[JsonHide]",
            "[NoSerialize]",
            "[SkipProperty]",
            "[JsonIgnore]"
        ],
        ans: 3,
        exp: "[JsonIgnore] tells JsonSerializer to omit the annotated property during JSON serialization and deserialization."
    },
    {
        id: "d9_em09",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Serialization/Deserialization & ISerializable",
        difficulty: "Medium",
        q: "In System.Text.Json, which attribute maps a C# property named 'FirstName' to the JSON key \"first_name\"?",
        options: [
            "[JsonPropertyName(\"first_name\")]",
            "[JsonAlias(\"first_name\")]",
            "[Column(\"first_name\")]",
            "[XmlElement(\"first_name\")]"
        ],
        ans: 0,
        exp: "[JsonPropertyName] overrides the serialized/deserialized property name in System.Text.Json."
    },
    {
        id: "d9_em10",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Serialization/Deserialization & ISerializable",
        difficulty: "Medium",
        q: "What does JsonSerializer.Deserialize<Product>(jsonString) perform in .NET 9?",
        options: [
            "Converts a Product object into a JSON string",
            "Parses a JSON string and constructs a strongly typed Product instance populated from its properties",
            "Saves the Product directly to SQL Server",
            "Validates the JSON schema without creating an object"
        ],
        ans: 1,
        exp: "Deserialize<T> converts JSON text back into a .NET object graph of type T, whereas Serialize<T> performs the reverse."
    },

    // =========================================================================
    // SESSION d10: Multithreading & Tasks (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d10_em01",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Synchronization: lock, Monitor, Interlocked",
        difficulty: "Easy",
        q: "What is the recommended object to pass to a C# 'lock (...)' statement in a class (avoiding 'lock(this)' or string literals)?",
        options: [
            "typeof(MyClass)",
            "Any interned string literal like \"sync\"",
            "A dedicated private readonly object (or System.Threading.Lock in C# 13 / .NET 9)",
            "The public instance property being modified"
        ],
        ans: 2,
        exp: "Locking on 'this', Type objects, or strings risks deadlocks because external code can lock on the exact same reference."
    },
    {
        id: "d10_em02",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Synchronization: lock, Monitor, Interlocked",
        difficulty: "Medium",
        q: "Which lightweight .NET synchronization primitive limits concurrent access to a fixed count (e.g., max 3 concurrent HTTP calls) and supports async awaiting via WaitAsync()?",
        options: [
            "Interlocked",
            "lock",
            "Thread.Join",
            "SemaphoreSlim"
        ],
        ans: 3,
        exp: "Unlike 'lock' (which is synchronous and allows only 1 thread), SemaphoreSlim throttles up to N concurrent callers and provides WaitAsync() for async methods."
    },
    {
        id: "d10_em03",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "async & await, Parallel.For / ForEach / Invoke",
        difficulty: "Easy",
        q: "What return type should a regular 'async' method use when it performs asynchronous work and returns NO value?",
        options: [
            "Task",
            "int",
            "object",
            "Thread"
        ],
        ans: 0,
        exp: "Async methods that produce no value should return Task so callers can await completion and catch exceptions (async void is reserved for event handlers)."
    },
    {
        id: "d10_em04",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "async & await, Parallel.For / ForEach / Invoke",
        difficulty: "Medium",
        q: "How does 'await Task.Delay(1000);' differ from 'Thread.Sleep(1000);'?",
        options: [
            "Task.Delay blocks the OS thread for 1 second; Thread.Sleep is non-blocking",
            "Task.Delay releases the thread asynchronously while waiting; Thread.Sleep blocks the current thread synchronously",
            "Thread.Sleep can only be used inside async methods",
            "There is no difference at runtime"
        ],
        ans: 1,
        exp: "Task.Delay frees the thread pool thread to serve other requests during the timer interval, whereas Thread.Sleep ties up the thread completely."
    },
    {
        id: "d10_em05",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "async & await, Parallel.For / ForEach / Invoke",
        difficulty: "Medium",
        q: "What does Parallel.Invoke(TaskA, TaskB, TaskC) do in the Task Parallel Library?",
        options: [
            "Runs TaskA, TaskB, and TaskC strictly one after another on a single thread",
            "Cancels TaskB and TaskC as soon as TaskA starts",
            "Executes the provided Action delegates possibly in parallel and returns only after all of them complete",
            "Schedules the actions as HTTP endpoints"
        ],
        ans: 2,
        exp: "Parallel.Invoke is a convenient way to launch a fixed set of independent CPU-bound actions concurrently and wait for all to finish."
    },
    {
        id: "d10_em06",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "ThreadStart, ParameterizedThreadStart & ThreadPool",
        difficulty: "Easy",
        q: "Which method on a System.Threading.Thread instance blocks the calling thread until that target thread completes execution?",
        options: [
            "thread.Abort()",
            "thread.Sleep()",
            "thread.Start()",
            "thread.Join()"
        ],
        ans: 3,
        exp: "Calling worker.Join() makes the current thread wait until 'worker' finishes running."
    },
    {
        id: "d10_em07",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "ThreadStart, ParameterizedThreadStart & ThreadPool",
        difficulty: "Easy",
        q: "Which static method schedules a callback delegate directly onto the .NET ThreadPool?",
        options: [
            "ThreadPool.QueueUserWorkItem(...)",
            "ThreadPool.SpawnThread(...)",
            "Thread.CreatePooled(...)",
            "Task.EnqueueThread(...)"
        ],
        ans: 0,
        exp: "ThreadPool.QueueUserWorkItem queues work on pooled background threads, though modern code usually favors the higher-level Task.Run API."
    },
    {
        id: "d10_em08",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Task Parallel Library (TPL): Task.Run, Cancellation, Continuations",
        difficulty: "Easy",
        q: "Which TPL method queues CPU-bound work on the ThreadPool and returns a Task (or Task<T>) representing its completion?",
        options: [
            "Task.Sleep()",
            "Task.Run()",
            "Task.NewThread()",
            "Task.Lock()"
        ],
        ans: 1,
        exp: "Task.Run(() => Compute()) offloads CPU work to a ThreadPool thread and returns an awaitable Task."
    },
    {
        id: "d10_em09",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Task Parallel Library (TPL): Task.Run, Cancellation, Continuations",
        difficulty: "Medium",
        q: "What does 'await Task.WhenAny(t1, t2)' return when racing two async tasks?",
        options: [
            "An array of all task results after both finish",
            "A boolean indicating if both succeeded",
            "The Task instance that completed first (allowing you to await it or inspect its result/status)",
            "null if either task fails"
        ],
        ans: 2,
        exp: "Task.WhenAny completes as soon as ANY supplied task finishes, which is useful for timeouts, redundant requests, or processing results as they arrive."
    },
    {
        id: "d10_em10",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Task Parallel Library (TPL): Task.Run, Cancellation, Continuations",
        difficulty: "Medium",
        q: "Which exception is thrown by cancellationToken.ThrowIfCancellationRequested() once cancellation has been signaled?",
        options: [
            "ThreadInterruptedException",
            "TimeoutException",
            "InvalidOperationException",
            "OperationCanceledException"
        ],
        ans: 3,
        exp: "Throwing OperationCanceledException cleanly transitions a Task to the Canceled state rather than Faulted."
    },

    // =========================================================================
    // SESSION d11: ASP.NET Core MVC & EF Core (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d11_em01",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "State Mgmt: ViewBag, TempData, Session, Cookies, QueryString",
        difficulty: "Easy",
        q: "How does ViewBag relate to ViewData in ASP.NET Core MVC?",
        options: [
            "ViewBag persists across multiple HTTP sessions; ViewData lasts one request",
            "ViewBag is a dynamic wrapper over the ViewData dictionary, sharing the exact same data for the current request",
            "ViewData can only store integers",
            "ViewBag stores data in browser localStorage"
        ],
        ans: 1,
        exp: "Setting ViewBag.Title = \"Home\" writes the exact same entry as ViewData[\"Title\"] = \"Home\" — both live only for the single request."
    },
    {
        id: "d11_em02",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "MVC Security: [Authorize], AntiForgeryToken, XSS prevention",
        difficulty: "Easy",
        q: "How do Razor Views protect against Cross-Site Scripting (XSS) by default when outputting '@Model.Comment'?",
        options: [
            "By stripping all vowels from the comment",
            "By executing JavaScript in a sandboxed iframe",
            "By automatically HTML-encoding the output string before sending it to the browser",
            "By encrypting the HTML response body with RSA"
        ],
        ans: 2,
        exp: "Razor HTML-encodes '@expression' values automatically (turning <script> into &lt;script&gt;). Avoid Html.Raw() on untrusted user input."
    },
    {
        id: "d11_em03",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "ADO.NET: SqlClient, DataReader, DataAdapter, DataSet, DataTable",
        difficulty: "Medium",
        q: "In ADO.NET, which SqlCommand method executes INSERT, UPDATE, or DELETE SQL statements and returns the number of rows affected?",
        options: [
            "ExecuteReader()",
            "ExecuteScalar()",
            "Fill()",
            "ExecuteNonQuery()"
        ],
        ans: 3,
        exp: "ExecuteNonQuery() returns the affected row count for DML commands; ExecuteScalar() returns a single value; ExecuteReader() streams result rows."
    },
    {
        id: "d11_em04",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Entity Framework Core (Code First, Fluent API, Migrations, CRUD)",
        difficulty: "Easy",
        q: "In Entity Framework Core, which DbContext method persists all tracked Add, Update, and Remove changes to the database?",
        options: [
            "SaveChanges() (or SaveChangesAsync())",
            "CommitAll()",
            "FlushDatabase()",
            "SyncEntities()"
        ],
        ans: 0,
        exp: "Changes made to DbSet<T> remain in memory inside the change tracker until SaveChanges() or SaveChangesAsync() generates and runs the SQL transaction."
    },
    {
        id: "d11_em05",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Entity Framework Core (Code First, Fluent API, Migrations, CRUD)",
        difficulty: "Medium",
        q: "What is the benefit of chaining .AsNoTracking() on a read-only EF Core LINQ query?",
        options: [
            "It skips the SQL WHERE clause",
            "It avoids registering returned entities in the DbContext change tracker, reducing memory usage and speeding up read-only queries",
            "It automatically deletes the rows after reading them",
            "It disables database indexes"
        ],
        ans: 1,
        exp: "When you only need to display data without modifying and saving it back, AsNoTracking() cuts tracking overhead."
    },
    {
        id: "d11_em06",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "ASP.NET Core MVC Architecture, Controllers & Actions",
        difficulty: "Easy",
        q: "In ASP.NET Core MVC's default conventional route, which pattern maps a URL like '/Products/Details/5' to ProductsController.Details(5)?",
        options: [
            "{module}/{page}/{key}",
            "{class}/{method}/{param}",
            "{controller=Home}/{action=Index}/{id?}",
            "{area}/{view}/{slug}"
        ],
        ans: 2,
        exp: "The default route template defaults controller to Home, action to Index, and treats id as an optional segment."
    },
    {
        id: "d11_em07",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Models, ViewModels, Razor Views & HTML Helpers",
        difficulty: "Easy",
        q: "What is the purpose of '@RenderBody()' inside an ASP.NET Core MVC _Layout.cshtml file?",
        options: [
            "It compiles C# controllers into DLLs",
            "It sends an AJAX GET request to fetch the footer",
            "It validates Data Annotations on forms",
            "It marks the exact placeholder where each individual child view's HTML content is injected"
        ],
        ans: 3,
        exp: "_Layout.cshtml provides shared chrome (header, nav, footer), and @RenderBody() inserts the specific view being rendered."
    },
    {
        id: "d11_em08",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Data Annotations & Model Validation",
        difficulty: "Medium",
        q: "Which Data Annotation attribute validates that an integer property (such as Age or Rating) falls between 1 and 100 inclusive?",
        options: [
            "[Range(1, 100)]",
            "[Between(1, 100)]",
            "[MinMax(1, 100)]",
            "[Length(1, 100)]"
        ],
        ans: 0,
        exp: "[Range(min, max)] validates numeric and comparable values on both client-side jQuery validation and server-side ModelState.IsValid."
    },
    {
        id: "d11_em09",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Routing, Request Life Cycle, Layouts, Bundling & Filters",
        difficulty: "Medium",
        q: "In the ASP.NET Core middleware pipeline, what happens when a middleware writes a response and does NOT call 'await next(context)'?",
        options: [
            "ASP.NET Core automatically skips to the last controller anyway",
            "It short-circuits the pipeline, preventing downstream middleware/endpoints from running",
            "It causes a compile-time error in Program.cs",
            "It retries the HTTP request three times"
        ],
        ans: 1,
        exp: "Short-circuiting is used intentionally by middleware like Static Files, Authentication failures, or Exception Handlers to respond immediately."
    },
    {
        id: "d11_em10",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Introduction to Razor Pages",
        difficulty: "Medium",
        q: "Which attribute on a Razor Page's PageModel property enables automatic model binding from incoming HTTP POST form submissions?",
        options: [
            "[FromCookie]",
            "[ModelOnly]",
            "[BindProperty]",
            "[HttpPost]"
        ],
        ans: 2,
        exp: "[BindProperty] opts a PageModel property into model binding on POST requests (and optionally on GET when SupportsGet = true)."
    },

    // =========================================================================
    // SESSION d12: Web APIs, CORS & React (10 MCQs: 5 Easy, 5 Medium)
    // =========================================================================
    {
        id: "d12_em01",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "CORS Configuration & Newtonsoft.Json",
        difficulty: "Easy",
        q: "Which HTTP verb do browsers automatically send as a CORS 'preflight' check before certain cross-origin requests (such as PUT/DELETE or custom headers)?",
        options: [
            "HEAD",
            "TRACE",
            "PATCH",
            "OPTIONS"
        ],
        ans: 3,
        exp: "Browsers send an OPTIONS preflight request with Origin and requested headers/method to verify the server permits the actual cross-origin call."
    },
    {
        id: "d12_em02",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "CORS Configuration & Newtonsoft.Json",
        difficulty: "Medium",
        q: "When using Newtonsoft.Json in ASP.NET Core Web API, which setting prevents self-referencing loop exceptions on bidirectional EF Core navigation properties?",
        options: [
            "ReferenceLoopHandling = ReferenceLoopHandling.Ignore",
            "NullValueHandling = NullValueHandling.Include",
            "DateFormatHandling = DateFormatHandling.IsoDateFormat",
            "Formatting = Formatting.Indented"
        ],
        ans: 0,
        exp: "Setting options.SerializerSettings.ReferenceLoopHandling = ReferenceLoopHandling.Ignore breaks circular object references during serialization (though returning DTOs is best practice)."
    },
    {
        id: "d12_em03",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "Creating ASP.NET Web APIs & HTTP Verbs",
        difficulty: "Easy",
        q: "Which HTTP status code and ControllerBase helper method should a GET endpoint return when the requested resource ID does not exist?",
        options: [
            "200 OK — Ok()",
            "404 Not Found — NotFound()",
            "201 Created — Created()",
            "409 Conflict — Conflict()"
        ],
        ans: 1,
        exp: "Returning NotFound() produces HTTP 404, clearly signaling to the client that no matching resource was found."
    },
    {
        id: "d12_em04",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "Creating ASP.NET Web APIs & HTTP Verbs",
        difficulty: "Easy",
        q: "Which HTTP verb removes a resource in a RESTful ASP.NET Core Web API, commonly returning 204 No Content (NoContent()) on success?",
        options: [
            "GET",
            "POST",
            "DELETE",
            "OPTIONS"
        ],
        ans: 2,
        exp: "HTTP DELETE removes the targeted resource and is idempotent; APIs typically respond with 204 No Content or 200 OK."
    },
    {
        id: "d12_em05",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "Creating ASP.NET Web APIs & HTTP Verbs",
        difficulty: "Medium",
        q: "In ASP.NET Core Minimal APIs (.NET 9), how do you map a simple HTTP GET endpoint directly inside Program.cs without a controller class?",
        options: [
            "builder.AddGet(\"/api/items\", () => ...);",
            "app.RegisterHttp(\"/api/items\", () => ...);",
            "app.RouteController(\"/api/items\", () => ...);",
            "app.MapGet(\"/api/items\", () => ...);"
        ],
        ans: 3,
        exp: "Minimal APIs use MapGet, MapPost, MapPut, MapDelete, and MapPatch directly on the WebApplication instance with built-in DI parameter binding."
    },
    {
        id: "d12_em06",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "RESTful Service Integration with React Frontend",
        difficulty: "Easy",
        q: "Which React hook stores data returned from an ASP.NET Core Web API so that updating it triggers a component re-render?",
        options: [
            "useState",
            "useRef",
            "useId",
            "useLayout"
        ],
        ans: 0,
        exp: "Calling the setter returned by useState stores the fetched API data and schedules a re-render to display it in JSX."
    },
    {
        id: "d12_em07",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "RESTful Service Integration with React Frontend",
        difficulty: "Medium",
        q: "When consuming an ASP.NET Core Web API with JavaScript's fetch(), why should you explicitly check 'if (!response.ok)'?",
        options: [
            "Because fetch() automatically converts 404 responses into 200 OK",
            "Because fetch() only rejects on network failures — HTTP 4xx/5xx error statuses still resolve the promise with response.ok === false",
            "Because ASP.NET Core cannot return JSON on HTTP 200",
            "Because response.ok parses the JSON body automatically"
        ],
        ans: 1,
        exp: "Checking response.ok (true for status 200–299) ensures API validation (400), auth (401/403), or server (500) errors are properly handled."
    },
    {
        id: "d12_em08",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "RESTful Service Integration with React Frontend",
        difficulty: "Medium",
        q: "When sending a POST request from React using fetch(), what is the role of JSON.stringify(formData) in the request 'body' option?",
        options: [
            "It encrypts the payload with HTTPS certificates",
            "It strips whitespace from HTML tags",
            "It serializes the JavaScript object into a JSON-formatted string for HTTP transmission",
            "It automatically adds the Authorization header"
        ],
        ans: 2,
        exp: "HTTP bodies transmit text or bytes, so JS objects must be serialized to JSON strings with JSON.stringify() alongside 'Content-Type: application/json'."
    },
    {
        id: "d12_em09",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "State Handling, Auth & Routing with React + Web API",
        difficulty: "Easy",
        q: "Which HTTP status code does an ASP.NET Core [Authorize] API endpoint return when a React client sends no authentication token or an expired/invalid JWT?",
        options: [
            "204 No Content",
            "404 Not Found",
            "500 Internal Server Error",
            "401 Unauthorized"
        ],
        ans: 3,
        exp: "401 Unauthorized indicates missing or invalid authentication credentials, prompting the React client to redirect to login or refresh the token."
    },
    {
        id: "d12_em10",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "State Handling, Auth & Routing with React + Web API",
        difficulty: "Medium",
        q: "What is the semantic difference between HTTP 401 Unauthorized and HTTP 403 Forbidden in an ASP.NET Core Web API?",
        options: [
            "401 means the caller is NOT authenticated; 403 means the caller IS authenticated but lacks the required role or policy permission",
            "401 is for POST requests and 403 is only for GET requests",
            "403 means the server crashed during JSON parsing",
            "There is no difference; both mean invalid password"
        ],
        ans: 0,
        exp: "401 represents an authentication failure (who are you?), while 403 represents an authorization failure (you are signed in, but not allowed to do this)."
    }
]);
