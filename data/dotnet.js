// C-DAC PGCP-AC (Aug 2026) — AC07: Microsoft .NET Technologies (C# 13 & .NET 9)
// Modular Question Bank: 141 MCQs across sessions d1–d12
// Existing IDs d1–d32 preserved (with original options/ans indices intact) for progress compatibility.

window.CCEE_QUESTIONS = (window.CCEE_QUESTIONS || []).concat([
    // =========================================================================
    // SESSION d1: .NET Framework & CLR (12 MCQs)
    // =========================================================================
    {
        id: "d1",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "Intermediate Language (IL) & Assemblies (EXEs/DLLs)",
        difficulty: "Easy",
        q: "When C# code is compiled by the Roslyn compiler, what intermediate format is generated inside the .dll or .exe?",
        options: [
            "Native x64 Machine Code",
            "Bytecode for JVM",
            "MSIL / CIL (Common Intermediate Language)",
            "Assembly .asm text"
        ],
        ans: 2,
        exp: "C# compiles to CIL/IL (Intermediate Language) along with metadata. The CLR's JIT compiler converts IL to native machine code at runtime."
    },
    {
        id: "d2",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "CLR: JIT Compilation, Memory Mgmt & GC, AppDomain, CLS, CTS, Security",
        difficulty: "Easy",
        q: "Which component of the CLR defines the common data types shared across all .NET languages (C#, F#, VB.NET)?",
        options: [
            "JIT",
            "CTS (Common Type System)",
            "ILDASM",
            "NuGet"
        ],
        ans: 1,
        exp: "CTS ensures type interoperability across .NET languages (e.g., C# int maps to System.Int32)."
    },
    {
        id: "d3",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "CLR: JIT Compilation, Memory Mgmt & GC, AppDomain, CLS, CTS, Security",
        difficulty: "Medium",
        q: "In .NET Garbage Collection, which generation holds short-lived objects (like local variables) and is collected most frequently?",
        options: [
            "Generation 0",
            "Generation 1",
            "Generation 2",
            "Large Object Heap (LOH)"
        ],
        ans: 0,
        exp: "Gen 0 holds newly allocated short-lived objects and is collected fastest and most often by the CLR GC."
    },
    {
        id: "d1_01",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "Intermediate Language (IL) & Assemblies (EXEs/DLLs)",
        difficulty: "Easy",
        q: "Which section inside a .NET assembly stores its name, version, culture, public key token, and referenced assembly dependencies?",
        options: [
            "Thread Local Storage",
            "Native Resource Table",
            "Virtual Method Table",
            "Assembly Manifest"
        ],
        ans: 3,
        exp: "The Assembly Manifest contains assembly identity metadata (name, version, culture, strong name) and references to dependent assemblies."
    },
    {
        id: "d1_02",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "Intermediate Language (IL) & Assemblies (EXEs/DLLs)",
        difficulty: "Medium",
        q: "In modern .NET (such as .NET 9), how is a console application typically executed when built as a framework-dependent deployment?",
        options: [
            "It compiles directly into a standalone kernel driver (.sys)",
            "The app logic lives in a .dll loaded by an optional native apphost .exe (or via 'dotnet app.dll')",
            "It requires registering the .exe in the Windows Registry before running",
            "It executes directly in a browser WebAssembly sandbox by default"
        ],
        ans: 1,
        exp: "Modern .NET compiles application IL into a .dll and generates a small platform-specific apphost executable to launch it via the installed .NET runtime."
    },
    {
        id: "d1_03",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "CLR: JIT Compilation, Memory Mgmt & GC, AppDomain, CLS, CTS, Security",
        difficulty: "Medium",
        q: "What is the purpose of CLS (Common Language Specification) in .NET?",
        options: [
            "To replace Garbage Collection with reference counting",
            "To define a subset of CTS rules ensuring public APIs are interoperable across all .NET languages",
            "To compile C# directly to Java bytecode",
            "To encrypt configuration files in ASP.NET Core"
        ],
        ans: 1,
        exp: "CLS is a subset of CTS rules that guarantees libraries exposing CLS-compliant public members can be consumed by any CLS-compliant .NET language (for example, avoiding unsigned-only public overloads)."
    },
    {
        id: "d1_04",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "CLR: JIT Compilation, Memory Mgmt & GC, AppDomain, CLS, CTS, Security",
        difficulty: "Hard",
        q: "What is the status of AppDomains in modern .NET (.NET Core / .NET 9) compared to the legacy .NET Framework?",
        options: [
            "Multiple AppDomains are still created for every Razor View",
            "AppDomains are mandatory for calling async methods",
            "AppDomains replaced OS processes for container isolation",
            "Creating multiple AppDomains is not supported; use AssemblyLoadContext or separate OS processes for isolation"
        ],
        ans: 3,
        exp: "Modern .NET supports only a single default AppDomain. Assembly unloading uses AssemblyLoadContext, and security/fault isolation relies on separate OS processes."
    },
    {
        id: "d1_05",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: ".NET Framework vs .NET Core vs Mono vs Xamarin",
        difficulty: "Easy",
        q: "Which of the following platforms was created primarily for building Windows-only desktop and web applications (versions up to 4.8.1)?",
        options: [
            ".NET Framework",
            ".NET 9",
            "Mono",
            ".NET MAUI"
        ],
        ans: 0,
        exp: ".NET Framework (up to 4.8.1) is Windows-only and legacy maintenance; modern .NET 5–9 unifies cross-platform development."
    },
    {
        id: "d1_06",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: ".NET Framework vs .NET Core vs Mono vs Xamarin",
        difficulty: "Medium",
        q: "What is Mono in the .NET ecosystem?",
        options: [
            "A single-threaded garbage collector for SQL Server",
            "A package manager that replaces NuGet",
            "An open-source, cross-platform implementation of the ECMA-standardized .NET runtime and C# compiler",
            "A Windows Forms designer plugin for Visual Studio"
        ],
        ans: 2,
        exp: "Mono brought .NET to Linux, macOS, and mobile/game platforms (such as Unity and legacy Xamarin) by implementing the CLR and base class libraries cross-platform."
    },
    {
        id: "d1_07",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: ".NET Framework vs .NET Core vs Mono vs Xamarin",
        difficulty: "Medium",
        q: "How does Xamarin relate to modern .NET (including .NET 9)?",
        options: [
            "Xamarin is a SQL ORM replacing Entity Framework Core",
            "Xamarin runs only inside legacy Internet Explorer",
            "Xamarin is a unit-testing framework for C# console apps",
            "Xamarin evolved into .NET MAUI, which integrates cross-platform mobile and desktop UI directly into .NET"
        ],
        ans: 3,
        exp: "Xamarin pioneered cross-platform C# mobile apps on Android/iOS and evolved into .NET MAUI (Multi-platform App UI) in modern .NET."
    },
    {
        id: "d1_08",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "Managed vs Unmanaged Code & ILDASM",
        difficulty: "Hard",
        q: "Which statement accurately differentiates managed code from unmanaged code in .NET?",
        options: [
            "Managed code executes under the CLR with automatic memory management and type verification; unmanaged code runs directly on the OS without CLR services",
            "Managed code cannot call any C/C++ native libraries",
            "Unmanaged code is automatically garbage-collected by the CLR Gen 2 collector",
            "Managed code always requires disabling antivirus scanning"
        ],
        ans: 0,
        exp: "Managed code is governed by the CLR (JIT, GC, bounds/type checks). Unmanaged code (e.g., native C/C++ DLLs called via P/Invoke) manages its own memory directly."
    },
    {
        id: "d1_09",
        module: "dotnet",
        sessionId: "d1",
        topic: ".NET Framework & CLR",
        subtopic: "Managed vs Unmanaged Code & ILDASM",
        difficulty: "Hard",
        q: "What is the primary use of the ILDASM (IL Disassembler) tool?",
        options: [
            "To minify JavaScript files in ASP.NET Core",
            "To bundle NuGet packages into a Docker image",
            "To inspect an assembly's manifest, metadata, and readable Common Intermediate Language (CIL) instructions",
            "To convert SQL Server tables into EF Core entities"
        ],
        ans: 2,
        exp: "ILDASM parses a .NET .dll/.exe PE file and displays its manifest, type metadata, and IL instructions in human-readable form."
    },

    // =========================================================================
    // SESSION d2: C# Basics, Methods & Properties (12 MCQs)
    // =========================================================================
    {
        id: "d4",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Method Overloading, Optional, Named & params Parameters",
        difficulty: "Easy",
        q: "Which C# keyword allows passing a variable number of arguments as an array to a method?",
        options: [
            "varargs",
            "params",
            "spread",
            "ref"
        ],
        ans: 1,
        exp: "The 'params' keyword lets a method accept zero or more comma-separated arguments packed into a parameter array."
    },
    {
        id: "d2_01",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "C# Data Types & CTS Equivalents",
        difficulty: "Easy",
        q: "Which CTS (Common Type System) struct corresponds to the C# 'decimal' keyword used for high-precision financial calculations?",
        options: [
            "System.Double",
            "System.Single",
            "System.BigInteger",
            "System.Decimal"
        ],
        ans: 3,
        exp: "C# 'decimal' maps to System.Decimal (128-bit base-10 floating point with 28–29 significant digits), avoiding binary rounding errors common in double/float."
    },
    {
        id: "d2_02",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "C# Data Types & CTS Equivalents",
        difficulty: "Easy",
        q: "What is the exact bit size and signedness of the C# 'long' type (System.Int64)?",
        options: [
            "32-bit signed integer",
            "64-bit signed integer",
            "64-bit unsigned integer",
            "128-bit signed integer"
        ],
        ans: 1,
        exp: "C# 'long' is an alias for System.Int64 (64-bit signed integer). The unsigned counterpart is 'ulong' (System.UInt64)."
    },
    {
        id: "d2_03",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Method Overloading, Optional, Named & params Parameters",
        difficulty: "Medium",
        q: "Which of the following is NOT sufficient by itself to overload two methods in the same C# class?",
        options: [
            "Different number of parameters",
            "Different return type only",
            "Different parameter types",
            "Different parameter order for distinct types"
        ],
        ans: 1,
        exp: "Method overloading in C# depends solely on method signature (name, arity, parameter types/modifiers). Return type alone cannot distinguish overloads."
    },
    {
        id: "d2_04",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Method Overloading, Optional, Named & params Parameters",
        difficulty: "Hard",
        q: "Which new capability did C# 13 (.NET 9) introduce for 'params' parameters?",
        options: [
            "Allowing multiple 'params' parameters in the same method",
            "Making 'params' usable only with object[] arrays",
            "Removing the restriction on optional parameter placement",
            "Allowing 'params' with any supported collection type such as ReadOnlySpan<T>, Span<T>, List<T>, or IEnumerable<T>"
        ],
        ans: 3,
        exp: "C# 13 expanded 'params' beyond arrays to support recognized collection types including Span<T>, ReadOnlySpan<T>, and IEnumerable<T>, reducing heap allocations."
    },
    {
        id: "d2_05",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Local Functions",
        difficulty: "Easy",
        q: "Where can a C# local function be declared and called?",
        options: [
            "At namespace level outside any class",
            "Inside another method (or constructor/property accessor), visible only within that containing member",
            "Only inside interfaces as public static methods",
            "Inside a .csproj XML file"
        ],
        ans: 1,
        exp: "Local functions are helper methods nested inside a member (method, constructor, accessor, etc.) and scoped exclusively to that member."
    },
    {
        id: "d2_06",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Local Functions",
        difficulty: "Medium",
        q: "Which advantage do local functions have over lambda expressions assigned to delegates in C#?",
        options: [
            "Local functions can be declared in separate assemblies",
            "Local functions can be serialized directly to JSON",
            "Local functions support recursion directly, ref/out/in parameters, generics, and avoid delegate allocation when not converted",
            "Local functions execute automatically on a background thread"
        ],
        ans: 2,
        exp: "Unlike lambdas, local functions don't require allocating a delegate object for direct calls, and they natively support generics, iterators (yield), and recursive calls without pre-declaration."
    },
    {
        id: "d2_07",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Properties (get/set, readonly)",
        difficulty: "Medium",
        q: "What does the 'init' accessor allow on a C# property (e.g., public string Name { get; init; })?",
        options: [
            "Modifying the property from anywhere at any time",
            "Setting the property only during construction or object initialization, making it read-only afterward",
            "Declaring the property without any getter",
            "Automatically persisting the property to a database"
        ],
        ans: 1,
        exp: "An 'init'-only setter allows assignment in constructors, object initializers, and 'with' expressions, then prevents mutation afterward."
    },
    {
        id: "d2_08",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Properties (get/set, readonly)",
        difficulty: "Medium",
        q: "What is the key difference between a 'const' field and a 'readonly' field in C#?",
        options: [
            "'const' is initialized at runtime in constructors; 'readonly' is compile-time only",
            "'readonly' can only hold string values",
            "'const' can be applied to reference-type class instances created with new",
            "'const' is a compile-time constant embedded into callers; 'readonly' can be initialized at declaration or in a constructor at runtime"
        ],
        ans: 3,
        exp: "const values are implicitly static and resolved at compile time (copied into call sites). readonly fields are evaluated at runtime inside constructors (instance or static)."
    },
    {
        id: "d2_09",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Properties (get/set, readonly)",
        difficulty: "Hard",
        q: "In C# 13 (.NET 9), how does the implicit index access operator '^' work inside an object initializer?",
        options: [
            "It allows indexing from the end of a collection/array property (e.g., Buffer = { [^1] = 0 }) directly in the initializer",
            "It performs bitwise XOR on all numeric properties",
            "It declares a pointer field inside a managed class",
            "It converts a readonly property into a writable field"
        ],
        ans: 0,
        exp: "C# 13 added support for the 'from the end' index operator (^) in object initializers, enabling statements like timer.Buffer = { [^1] = 0 }."
    },
    {
        id: "d2_10",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Constructors, Object Initializers & Destructors",
        difficulty: "Medium",
        q: "Which statement about a C# static constructor is TRUE?",
        options: [
            "It can accept optional parameters",
            "It must be marked public to be invoked by callers",
            "It is parameterless, cannot have an access modifier, and runs automatically once per type before first use",
            "It executes every time 'new' creates a new instance"
        ],
        ans: 2,
        exp: "A static constructor takes no parameters, allows no access modifier, and is guaranteed by the CLR to execute at most once before any static member is accessed or instance created."
    },
    {
        id: "d2_11",
        module: "dotnet",
        sessionId: "d2",
        topic: "C# Basics, Methods & Properties",
        subtopic: "Constructors, Object Initializers & Destructors",
        difficulty: "Hard",
        q: "How does the CLR execute a C# destructor/finalizer (e.g., ~MyClass())?",
        options: [
            "Synchronously the exact moment the variable goes out of scope",
            "Automatically inside a 'using' block without implementing IDisposable",
            "Only when the developer explicitly calls obj.~MyClass()",
            "Non-deterministically on the GC finalizer thread after the object becomes unreachable"
        ],
        ans: 3,
        exp: "C# finalizers compile to an override of Object.Finalize() and run non-deterministically on the GC finalizer thread; deterministic cleanup uses IDisposable."
    },

    // =========================================================================
    // SESSION d3: Inheritance, Interfaces & Static (12 MCQs)
    // =========================================================================
    {
        id: "d6",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Method Hiding (new) vs override, Sealed Methods/Classes",
        difficulty: "Medium",
        q: "In C#, what happens when a derived class declares a method with the same signature as a base class method using the 'new' keyword?",
        options: [
            "Runtime polymorphism (overriding)",
            "Method hiding (resolved by reference type at compile time)",
            "Compilation error",
            "Abstract implementation"
        ],
        ans: 1,
        exp: "'new' hides the base member rather than overriding it; the method called depends on the declared reference type, not the runtime object type."
    },
    {
        id: "d7",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Method Hiding (new) vs override, Sealed Methods/Classes",
        difficulty: "Medium",
        q: "Which C# keyword prevents a class from being inherited by any other class?",
        options: [
            "final",
            "static",
            "sealed",
            "const"
        ],
        ans: 2,
        exp: "The 'sealed' modifier prevents derivation from a class or further overriding of an inherited virtual method."
    },
    {
        id: "d8",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Explicit Interface Implementation & Default Interface Methods",
        difficulty: "Hard",
        q: "When a class implements an interface explicitly (e.g., void IFoo.Bar()), how can Bar() be invoked?",
        options: [
            "Directly on the class instance",
            "Only through a reference of type IFoo",
            "Using the static class name",
            "Only via Reflection"
        ],
        ans: 1,
        exp: "Explicit interface members are not public on the class surface; they can only be accessed when cast to the interface type."
    },
    {
        id: "d3_01",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Access Specifiers, Constructors in Hierarchy",
        difficulty: "Easy",
        q: "Which C# access modifier allows access from within the same assembly OR from derived classes in another assembly?",
        options: [
            "private protected",
            "protected internal",
            "internal",
            "private"
        ],
        ans: 1,
        exp: "'protected internal' means protected OR internal (same assembly or any derived class). By contrast, 'private protected' means protected AND internal."
    },
    {
        id: "d3_02",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Access Specifiers, Constructors in Hierarchy",
        difficulty: "Medium",
        q: "When instantiating a derived class 'Child' that inherits from 'Parent', in what order do their instance constructors execute?",
        options: [
            "Child constructor body first, then Parent constructor body",
            "Only the Child constructor runs unless Parent is abstract",
            "Parent constructor runs first (via implicit or explicit : base(...)), then Child constructor body",
            "Execution order is randomized by the CLR"
        ],
        ans: 2,
        exp: "Base class constructors always execute before derived class constructor bodies, ensuring inherited state is initialized first."
    },
    {
        id: "d3_03",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Abstract Classes & Methods",
        difficulty: "Easy",
        q: "Which statement about abstract classes in C# is CORRECT?",
        options: [
            "An abstract class can be instantiated directly using 'new'",
            "An abstract class can contain only abstract methods and no fields",
            "An abstract class must always be marked sealed",
            "An abstract class cannot be instantiated directly and may contain both abstract and concrete members plus constructors"
        ],
        ans: 3,
        exp: "Abstract classes serve as base templates; they cannot be instantiated directly, can define fields/constructors/concrete methods, and require derived concrete classes to implement abstract members."
    },
    {
        id: "d3_04",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Abstract Classes & Methods",
        difficulty: "Easy",
        q: "What keyword must a non-abstract derived class use to implement an inherited abstract method?",
        options: [
            "override",
            "new",
            "virtual",
            "implements"
        ],
        ans: 0,
        exp: "Abstract methods are implicitly virtual and must be implemented in concrete derived classes using the 'override' keyword."
    },
    {
        id: "d3_05",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Static Members, Static Classes & Static Local Functions",
        difficulty: "Medium",
        q: "What does adding the 'static' modifier to a local function in C# enforce?",
        options: [
            "The local function becomes publicly callable outside the class",
            "The local function cannot be recursive",
            "The local function cannot capture local variables or 'this' from the enclosing method, avoiding closure allocations",
            "The local function runs synchronously on a dedicated thread"
        ],
        ans: 2,
        exp: "A static local function forbids capturing instance state or enclosing local variables, preventing accidental closure heap allocations."
    },
    {
        id: "d3_06",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Static Members, Static Classes & Static Local Functions",
        difficulty: "Easy",
        q: "Which restriction applies to a C# 'static class'?",
        options: [
            "It cannot contain extension methods",
            "It cannot contain const fields",
            "It cannot belong to a namespace",
            "It is implicitly sealed and abstract, cannot be instantiated or inherited, and can contain only static members"
        ],
        ans: 3,
        exp: "Static classes cannot be instantiated with 'new' or subclassed, and all their members must be static (const fields are implicitly static)."
    },
    {
        id: "d3_07",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Explicit Interface Implementation & Default Interface Methods",
        difficulty: "Hard",
        q: "If an interface defines a Default Interface Method (introduced in C# 8) and a class implements the interface WITHOUT overriding it, how can that default method be invoked?",
        options: [
            "Through a variable typed as the interface (e.g., ILogger logger = new ConsoleLogger(); logger.LogInfo();)",
            "Directly on the class instance variable without casting",
            "Only by marking the implementing class abstract",
            "Default interface methods cannot be called at runtime"
        ],
        ans: 0,
        exp: "Implementing classes do not inherit default interface implementations onto their class surface; callers invoke them via an interface-typed reference."
    },
    {
        id: "d3_08",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Operator Overloading, IDisposable, IComparable",
        difficulty: "Medium",
        q: "Which rule MUST be followed when overloading a binary operator like '+' in C#?",
        options: [
            "The operator method must be an instance virtual method",
            "The operator method must be private inside a nested class",
            "The operator method must be declared 'public static' and at least one parameter must be of the containing type",
            "Overloading '+' automatically overloads '==' and '!=' as well"
        ],
        ans: 2,
        exp: "User-defined operators in C# must be 'public static operator ...' with at least one parameter of the enclosing type. Comparison pairs like == and != must be overloaded together."
    },
    {
        id: "d3_09",
        module: "dotnet",
        sessionId: "d3",
        topic: "Inheritance, Interfaces & Static",
        subtopic: "Operator Overloading, IDisposable, IComparable",
        difficulty: "Hard",
        q: "In IComparable<T>.CompareTo(T? other), what does a negative return value signify?",
        options: [
            "The current instance is equal to 'other'",
            "The current instance follows 'other' in sort order",
            "The comparison failed and threw an exception",
            "The current instance precedes (is less than) 'other' in sort order"
        ],
        ans: 3,
        exp: "CompareTo returns < 0 if this < other, 0 if equal, and > 0 if this > other, enabling List<T>.Sort() and Array.Sort()."
    },

    // =========================================================================
    // SESSION d4: Value/Ref Types & Arrays (12 MCQs)
    // =========================================================================
    {
        id: "d5",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "out & ref parameters",
        difficulty: "Medium",
        q: "What is the difference between 'ref' and 'out' parameters in C#?",
        options: [
            "'ref' must be initialized by the caller before passing; 'out' must be assigned inside the called method before returning",
            "'out' cannot be used with value types",
            "'ref' is read-only inside the method",
            "There is no difference"
        ],
        ans: 0,
        exp: "ref requires initialization prior to the call (two-way), while out does not require caller initialization but MUST be assigned by the callee."
    },
    {
        id: "d9",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Value Types (struct, enum) vs Reference Types",
        difficulty: "Easy",
        q: "Which of the following is a VALUE type in C#?",
        options: [
            "string",
            "class",
            "struct",
            "object"
        ],
        ans: 2,
        exp: "struct, enum, and primitive numeric/bool/char types are value types (typically stack-allocated or inline). class, string, array, and delegates are reference types."
    },
    {
        id: "d10",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Nullable Types, Nullable Reference Types, ?? and ??=",
        difficulty: "Medium",
        q: "What does the null-coalescing assignment operator (x ??= 10;) do in C#?",
        options: [
            "Always assigns 10 to x",
            "Assigns 10 to x ONLY if x is currently null",
            "Throws NullReferenceException if x is null",
            "Compares x to 10"
        ],
        ans: 1,
        exp: "x ??= y evaluates and assigns y to x only if x is null."
    },
    {
        id: "d11",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Arrays (single, multidim, jagged), Indices & Ranges, Indexers",
        difficulty: "Hard",
        q: "In C# 8+ ranges, what does the expression arr[^1] return?",
        options: [
            "The first element",
            "The last element",
            "The second-to-last element",
            "Array length"
        ],
        ans: 1,
        exp: "The index-from-end operator ^1 accesses the last element of an array or collection (arr.Length - 1)."
    },
    {
        id: "d4_01",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Value Types (struct, enum) vs Reference Types",
        difficulty: "Medium",
        q: "What occurs during 'boxing' in C# (e.g., object o = 42;)?",
        options: [
            "A value type is wrapped inside a newly allocated object on the managed heap",
            "A reference type is converted to a struct on the stack",
            "An integer is compressed using GZip",
            "Two arrays are merged into a jagged array"
        ],
        ans: 0,
        exp: "Boxing allocates an object wrapper on the heap and copies the value type's data into it; unboxing extracts the value back out with a runtime type check."
    },
    {
        id: "d4_02",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Value Types (struct, enum) vs Reference Types",
        difficulty: "Easy",
        q: "What is the default underlying integer type of a C# 'enum' if none is specified?",
        options: [
            "byte",
            "short",
            "long",
            "int"
        ],
        ans: 3,
        exp: "By default, enum constants use 'int' (System.Int32) as their underlying type, though any integral type except char can be specified."
    },
    {
        id: "d4_03",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "out & ref parameters",
        difficulty: "Medium",
        q: "What does the 'in' parameter modifier do in C# (e.g., void Process(in LargeStruct s))?",
        options: [
            "Passes the argument by reference as read-only, avoiding copying large structs while preventing callee modification",
            "Forces boxing of the struct onto the heap",
            "Requires the method to reassign 's' before returning",
            "Makes the parameter optional with a default value"
        ],
        ans: 0,
        exp: "'in' passes an argument by read-only reference, improving performance for large readonly structs without risking accidental mutation."
    },
    {
        id: "d4_04",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "out & ref parameters",
        difficulty: "Easy",
        q: "In C# 7+, what is the valid inline syntax when calling int.TryParse with an 'out' variable?",
        options: [
            "int.TryParse(\"42\", ref int num)",
            "int.TryParse(\"42\", out int num)",
            "int.TryParse(\"42\", var num)",
            "int.TryParse(\"42\", return int num)"
        ],
        ans: 1,
        exp: "Inline 'out' variable declarations (out int num or out var num) eliminate declaring the variable on a separate line before the call."
    },
    {
        id: "d4_05",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Nullable Types, Nullable Reference Types, ?? and ??=",
        difficulty: "Medium",
        q: "With Nullable Reference Types (<Nullable>enable</Nullable>) enabled in .NET 9, what happens if you assign null to a non-nullable 'string' variable?",
        options: [
            "The CLR throws an OutOfMemoryException at startup",
            "The string automatically becomes string.Empty",
            "The compiler emits a nullability warning (static flow analysis), NOT a hard runtime change to string",
            "It disables Garbage Collection for that class"
        ],
        ans: 2,
        exp: "Nullable Reference Types provide compile-time flow analysis warnings to catch potential NullReferenceExceptions; they do not wrap references in Nullable<T> at runtime."
    },
    {
        id: "d4_06",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Nullable Types, Nullable Reference Types, ?? and ??=",
        difficulty: "Hard",
        q: "For a nullable value type 'int? score = null;', what do score.HasValue and score.GetValueOrDefault(-1) return?",
        options: [
            "true and 0",
            "false and 0",
            "Throws InvalidOperationException",
            "false and -1"
        ],
        ans: 3,
        exp: "int? is shorthand for Nullable<int>. When null, HasValue is false and GetValueOrDefault(-1) returns the supplied fallback value (-1)."
    },
    {
        id: "d4_07",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Arrays (single, multidim, jagged), Indices & Ranges, Indexers",
        difficulty: "Easy",
        q: "Which declaration represents a JAGGED array (an array of arrays where each row can have a different length) in C#?",
        options: [
            "int[][] grid = new int[3][];",
            "int[,] grid = new int[3, 4];",
            "int[3, 4] grid;",
            "array<int, 2> grid;"
        ],
        ans: 0,
        exp: "int[][] is a jagged array (array of int[] arrays) allowing varying row lengths, whereas int[,] is a rectangular 2D multidimensional array."
    },
    {
        id: "d4_08",
        module: "dotnet",
        sessionId: "d4",
        topic: "Value/Ref Types & Arrays",
        subtopic: "Arrays (single, multidim, jagged), Indices & Ranges, Indexers",
        difficulty: "Hard",
        q: "Given int[] nums = { 10, 20, 30, 40, 50 }; what elements does the range slice nums[1..^1] contain?",
        options: [
            "{ 10, 20, 30, 40 }",
            "{ 20, 30, 40, 50 }",
            "{ 20, 30, 40 }",
            "{ 30, 40 }"
        ],
        ans: 2,
        exp: "C# ranges are start-inclusive and end-exclusive: index 1 is 20, and ^1 is index 4 (50, excluded), producing { 20, 30, 40 }."
    },

    // =========================================================================
    // SESSION d5: Generics & Collections (11 MCQs)
    // =========================================================================
    {
        id: "d12",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic vs Non-Generic Collections",
        difficulty: "Easy",
        q: "Which generic collection in System.Collections.Generic stores key-value pairs with O(1) average lookup?",
        options: [
            "List<T>",
            "Queue<T>",
            "Dictionary<TKey, TValue>",
            "SortedSet<T>"
        ],
        ans: 2,
        exp: "Dictionary<TKey, TValue> is hash-table based and provides O(1) average lookup by key."
    },
    {
        id: "d13",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic Classes, Methods & Generic Constraints",
        difficulty: "Medium",
        q: "What does the generic constraint 'where T : class, new()' enforce?",
        options: [
            "T must be a value type with no constructor",
            "T must be a reference type with a public parameterless constructor",
            "T must inherit from System.New",
            "T must be an interface"
        ],
        ans: 1,
        exp: "'class' requires T to be a reference type, and 'new()' requires a public parameterless constructor."
    },
    {
        id: "d5_01",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic Classes, Methods & Generic Constraints",
        difficulty: "Easy",
        q: "Which generic constraint restricts type parameter T to non-nullable value types (such as int, DateTime, or custom structs)?",
        options: [
            "where T : struct",
            "where T : class",
            "where T : unmanaged, class",
            "where T : object"
        ],
        ans: 0,
        exp: "'where T : struct' enforces that T is a non-nullable value type (Nullable<U> is excluded)."
    },
    {
        id: "d5_02",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic Classes, Methods & Generic Constraints",
        difficulty: "Hard",
        q: "What is the key difference between covariance ('out T') and contravariance ('in T') on generic interfaces in C#?",
        options: [
            "Covariance only works on structs; contravariance only works on classes",
            "Contravariance allows assigning IEnumerable<Derived> to IEnumerable<Base>",
            "Covariance makes a collection thread-safe; contravariance makes it immutable",
            "Covariance ('out T') allows T only in return/output positions (e.g., IEnumerable<out T>); contravariance ('in T') allows T only in input parameter positions (e.g., IComparer<in T>)"
        ],
        ans: 3,
        exp: "With 'out T', IEnumerable<string> can be assigned to IEnumerable<object>. With 'in T', IComparer<object> can be assigned to IComparer<string>."
    },
    {
        id: "d5_03",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic Classes, Methods & Generic Constraints",
        difficulty: "Hard",
        q: "Which C# 13 constraint enhancement allows generic methods or types to accept 'ref struct' types (like Span<T>)?",
        options: [
            "where T : allows ref struct",
            "where T : ref struct",
            "where T : stackalloc",
            "where T : unsafe"
        ],
        ans: 0,
        exp: "C# 13 introduced the anti-constraint 'allows ref struct', permitting generic type arguments that are ref structs such as Span<T> and ReadOnlySpan<T>."
    },
    {
        id: "d5_04",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic vs Non-Generic Collections",
        difficulty: "Easy",
        q: "Why is List<int> strongly preferred over the legacy ArrayList in C#?",
        options: [
            "ArrayList cannot store more than 100 items",
            "List<int> enforces compile-time type safety and avoids boxing/unboxing overhead for value types",
            "List<int> is automatically synchronized across threads",
            "ArrayList does not support indexing by integer position"
        ],
        ans: 1,
        exp: "Non-generic ArrayList stores object references, forcing value types to box/unbox and deferring type errors to runtime; List<int> avoids both."
    },
    {
        id: "d5_05",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "Generic vs Non-Generic Collections",
        difficulty: "Medium",
        q: "Which generic collection in System.Collections.Generic maintains unique elements without guaranteed sorting and offers O(1) average Contains/Add checks?",
        options: [
            "LinkedList<T>",
            "Stack<T>",
            "SortedList<TKey, TValue>",
            "HashSet<T>"
        ],
        ans: 3,
        exp: "HashSet<T> implements a hash-based set of unique elements with O(1) average lookup, insertion, and set operations (UnionWith, IntersectWith)."
    },
    {
        id: "d5_06",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "ICollection, IList, IDictionary, foreach & Tuples",
        difficulty: "Medium",
        q: "What happens if you remove an element directly from a List<T> while iterating over it with a 'foreach' loop?",
        options: [
            "An InvalidOperationException is thrown ('Collection was modified')",
            "The loop silently skips the next element",
            "The item is queued for deletion after GC",
            "The compiler refuses to compile the loop"
        ],
        ans: 0,
        exp: "List<T>'s enumerator tracks a version number; modifying the collection during foreach throws InvalidOperationException."
    },
    {
        id: "d5_07",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "ICollection, IList, IDictionary, foreach & Tuples",
        difficulty: "Easy",
        q: "Which interface sits above IList<T> and adds Count, Add, Remove, Contains, and CopyTo on top of IEnumerable<T>?",
        options: [
            "IQueryable<T>",
            "ICollection<T>",
            "IDisposable",
            "IComparer<T>"
        ],
        ans: 1,
        exp: "The hierarchy is IEnumerable<T> → ICollection<T> → IList<T> (which adds integer indexer access, Insert, and RemoveAt)."
    },
    {
        id: "d5_08",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "ICollection, IList, IDictionary, foreach & Tuples",
        difficulty: "Medium",
        q: "How do C# modern tuples like (int Id, string Name) differ from the older System.Tuple<int, string> class?",
        options: [
            "Modern tuples are reference types allocated on the heap and cannot be deconstructed",
            "System.Tuple<T1, T2> supports mutable fields and custom names",
            "Modern tuples use System.ValueTuple (mutable value types) with compiler-erased named elements and built-in deconstruction",
            "Modern tuples can contain at most two elements"
        ],
        ans: 2,
        exp: "C# 7+ ValueTuple syntax uses lightweight mutable value types with clean element names and direct deconstruction like var (id, name) = GetUser()."
    },
    {
        id: "d5_09",
        module: "dotnet",
        sessionId: "d5",
        topic: "Generics & Collections",
        subtopic: "ICollection, IList, IDictionary, foreach & Tuples",
        difficulty: "Hard",
        q: "When looking up a key in IDictionary<TKey, TValue> that might not exist, which method avoids throwing KeyNotFoundException with a single lookup?",
        options: [
            "dict.GetOrThrow(key)",
            "dict.FindIndex(key)",
            "dict.ContainsValue(key)",
            "dict.TryGetValue(key, out var value)"
        ],
        ans: 3,
        exp: "TryGetValue performs a single hash lookup and returns false if the key is missing, outperforming a ContainsKey followed by indexer lookup."
    },

    // =========================================================================
    // SESSION d6: Delegates & Lambdas (11 MCQs)
    // =========================================================================
    {
        id: "d14",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Built-in Action, Func, Predicate Delegates",
        difficulty: "Easy",
        q: "Which built-in .NET delegate represents a method that returns void and accepts 0 to 16 parameters?",
        options: [
            "Func<T>",
            "Action<T>",
            "Predicate<T>",
            "Converter<T>"
        ],
        ans: 1,
        exp: "Action encapsulates void-returning methods. Func returns a value, and Predicate<T> returns bool for a single T parameter."
    },
    {
        id: "d15",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Built-in Action, Func, Predicate Delegates",
        difficulty: "Medium",
        q: "For a Func<int, int, string>, what are the parameter types and return type?",
        options: [
            "Takes string, returns two ints",
            "Takes two ints, returns string",
            "Takes one int, returns one int",
            "Takes void, returns string"
        ],
        ans: 1,
        exp: "In Func<...>, the last generic type argument is ALWAYS the return type."
    },
    {
        id: "d6_01",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Delegates & Multicast Delegates",
        difficulty: "Easy",
        q: "What is a delegate in C#?",
        options: [
            "A type-safe object that holds references to one or more methods with a matching signature and return type",
            "An unmanaged C++ raw pointer with no signature checking",
            "A database connection pool",
            "A special kind of abstract base class for collections"
        ],
        ans: 0,
        exp: "A delegate is a type-safe function pointer class inheriting from System.MulticastDelegate, used for callbacks, events, and LINQ."
    },
    {
        id: "d6_02",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Delegates & Multicast Delegates",
        difficulty: "Medium",
        q: "When invoking a multicast delegate whose target methods return a non-void value (e.g., int), which return value does the caller receive?",
        options: [
            "An array containing all return values",
            "The return value of the first method in the invocation list",
            "The return value of the last method executed in the invocation list",
            "Always zero (0)"
        ],
        ans: 2,
        exp: "All methods in the invocation list run sequentially, and the value returned by the final method overwrites earlier ones. To inspect all results, iterate GetInvocationList()."
    },
    {
        id: "d6_03",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Delegates & Multicast Delegates",
        difficulty: "Easy",
        q: "Which operators are used to add and remove methods from a multicast delegate's invocation list?",
        options: [
            "&= and |=",
            "<<= and >>=",
            "*= and /=",
            "+= and -="
        ],
        ans: 3,
        exp: "Delegates are immutable; '+=' combines a new handler (Delegate.Combine) and '-=' removes a matching handler (Delegate.Remove)."
    },
    {
        id: "d6_04",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Delegates & Multicast Delegates",
        difficulty: "Hard",
        q: "How do you safely invoke a possibly-null delegate 'onCompleted' without risking a NullReferenceException?",
        options: [
            "onCompleted?.Invoke();",
            "onCompleted!.Invoke();",
            "invoke onCompleted;",
            "try { return onCompleted; }"
        ],
        ans: 0,
        exp: "The null-conditional invoke pattern 'onCompleted?.Invoke()' evaluates the delegate reference once (thread-safe snapshot) and invokes it only if non-null."
    },
    {
        id: "d6_05",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Built-in Action, Func, Predicate Delegates",
        difficulty: "Medium",
        q: "What is the exact signature represented by Predicate<T> (used in List<T>.Find and List<T>.RemoveAll)?",
        options: [
            "Takes two T parameters and returns int",
            "Takes a single T parameter and returns bool",
            "Takes T and returns void",
            "Takes no parameters and returns T"
        ],
        ans: 1,
        exp: "Predicate<T> is functionally equivalent to Func<T, bool>, returning true if the item matches a condition."
    },
    {
        id: "d6_06",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Anonymous Methods & Lambda Expressions",
        difficulty: "Easy",
        q: "Which operator separates the input parameter list from the body in a C# lambda expression?",
        options: [
            "->",
            ":=",
            "::",
            "=>"
        ],
        ans: 3,
        exp: "The lambda declaration operator '=>' (pronounced 'goes to') separates parameters on the left from the expression or statement block on the right."
    },
    {
        id: "d6_07",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Anonymous Methods & Lambda Expressions",
        difficulty: "Hard",
        q: "What happens when a C# lambda expression captures a local variable from its enclosing method (a closure)?",
        options: [
            "The compiler lifts the captured variable into a hidden heap-allocated display class so it outlives the stack frame",
            "The variable is always copied by value at declaration time and never sees later updates",
            "The variable is stored inside appsettings.json",
            "The program fails to compile because lambdas cannot access outer locals"
        ],
        ans: 0,
        exp: "Captured outer variables are hoisted into a compiler-generated closure class, meaning the lambda reads/writes the shared field even after the outer method returns."
    },
    {
        id: "d6_08",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Anonymous Methods & Lambda Expressions",
        difficulty: "Medium",
        q: "Which syntax creates a legacy C# 2.0 anonymous method?",
        options: [
            "lambda (int x) => x * 2",
            "def (x) { return x * 2; }",
            "delegate(int x) { return x * 2; }",
            "func<int>(x) -> x * 2"
        ],
        ans: 2,
        exp: "Anonymous methods use the 'delegate(...) { ... }' syntax. Modern C# strongly prefers concise lambda expressions 'x => x * 2'."
    },
    {
        id: "d6_09",
        module: "dotnet",
        sessionId: "d6",
        topic: "Delegates & Lambdas",
        subtopic: "Anonymous Methods & Lambda Expressions",
        difficulty: "Hard",
        q: "What is the key difference between assigning a lambda to Func<int, bool> versus Expression<Func<int, bool>>?",
        options: [
            "Expression<Func<...>> runs 10x faster in memory without compiling",
            "Func<int, bool> can be translated directly to SQL by EF Core",
            "Expression<Func<...>> cannot accept parameters",
            "Func<...> compiles to executable IL; Expression<Func<...>> compiles to an inspectable expression tree (used by LINQ providers like EF Core to translate queries to SQL)"
        ],
        ans: 3,
        exp: "Expression trees represent code as data structures that ORMs such as EF Core parse to emit SQL WHERE clauses instead of pulling entire tables into memory."
    },

    // =========================================================================
    // SESSION d7: Exception Handling & Events (11 MCQs)
    // =========================================================================
    {
        id: "d16",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "try, catch, finally & User-Defined Exceptions",
        difficulty: "Medium",
        q: "Which C# keyword rethrows the caught exception while preserving its original stack trace?",
        options: [
            "throw ex;",
            "throw;",
            "rethrow;",
            "return ex;"
        ],
        ans: 1,
        exp: "Bare 'throw;' preserves the original stack trace, whereas 'throw ex;' resets the stack trace to the current line."
    },
    {
        id: "d17",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "checked & unchecked statements",
        difficulty: "Medium",
        q: "What does the 'checked' block do in C#?",
        options: [
            "Validates nullability at runtime",
            "Enables arithmetic overflow checking, throwing OverflowException",
            "Locks a thread",
            "Checks SQL syntax"
        ],
        ans: 1,
        exp: "Inside a checked block, integer arithmetic overflow throws OverflowException instead of silently wrapping around."
    },
    {
        id: "d7_01",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "checked & unchecked statements",
        difficulty: "Easy",
        q: "What is the result of unchecked((byte)(255 + 1)) in C#?",
        options: [
            "0 (wraps around silently without throwing)",
            "Throws OverflowException",
            "256",
            "255"
        ],
        ans: 0,
        exp: "In an unchecked context (the default in C#), integral overflow wraps around: 255 + 1 exceeds byte.MaxValue (255) and wraps to 0."
    },
    {
        id: "d7_02",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "checked & unchecked statements",
        difficulty: "Hard",
        q: "Does a 'checked { ... }' block throw OverflowException for floating-point (double) overflow or for overflows inside a called helper method?",
        options: [
            "Yes, both double overflow and called methods automatically become checked",
            "Yes for called methods, but never for integer constants",
            "No — checked applies only lexically to integral arithmetic inside the block itself (double overflows to Infinity)",
            "No — checked only affects decimal division"
        ],
        ans: 2,
        exp: "checked is a compile-time lexical context for integral operations; it doesn't propagate into called methods, and float/double follow IEEE 754 (producing Infinity)."
    },
    {
        id: "d7_03",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "try, catch, finally & User-Defined Exceptions",
        difficulty: "Easy",
        q: "When you write multiple 'catch' blocks after a 'try' block, in what order must they be placed?",
        options: [
            "Base Exception first, then specific exceptions",
            "Alphabetical order by exception class name",
            "Order does not matter in C#",
            "Most specific exception types first, followed by more general base types"
        ],
        ans: 3,
        exp: "Placing a base class like Exception before derived types causes a compile error because the derived catch block becomes unreachable."
    },
    {
        id: "d7_04",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "try, catch, finally & User-Defined Exceptions",
        difficulty: "Medium",
        q: "Which statement about the 'finally' block is TRUE in C#?",
        options: [
            "It normally executes whether an exception is thrown or not (even if try/catch executes return), unless the process crashes abruptly",
            "It executes only when an exception is NOT thrown",
            "It executes only when a catch block matches",
            "It can contain a 'return' statement to override the try block's return value"
        ],
        ans: 0,
        exp: "finally guarantees cleanup execution for normal completion, returns, and exceptions. C# forbids returning directly from a finally block."
    },
    {
        id: "d7_05",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "try, catch, finally & User-Defined Exceptions",
        difficulty: "Easy",
        q: "Which base class should custom user-defined exceptions inherit from in modern .NET (C# 13 / .NET 9)?",
        options: [
            "System.Error",
            "System.Object",
            "System.Exception",
            "System.ApplicationError"
        ],
        ans: 2,
        exp: "Custom exceptions should derive directly from System.Exception (not ApplicationException, which is discouraged) and provide standard constructors."
    },
    {
        id: "d7_06",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "Declaring, Raising & Handling Events",
        difficulty: "Easy",
        q: "How does declaring a member with the 'event' keyword restrict external subscribers compared to a public delegate field?",
        options: [
            "External code can only make the event null",
            "External code can invoke the event directly from anywhere",
            "Events can have at most one subscriber",
            "External code can only subscribe (+=) or unsubscribe (-=), not directly invoke or overwrite (=) the delegate"
        ],
        ans: 3,
        exp: "The 'event' modifier encapsulates the underlying delegate so only the declaring class can raise it or reset the invocation list."
    },
    {
        id: "d7_07",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "Declaring, Raising & Handling Events",
        difficulty: "Medium",
        q: "What is the standard parameter signature of EventHandler<TEventArgs> in .NET?",
        options: [
            "void Handler(object? sender, TEventArgs e)",
            "bool Handler(TEventArgs e)",
            "void Handler(TEventArgs e, string name)",
            "TEventArgs Handler(object sender)"
        ],
        ans: 0,
        exp: "The standard .NET event pattern passes the event publisher as 'object? sender' and event payload data as 'TEventArgs e'."
    },
    {
        id: "d7_08",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "Declaring, Raising & Handling Events",
        difficulty: "Hard",
        q: "What is a common memory leak cause related to .NET events?",
        options: [
            "Declaring an event inside a static class with no subscribers",
            "Calling EventHandler?.Invoke(this, EventArgs.Empty)",
            "A long-lived publisher holding an event reference to a short-lived subscriber that never unsubscribes (-=)",
            "Using EventArgs.Empty instead of null"
        ],
        ans: 2,
        exp: "Events keep strong references to subscriber instances via the delegate invocation list, preventing the GC from collecting subscribers until unsubscribed."
    },
    {
        id: "d7_09",
        module: "dotnet",
        sessionId: "d7",
        topic: "Exception Handling & Events",
        subtopic: "Declaring, Raising & Handling Events",
        difficulty: "Hard",
        q: "What does a C# 'when' exception filter (e.g., catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.NotFound)) provide over checking inside the catch block?",
        options: [
            "It converts the exception into a compile-time warning",
            "It retries the HTTP request automatically",
            "It forces the finally block to be skipped",
            "If the filter returns false, the stack is NOT unwound and the original exception continues searching outer catch handlers"
        ],
        ans: 3,
        exp: "Exception filters evaluate before unwinding the stack, preserving full crash-dump and debugging stack state when the filter does not match."
    },

    // =========================================================================
    // SESSION d8: LINQ (12 MCQs)
    // =========================================================================
    {
        id: "d18",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Deferred Execution & LINQ Methods",
        difficulty: "Medium",
        q: "What is 'deferred execution' in LINQ to Objects?",
        options: [
            "LINQ queries run on a background thread automatically",
            "The query is not executed when defined; it executes only when iterated (e.g., foreach, ToList())",
            "Queries wait 5 seconds before running",
            "Errors are ignored until compilation"
        ],
        ans: 1,
        exp: "Most LINQ operators (Where, Select, OrderBy) return an IEnumerable<T> that executes lazily upon enumeration or materialization (.ToList(), .Count())."
    },
    {
        id: "d19",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Deferred Execution & LINQ Methods",
        difficulty: "Hard",
        q: "Which LINQ method throws an exception if a sequence contains MORE than one element, but returns default(T) if empty?",
        options: [
            "FirstOrDefault()",
            "Single()",
            "SingleOrDefault()",
            "Any()"
        ],
        ans: 2,
        exp: "SingleOrDefault() expects 0 or 1 element: returns default if 0, returns the element if 1, and throws InvalidOperationException if >1."
    },
    {
        id: "d20",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Anonymous Types, Extension Methods, Partial Classes/Methods",
        difficulty: "Easy",
        q: "How must an Extension Method be declared in C#?",
        options: [
            "As an instance method in a sealed class",
            "As a static method inside a static class with the 'this' modifier on the first parameter",
            "As a virtual method in an abstract class",
            "As a private method"
        ],
        ans: 1,
        exp: "Extension methods must be static methods inside a top-level static class, with 'this' before the first parameter type."
    },
    {
        id: "d8_01",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Anonymous Types, Extension Methods, Partial Classes/Methods",
        difficulty: "Easy",
        q: "Which statement is TRUE about anonymous types in C# (e.g., var item = new { Id = 1, Name = \"Book\" };)?",
        options: [
            "Their properties are read-only (get-only) and the compiler generates Equals, GetHashCode, and ToString overrides",
            "Their properties are mutable public fields",
            "They are always value types stored on the stack",
            "They can inherit from a custom base class"
        ],
        ans: 0,
        exp: "Anonymous types are compiler-generated internal reference types with read-only properties and value-based equality, commonly used in LINQ Select projections."
    },
    {
        id: "d8_02",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Anonymous Types, Extension Methods, Partial Classes/Methods",
        difficulty: "Medium",
        q: "What is the purpose of 'partial' classes in C# (and partial properties introduced in C# 13)?",
        options: [
            "Allowing a class to inherit from multiple base classes",
            "Running parts of a class in separate AppDomains",
            "Splitting a single type's definition across multiple source files (commonly separating designer/source-generated code from hand-written code)",
            "Preventing garbage collection of unused members"
        ],
        ans: 2,
        exp: "All parts of a partial type merge into a single type at compile time. C# 13 extended 'partial' support to properties and indexers (useful for source generators like Regex/Mvvm)."
    },
    {
        id: "d8_03",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "LINQ to Objects & Query Syntax",
        difficulty: "Easy",
        q: "In C# LINQ query syntax, how must a query expression start and end?",
        options: [
            "Starts with 'select' and ends with 'from'",
            "Starts with 'query' and ends with 'return'",
            "Starts with 'using' and ends with 'execute'",
            "Starts with a 'from' clause and ends with a 'select' or 'group' clause"
        ],
        ans: 3,
        exp: "Every LINQ query expression begins with 'from' and terminates with either 'select' or 'group' (optionally followed by 'into')."
    },
    {
        id: "d8_04",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "LINQ to Objects & Query Syntax",
        difficulty: "Medium",
        q: "What happens internally when the C# compiler compiles a LINQ query expression like 'from x in list where x > 5 select x'?",
        options: [
            "It translates it into standard LINQ extension method calls (list.Where(x => x > 5))",
            "It emits raw T-SQL strings at compile time",
            "It replaces the query with a Parallel.ForEach loop",
            "It delegates parsing to JavaScript"
        ],
        ans: 0,
        exp: "Query syntax is syntactic sugar that the Roslyn compiler lowers directly into method syntax calls (Where, Select, OrderBy, Join, GroupBy)."
    },
    {
        id: "d8_05",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "LINQ to Objects & Query Syntax",
        difficulty: "Medium",
        q: "Which LINQ operator flattens a sequence of collections (e.g., List<Order> where each order has List<Item>) into a single flat sequence of Item?",
        options: [
            "Select()",
            "SelectMany()",
            "GroupBy()",
            "Distinct()"
        ],
        ans: 1,
        exp: "Select() produces IEnumerable<IEnumerable<Item>>, whereas SelectMany() projects and flattens all inner sequences into a single IEnumerable<Item>."
    },
    {
        id: "d8_06",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Deferred Execution & LINQ Methods",
        difficulty: "Easy",
        q: "Which of the following LINQ methods causes IMMEDIATE execution rather than deferred execution?",
        options: [
            "Where()",
            "OrderBy()",
            "Skip()",
            "ToList()"
        ],
        ans: 3,
        exp: "Materialization methods (ToList, ToArray, ToDictionary) and scalar aggregates (Count, Sum, First, Any) execute immediately; Where/Select/OrderBy/Skip are deferred."
    },
    {
        id: "d8_07",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "Deferred Execution & LINQ Methods",
        difficulty: "Hard",
        q: "Which LINQ method added in .NET 9 counts occurrences of elements grouped by a key selector in a single pass without creating intermediate IGrouping lists?",
        options: [
            "CountBy()",
            "SumDistinct()",
            "PivotBy()",
            "TallyAll()"
        ],
        ans: 0,
        exp: ".NET 9 added CountBy(), AggregateBy(), and Index() to System.Linq, streamlining key-based counting/aggregation without allocating full GroupBy groups."
    },
    {
        id: "d8_08",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "PLINQ (Parallel LINQ)",
        difficulty: "Medium",
        q: "Which extension method converts an IEnumerable<T> query to run across multiple CPU cores using PLINQ?",
        options: [
            ".RunAsync()",
            ".Multithread()",
            ".AsParallel()",
            ".UseThreads()"
        ],
        ans: 2,
        exp: "Calling .AsParallel() wraps the source in ParallelQuery<T>, enabling PLINQ to partition and execute operators across thread-pool threads."
    },
    {
        id: "d8_09",
        module: "dotnet",
        sessionId: "d8",
        topic: "LINQ",
        subtopic: "PLINQ (Parallel LINQ)",
        difficulty: "Hard",
        q: "What is a potential trade-off when appending .AsOrdered() to a PLINQ query?",
        options: [
            "It disables all CPU cores except core 0",
            "It automatically writes results to a SQL database",
            "It ignores exceptions thrown by worker threads",
            "It preserves original source ordering at the cost of extra buffering/synchronization overhead"
        ],
        ans: 3,
        exp: "By default PLINQ may emit results in any order for speed; .AsOrdered() preserves source order but incurs merging and performance overhead."
    },

    // =========================================================================
    // SESSION d9: Assemblies, Reflection & File I/O (11 MCQs)
    // =========================================================================
    {
        id: "d21",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Reflection (Exploring & Dynamically Loading Assemblies)",
        difficulty: "Medium",
        q: "Which namespace contains core classes for inspecting assembly metadata and dynamically loading types in .NET?",
        options: [
            "System.IO",
            "System.Reflection",
            "System.Linq",
            "System.Net"
        ],
        ans: 1,
        exp: "System.Reflection provides Assembly, Type, MethodInfo, PropertyInfo, etc. for runtime inspection and dynamic invocation."
    },
    {
        id: "d9_01",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Shared Assemblies & Custom Attributes",
        difficulty: "Easy",
        q: "How do you create a custom attribute class in C# (e.g., [Author(\"Alice\")])?",
        options: [
            "Inherit from System.Attribute (conventionally ending the class name with 'Attribute')",
            "Mark the class with the 'static' keyword",
            "Inherit from System.Exception",
            "Implement IComparable<T>"
        ],
        ans: 0,
        exp: "Custom attributes derive from System.Attribute; C# allows omitting the 'Attribute' suffix when applying them to classes, methods, or properties."
    },
    {
        id: "d9_02",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Shared Assemblies & Custom Attributes",
        difficulty: "Medium",
        q: "Which attribute controls WHERE a custom attribute may be applied (e.g., only on methods or classes) and whether it can be repeated?",
        options: [
            "[DataContract]",
            "[AttributeUsage]",
            "[Serializable]",
            "[Obsolete]"
        ],
        ans: 1,
        exp: "[AttributeUsage(AttributeTargets.Method, AllowMultiple = true)] specifies valid targets, inheritance behavior, and whether multiple instances are allowed."
    },
    {
        id: "d9_03",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Shared Assemblies & Custom Attributes",
        difficulty: "Hard",
        q: "How are shared libraries distributed and versioned in modern .NET (.NET 9) compared to the legacy .NET Framework GAC (Global Assembly Cache)?",
        options: [
            "All DLLs must still be registered with gacutil.exe in C:\\Windows\\assembly",
            "Shared assemblies are only allowed on Windows Server",
            "Strong-naming completely replaces NuGet packages",
            "Modern .NET does not use the GAC; shared packages are distributed via NuGet feeds and resolved per application"
        ],
        ans: 3,
        exp: "The GAC is specific to legacy .NET Framework. Modern .NET relies on NuGet package management, app-local deployment, and shared runtime packs."
    },
    {
        id: "d9_04",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Reflection (Exploring & Dynamically Loading Assemblies)",
        difficulty: "Easy",
        q: "What is the key difference between typeof(MyClass) and obj.GetType() in C#?",
        options: [
            "typeof() is resolved at compile time on a type name; GetType() is called at runtime on an object instance and returns its actual runtime type",
            "typeof() only works on value types",
            "GetType() can only return string names",
            "There is no difference; both require an object instance"
        ],
        ans: 0,
        exp: "typeof(T) requires a compile-time type identifier, whereas obj.GetType() returns the concrete derived runtime Type of an instance."
    },
    {
        id: "d9_05",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Reflection (Exploring & Dynamically Loading Assemblies)",
        difficulty: "Hard",
        q: "Which Reflection call dynamically creates an instance of a discovered Type 't' using its parameterless constructor?",
        options: [
            "Assembly.Instantiate(t)",
            "Type.BuildNew(t)",
            "Activator.CreateInstance(t)",
            "Reflection.New(t)"
        ],
        ans: 2,
        exp: "Activator.CreateInstance(type) constructs an object dynamically at runtime using its matching constructor."
    },
    {
        id: "d9_06",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "File I/O, Streams, Directories",
        difficulty: "Easy",
        q: "Why should FileStream, StreamReader, and StreamWriter always be wrapped in a 'using' statement or declaration?",
        options: [
            "To double disk read/write throughput",
            "To automatically convert binary bytes to JSON",
            "To bypass OS file permissions",
            "To guarantee Dispose() runs and immediately releases the unmanaged OS file handle, flushing buffered data"
        ],
        ans: 3,
        exp: "Streams hold unmanaged OS handles and internal buffers; 'using' calls Dispose() deterministically so files aren't left locked or partially flushed."
    },
    {
        id: "d9_07",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "File I/O, Streams, Directories",
        difficulty: "Medium",
        q: "Which class in System.IO safely joins folder and file segments using the current OS directory separator ('\\' on Windows, '/' on Linux)?",
        options: [
            "Path.Combine()",
            "Directory.Merge()",
            "File.Concat()",
            "Stream.Join()"
        ],
        ans: 0,
        exp: "Path.Combine() constructs cross-platform file paths cleanly without duplicating or hardcoding slash characters."
    },
    {
        id: "d9_08",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "File I/O, Streams, Directories",
        difficulty: "Easy",
        q: "Which static method reads an entire small UTF-8 text file into a single string with minimal boilerplate?",
        options: [
            "Directory.ReadText(path)",
            "File.ReadAllText(path)",
            "StreamReader.Load(path)",
            "Path.OpenString(path)"
        ],
        ans: 1,
        exp: "File.ReadAllText(path) (or async File.ReadAllTextAsync) opens, reads, and closes the file cleanly. For very large files, stream line-by-line with StreamReader."
    },
    {
        id: "d9_09",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Serialization/Deserialization & ISerializable",
        difficulty: "Medium",
        q: "Which JSON serializer is built into .NET 9 as the default high-performance serializer for ASP.NET Core Web APIs?",
        options: [
            "BinaryFormatter",
            "SoapFormatter",
            "XmlSerializer",
            "System.Text.Json (JsonSerializer)"
        ],
        ans: 3,
        exp: "System.Text.Json is .NET 9's default built-in JSON library offering low allocations and source generation. Newtonsoft.Json remains available via NuGet."
    },
    {
        id: "d9_10",
        module: "dotnet",
        sessionId: "d9",
        topic: "Assemblies, Reflection & File I/O",
        subtopic: "Serialization/Deserialization & ISerializable",
        difficulty: "Hard",
        q: "Why was BinaryFormatter completely removed from the .NET 9 runtime (throwing PlatformNotSupportedException)?",
        options: [
            "It has severe, unfixable remote code execution (deserialization) security vulnerabilities",
            "It could only serialize strings shorter than 256 characters",
            "It required paid commercial licensing",
            "It did not support Windows operating systems"
        ],
        ans: 0,
        exp: "BinaryFormatter is inherently insecure for untrusted payloads and was deprecated in .NET 5–8 and removed from .NET 9. Use System.Text.Json, protobuf, or XmlSerializer instead."
    },

    // =========================================================================
    // SESSION d10: Multithreading & Tasks (12 MCQs)
    // =========================================================================
    {
        id: "d22",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Synchronization: lock, Monitor, Interlocked",
        difficulty: "Medium",
        q: "Which C# keyword ensures mutual exclusion around a critical section using Monitor.Enter/Exit under the hood?",
        options: [
            "mutex",
            "sync",
            "lock",
            "atomic"
        ],
        ans: 2,
        exp: "The 'lock(obj)' statement compiles to a try/finally block calling Monitor.Enter and Monitor.Exit."
    },
    {
        id: "d23",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "async & await, Parallel.For / ForEach / Invoke",
        difficulty: "Hard",
        q: "In an async method, what happens when execution hits 'await someTask;' and the task is not yet complete?",
        options: [
            "The current thread blocks synchronously until completion",
            "Control yields back to the caller immediately without blocking the thread",
            "A new OS process is spawned",
            "The program terminates"
        ],
        ans: 1,
        exp: "await suspends the async method and releases the thread to do other work; a continuation resumes once the Task finishes."
    },
    {
        id: "d10_01",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "ThreadStart, ParameterizedThreadStart & ThreadPool",
        difficulty: "Easy",
        q: "Which delegate signature allows passing a single object argument to a new Thread constructor?",
        options: [
            "ParameterizedThreadStart",
            "ThreadStart",
            "Action<int, int>",
            "TaskCallback"
        ],
        ans: 0,
        exp: "ThreadStart accepts no parameters, whereas ParameterizedThreadStart takes a single 'object?' parameter. Modern code generally prefers Task.Run()."
    },
    {
        id: "d10_02",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "ThreadStart, ParameterizedThreadStart & ThreadPool",
        difficulty: "Easy",
        q: "Are threads managed by the .NET ThreadPool foreground threads or background threads?",
        options: [
            "Foreground threads that block application exit",
            "Kernel-mode interrupt threads",
            "Background threads (they do not prevent process termination when Main ends)",
            "Single-apartment UI threads"
        ],
        ans: 2,
        exp: "ThreadPool threads are reusable background threads. Unlike dedicated foreground Thread instances, they won't keep a process alive after foreground threads exit."
    },
    {
        id: "d10_03",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "ThreadStart, ParameterizedThreadStart & ThreadPool",
        difficulty: "Medium",
        q: "Why should you generally avoid manually creating thousands of 'new Thread(...)' instances for short-lived work?",
        options: [
            "C# allows at most 4 Thread instances per process",
            "Manual Thread objects cannot access static fields",
            "Thread instances ignore lock statements",
            "Each OS thread reserves significant memory (default ~1 MB stack) and carries high creation/context-switching overhead compared to pooling"
        ],
        ans: 3,
        exp: "ThreadPool and TPL Tasks reuse existing OS threads efficiently, avoiding expensive stack allocation and excessive context switching."
    },
    {
        id: "d10_04",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Synchronization: lock, Monitor, Interlocked",
        difficulty: "Medium",
        q: "Which synchronization primitive provides ultra-fast lock-free atomic operations such as incrementing a shared integer counter?",
        options: [
            "Interlocked (e.g., Interlocked.Increment(ref count))",
            "Task.Delay()",
            "Thread.Sleep()",
            "Monitor.Wait()"
        ],
        ans: 0,
        exp: "Interlocked leverages CPU-level atomic instructions for simple operations like Increment, Decrement, Exchange, and CompareExchange without blocking."
    },
    {
        id: "d10_05",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Synchronization: lock, Monitor, Interlocked",
        difficulty: "Hard",
        q: "What dedicated lock type did .NET 9 and C# 13 introduce so the 'lock' statement emits faster EnterScope()/Dispose() code instead of Monitor.Enter on arbitrary objects?",
        options: [
            "System.Threading.MutexLock",
            "System.Threading.SpinGuard",
            "System.Threading.Lock",
            "System.Threading.SyncRoot"
        ],
        ans: 2,
        exp: "In C# 13 / .NET 9, locking on a System.Threading.Lock instance uses its optimized EnterScope() API rather than legacy Monitor boxing/sync-block logic."
    },
    {
        id: "d10_06",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Task Parallel Library (TPL): Task.Run, Cancellation, Continuations",
        difficulty: "Easy",
        q: "Which class pair implements cooperative cancellation for async operations and Tasks in .NET?",
        options: [
            "ThreadAbort and AbortFlag",
            "CancelGuard and StopEvent",
            "TaskKiller and ExitToken",
            "CancellationTokenSource and CancellationToken"
        ],
        ans: 3,
        exp: "CancellationTokenSource creates and triggers cancellation; methods accept its lightweight CancellationToken and periodically check IsCancellationRequested or ThrowIfCancellationRequested()."
    },
    {
        id: "d10_07",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Task Parallel Library (TPL): Task.Run, Cancellation, Continuations",
        difficulty: "Medium",
        q: "How do you execute multiple independent async I/O Tasks concurrently and wait until ALL of them finish without blocking a thread?",
        options: [
            "await Task.WhenAll(task1, task2, task3);",
            "Task.WaitAll(task1, task2, task3);",
            "Thread.Join(task1, task2, task3);",
            "lock(task1) { await task2; }"
        ],
        ans: 0,
        exp: "Task.WhenAll() returns a Task that completes asynchronously once every supplied task finishes. Task.WaitAll() blocks the calling thread synchronously."
    },
    {
        id: "d10_08",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "Task Parallel Library (TPL): Task.Run, Cancellation, Continuations",
        difficulty: "Medium",
        q: "What does task.ContinueWith(...) let you configure?",
        options: [
            "Restarting a crashed OS process",
            "Converting a Task into a SQL transaction",
            "A callback task that runs automatically after the antecedent task completes (optionally filtered by TaskContinuationOptions)",
            "Skipping Garbage Collection during execution"
        ],
        ans: 2,
        exp: "ContinueWith chains follow-up work to an existing Task (e.g., OnlyOnFaulted or OnlyOnRanToCompletion). For general flow, async/await is cleaner."
    },
    {
        id: "d10_09",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "async & await, Parallel.For / ForEach / Invoke",
        difficulty: "Easy",
        q: "When should you prefer Parallel.For / Parallel.ForEach over sequential loops?",
        options: [
            "When updating a single UI textbox on the main thread",
            "When awaiting HTTP requests sequentially",
            "When reading a single small file line by line",
            "When running CPU-bound, independent computations over large data sets across multiple cores"
        ],
        ans: 3,
        exp: "Parallel.For/ForEach shine for independent CPU-bound iterations. For I/O-bound concurrency, prefer async/await with Task.WhenAll."
    },
    {
        id: "d10_10",
        module: "dotnet",
        sessionId: "d10",
        topic: "Multithreading & Tasks",
        subtopic: "async & await, Parallel.For / ForEach / Invoke",
        difficulty: "Hard",
        q: "Why should 'async void' methods generally be avoided except for top-level event handlers?",
        options: [
            "Callers cannot await them, and unhandled exceptions bypass standard try/catch blocks and can crash the process",
            "async void methods execute synchronously on every CPU core",
            "async void cannot call Task.Delay()",
            "The C# compiler marks them as obsolete errors"
        ],
        ans: 0,
        exp: "Returning Task or ValueTask lets callers await completion and observe exceptions. Exceptions inside async void propagate directly to the SynchronizationContext/ThreadPool."
    },

    // =========================================================================
    // SESSION d11: ASP.NET Core MVC & EF Core (14 MCQs)
    // =========================================================================
    {
        id: "d24",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "State Mgmt: ViewBag, TempData, Session, Cookies, QueryString",
        difficulty: "Easy",
        q: "Which state management object in ASP.NET Core MVC persists data across a SINGLE HTTP redirect (from one action to the next)?",
        options: [
            "ViewBag",
            "ViewData",
            "TempData",
            "ModelState"
        ],
        ans: 2,
        exp: "TempData is designed to survive a single redirect (commonly used in Post-Redirect-Get), whereas ViewBag/ViewData only live for the current request."
    },
    {
        id: "d25",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "MVC Security: [Authorize], AntiForgeryToken, XSS prevention",
        difficulty: "Medium",
        q: "What is the purpose of [ValidateAntiForgeryToken] in an ASP.NET Core MVC POST action?",
        options: [
            "Prevents SQL Injection",
            "Prevents Cross-Site Request Forgery (CSRF) attacks",
            "Encrypts passwords",
            "Compresses JSON responses"
        ],
        ans: 1,
        exp: "[ValidateAntiForgeryToken] validates the hidden anti-forgery form token against the cookie token to block CSRF attacks."
    },
    {
        id: "d26",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "ADO.NET: SqlClient, DataReader, DataAdapter, DataSet, DataTable",
        difficulty: "Medium",
        q: "In ADO.NET, which object is used for fast, forward-only, read-only streaming of query results from SQL Server?",
        options: [
            "SqlDataAdapter",
            "DataSet",
            "SqlDataReader",
            "SqlCommandBuilder"
        ],
        ans: 2,
        exp: "SqlDataReader operates in connected mode for fast, forward-only, read-only access row by row."
    },
    {
        id: "d27",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Entity Framework Core (Code First, Fluent API, Migrations, CRUD)",
        difficulty: "Easy",
        q: "In Entity Framework Core, which class represents a session with the database and contains DbSet<T> properties?",
        options: [
            "DbConnection",
            "DbContext",
            "EntityManager",
            "DataAdapter"
        ],
        ans: 1,
        exp: "DbContext is the unit-of-work and repository coordinator in EF Core."
    },
    {
        id: "d28",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Entity Framework Core (Code First, Fluent API, Migrations, CRUD)",
        difficulty: "Medium",
        q: "Which CLI command creates a new database migration file in EF Core Code First?",
        options: [
            "dotnet ef database update",
            "dotnet ef migrations add InitCreate",
            "dotnet build --migrate",
            "dotnet ef schema sync"
        ],
        ans: 1,
        exp: "dotnet ef migrations add <Name> scaffolds the migration file; dotnet ef database update applies it to the DB."
    },
    {
        id: "d29",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Entity Framework Core (Code First, Fluent API, Migrations, CRUD)",
        difficulty: "Hard",
        q: "In EF Core, which Fluent API configuration takes precedence over Data Annotations when both are applied to the same property?",
        options: [
            "Data Annotations",
            "Fluent API (in OnModelCreating)",
            "Whichever is alphabetically first",
            "Neither; it throws a compile error"
        ],
        ans: 1,
        exp: "Fluent API has higher precedence than Data Annotations, which in turn override EF Core conventions."
    },
    {
        id: "d11_01",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "ASP.NET Core MVC Architecture, Controllers & Actions",
        difficulty: "Easy",
        q: "In ASP.NET Core MVC, which dependency injection lifetime creates ONE instance per HTTP request?",
        options: [
            "Scoped (AddScoped)",
            "Singleton (AddSingleton)",
            "Transient (AddTransient)",
            "Static (AddStatic)"
        ],
        ans: 0,
        exp: "AddScoped creates one instance shared across a single HTTP request (the default for EF Core DbContext). Transient creates a new instance every injection; Singleton creates one for the app's lifetime."
    },
    {
        id: "d11_02",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "ASP.NET Core MVC Architecture, Controllers & Actions",
        difficulty: "Medium",
        q: "Which return type is recommended for modern MVC controller actions that can return views, redirects, JSON, or HTTP status codes (e.g., NotFound(), View())?",
        options: [
            "void",
            "object",
            "IActionResult (or Task<IActionResult>)",
            "HttpResponseStream"
        ],
        ans: 2,
        exp: "IActionResult abstracts diverse HTTP action responses such as View(), RedirectToAction(), Ok(), and NotFound()."
    },
    {
        id: "d11_03",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Models, ViewModels, Razor Views & HTML Helpers",
        difficulty: "Easy",
        q: "Why do ASP.NET Core MVC apps commonly pass a dedicated ViewModel instead of a raw EF Core Entity directly to a Razor View?",
        options: [
            "Razor cannot render classes that have integer properties",
            "EF Core entities are automatically deleted after rendering",
            "ViewModels bypass HTTPS encryption",
            "To shape view-specific data, combine multiple models, and prevent over-posting vulnerabilities"
        ],
        ans: 3,
        exp: "ViewModels expose only the fields needed by the UI, reducing over-posting attacks and decoupling database schema from presentation."
    },
    {
        id: "d11_04",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Data Annotations & Model Validation",
        difficulty: "Medium",
        q: "Inside a controller POST action, which boolean property checks whether incoming form data satisfied all Data Annotation validation rules?",
        options: [
            "ModelState.IsValid",
            "Request.IsValidated",
            "ViewBag.Valid",
            "HttpContext.CheckModel"
        ],
        ans: 0,
        exp: "ModelState.IsValid returns true only when model binding succeeded and all validation attributes (e.g., [Required], [Range], [EmailAddress]) passed."
    },
    {
        id: "d11_05",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "State Mgmt: ViewBag, TempData, Session, Cookies, QueryString",
        difficulty: "Hard",
        q: "Which middleware call is required in Program.cs to activate HttpContext.Session in ASP.NET Core after calling builder.Services.AddSession()?",
        options: [
            "app.UseCookies()",
            "app.UseTempData()",
            "app.UseSession() (before mapping endpoints/controllers)",
            "app.UseViewState()"
        ],
        ans: 2,
        exp: "ASP.NET Core requires both registering session services (AddSession + IDistributedCache) and enabling app.UseSession() in the middleware pipeline before endpoints run."
    },
    {
        id: "d11_06",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "ADO.NET: SqlClient, DataReader, DataAdapter, DataSet, DataTable",
        difficulty: "Medium",
        q: "How does ADO.NET's SqlDataAdapter + DataSet operate compared to SqlDataReader?",
        options: [
            "DataSet keeps an open TCP socket per row forever",
            "SqlDataAdapter cannot run SELECT queries",
            "SqlDataReader modifies SQL Server schema automatically",
            "DataSet works in disconnected mode, caching DataTables in memory after SqlDataAdapter.Fill() closes the connection"
        ],
        ans: 3,
        exp: "SqlDataAdapter bridges the database and in-memory DataSet/DataTable objects, working in disconnected mode and syncing changes back via Update()."
    },
    {
        id: "d11_07",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Routing, Request Life Cycle, Layouts, Bundling & Filters",
        difficulty: "Hard",
        q: "In the ASP.NET Core MVC filter pipeline, which filter type executes FIRST on an authorized controller action?",
        options: [
            "Authorization filters (e.g., [Authorize])",
            "Result filters",
            "Action filters",
            "Exception filters"
        ],
        ans: 0,
        exp: "The MVC filter pipeline order is: Authorization filters → Resource filters → Action filters → Exception filters → Result filters."
    },
    {
        id: "d11_08",
        module: "dotnet",
        sessionId: "d11",
        topic: "ASP.NET Core MVC & EF Core",
        subtopic: "Introduction to Razor Pages",
        difficulty: "Easy",
        q: "How do ASP.NET Core Razor Pages organize features compared to traditional MVC?",
        options: [
            "They require Angular or React to compile HTML",
            "They store all HTML inside Program.cs",
            "They are page-focused, pairing each .cshtml view directly with a PageModel code-behind file (.cshtml.cs)",
            "They cannot use dependency injection or EF Core"
        ],
        ans: 2,
        exp: "Razor Pages use a file-based routing, page-focused model where handlers like OnGet() and OnPostAsync() live alongside the view in its PageModel."
    },

    // =========================================================================
    // SESSION d12: Web APIs, CORS & React (11 MCQs)
    // =========================================================================
    {
        id: "d30",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "CORS Configuration & Newtonsoft.Json",
        difficulty: "Medium",
        q: "Why must CORS (Cross-Origin Resource Sharing) be configured when a React app on localhost:5173 calls an ASP.NET Core Web API on localhost:5000?",
        options: [
            "Because React uses TypeScript",
            "Browsers enforce the Same-Origin Policy blocking cross-port/domain requests unless the server sends CORS headers",
            "To enable HTTPS",
            "To speed up JSON parsing"
        ],
        ans: 1,
        exp: "Different ports count as different origins. The Web API must return Access-Control-Allow-Origin headers via CORS middleware."
    },
    {
        id: "d31",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "Creating ASP.NET Web APIs & HTTP Verbs",
        difficulty: "Easy",
        q: "Which ASP.NET Core attribute marks a controller class as a RESTful API enabling automatic model validation (400) and parameter binding inference?",
        options: [
            "[Controller]",
            "[ApiController]",
            "[RestService]",
            "[WebMethod]"
        ],
        ans: 1,
        exp: "[ApiController] enables API-specific behaviors like automatic HTTP 400 validation errors and source inference ([FromBody], etc.)."
    },
    {
        id: "d32",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "CORS Configuration & Newtonsoft.Json",
        difficulty: "Hard",
        q: "In ASP.NET Core middleware pipeline (Program.cs), in what order must app.UseCors(), app.UseAuthentication(), and app.UseAuthorization() appear?",
        options: [
            "UseAuthorization → UseAuthentication → UseCors",
            "UseCors → UseAuthentication → UseAuthorization",
            "Order does not matter",
            "UseAuthentication → UseCors → UseAuthorization"
        ],
        ans: 1,
        exp: "CORS should run before auth so preflight OPTIONS requests succeed, and UseAuthentication must precede UseAuthorization so HttpContext.User is populated."
    },
    {
        id: "d12_01",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "Creating ASP.NET Web APIs & HTTP Verbs",
        difficulty: "Easy",
        q: "In a RESTful ASP.NET Core Web API, which HTTP status code and helper method best represent successfully creating a new resource on POST?",
        options: [
            "201 Created — CreatedAtAction(...)",
            "204 No Content — NoContent()",
            "400 Bad Request — BadRequest()",
            "302 Found — Redirect()"
        ],
        ans: 0,
        exp: "POST creation should return 201 Created with a Location header pointing to the newly created resource, which CreatedAtAction() produces automatically."
    },
    {
        id: "d12_02",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "Creating ASP.NET Web APIs & HTTP Verbs",
        difficulty: "Medium",
        q: "What is the key semantic difference between HTTP PUT and HTTP PATCH in a RESTful Web API?",
        options: [
            "PUT is only for deleting records",
            "PATCH always returns an HTML page",
            "PUT is not idempotent while PATCH must be read-only",
            "PUT replaces the entire resource representation; PATCH applies a partial update to specific fields"
        ],
        ans: 3,
        exp: "PUT is idempotent and sends the complete resource replacement, whereas PATCH transmits only the subset of fields being modified."
    },
    {
        id: "d12_03",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "CORS Configuration & Newtonsoft.Json",
        difficulty: "Hard",
        q: "In ASP.NET Core CORS policy configuration, what happens if you combine .AllowAnyOrigin() with .AllowCredentials()?",
        options: [
            "It grants unrestricted cookie access to all websites",
            "It automatically converts cookies to JWT tokens",
            "It forces HTTPS on localhost",
            "ASP.NET Core rejects the configuration with an exception because the CORS spec forbids wildcard origins with credentials"
        ],
        ans: 3,
        exp: "Security rules forbid Access-Control-Allow-Origin: * alongside Access-Control-Allow-Credentials: true. Specify explicit origins with .WithOrigins(\"http://localhost:5173\")."
    },
    {
        id: "d12_04",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "RESTful Service Integration with React Frontend",
        difficulty: "Easy",
        q: "Which React hook is most commonly used to trigger an initial GET fetch call to an ASP.NET Core Web API once when a component mounts?",
        options: [
            "useEffect(() => { ... }, [])",
            "useRef(() => { ... })",
            "useReducer([])",
            "useContext()"
        ],
        ans: 0,
        exp: "useEffect with an empty dependency array [] runs once after the initial render, making it standard for loading initial API data."
    },
    {
        id: "d12_05",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "RESTful Service Integration with React Frontend",
        difficulty: "Medium",
        q: "When sending a JSON payload with fetch() in React to an ASP.NET Core [FromBody] endpoint, which header MUST be included?",
        options: [
            "Accept-Language: json",
            "X-API-Format: body",
            "Content-Type: application/json",
            "Connection: json-stream"
        ],
        ans: 2,
        exp: "Without 'Content-Type: application/json', ASP.NET Core model binding rejects the request with HTTP 415 Unsupported Media Type."
    },
    {
        id: "d12_06",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "RESTful Service Integration with React Frontend",
        difficulty: "Medium",
        q: "If a developer needs Newtonsoft.Json serialization instead of System.Text.Json in ASP.NET Core Web API, which NuGet package and method are used?",
        options: [
            "System.Text.Json.Legacy with .UseLegacyJson()",
            "Microsoft.Json.Parser with .EnableJson()",
            "Newtonsoft.Core with .MapJson()",
            "Microsoft.AspNetCore.Mvc.NewtonsoftJson with builder.Services.AddControllers().AddNewtonsoftJson()"
        ],
        ans: 3,
        exp: "Installing Microsoft.AspNetCore.Mvc.NewtonsoftJson and chaining .AddNewtonsoftJson() replaces the default System.Text.Json formatters for MVC/API controllers."
    },
    {
        id: "d12_07",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "State Handling, Auth & Routing with React + Web API",
        difficulty: "Hard",
        q: "How does a React frontend typically attach a JWT access token when calling a protected [Authorize] ASP.NET Core Web API endpoint?",
        options: [
            "Via the HTTP header 'Authorization: Bearer <jwt>'",
            "By appending the raw database password to the URL",
            "Inside an HTML <meta> tag",
            "Via the 'Referer' HTTP header"
        ],
        ans: 0,
        exp: "Bearer token authentication transmits the JWT in the 'Authorization: Bearer <token>' header (or inside a secure HttpOnly cookie), which ASP.NET Core's JWT middleware validates."
    },
    {
        id: "d12_08",
        module: "dotnet",
        sessionId: "d12",
        topic: "Web APIs, CORS & React",
        subtopic: "State Handling, Auth & Routing with React + Web API",
        difficulty: "Hard",
        q: "When hosting a React SPA (using React Router) alongside an ASP.NET Core Web API, why is app.MapFallbackToFile(\"index.html\") configured?",
        options: [
            "To convert C# Razor views into JSX automatically",
            "To allow CORS preflight OPTIONS requests to skip HTTPS",
            "So deep-linked client routes (e.g., /orders/42) that don't match an API endpoint or static file return index.html for React Router to handle",
            "To redirect all 500 server errors to the login page"
        ],
        ans: 2,
        exp: "Without SPA fallback routing, refreshing the browser on a client-side route like /orders/42 causes the server to return 404 instead of serving the React app shell."
    }
]);
