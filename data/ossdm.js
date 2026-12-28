window.CCEE_QUESTIONS = (window.CCEE_QUESTIONS || []).concat([
  // ============================================================
  // o1: Introduction to Operating Systems (12 MCQs)
  // ============================================================
  {
    id: "o1_01",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Role, Functions, Types & Examples of OS",
    difficulty: "Easy",
    q: "Which statement best describes the primary role of an Operating System (OS)?",
    options: [
      "An intermediary between computer hardware and users/applications that manages system resources",
      "A compiler that converts high-level source code directly into bytecode",
      "A database engine responsible for storing relational tables",
      "A web server that serves static HTML pages over HTTP"
    ],
    ans: 0,
    exp: "An OS acts as a resource manager and intermediary between hardware and user programs, providing abstraction, scheduling, and hardware control."
  },
  {
    id: "o1_02",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Role, Functions, Types & Examples of OS",
    difficulty: "Easy",
    q: "Which type of Operating System guarantees deterministic response times within strict deadlines for critical tasks such as airbag deployment or flight control?",
    options: [
      "Batch Operating System",
      "Real-Time Operating System (RTOS)",
      "Time-Sharing Operating System",
      "Network Operating System"
    ],
    ans: 1,
    exp: "A Hard RTOS guarantees task completion within strict, predictable deadlines, making it essential for safety-critical embedded systems."
  },
  {
    id: "o1_03",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Role, Functions, Types & Examples of OS",
    difficulty: "Medium",
    q: "How does a Time-Sharing (Multitasking) OS differ from a traditional Batch OS?",
    options: [
      "Batch OS allows real-time interactive debugging by multiple users",
      "Time-Sharing OS executes only one job until power-off without interrupts",
      "Time-Sharing OS switches the CPU rapidly among active jobs using time slices to provide interactive response",
      "Batch OS requires virtual memory while Time-Sharing OS cannot use RAM"
    ],
    ans: 2,
    exp: "Time-sharing extends multiprogramming with frequent CPU switching (time quanta) so users can interact directly with each running program."
  },
  {
    id: "o1_04",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Role, Functions, Types & Examples of OS",
    difficulty: "Hard",
    q: "Which of the following pairs correctly matches a classic OS kernel architecture with a well-known example?",
    options: [
      "Monolithic kernel — QNX; Microkernel — MS-DOS",
      "Batch kernel — Android; Exokernel — Windows 95",
      "Microkernel — Linux 6.x; Monolithic kernel — Minix 3",
      "Monolithic kernel — Linux; Microkernel — QNX / Minix 3"
    ],
    ans: 3,
    exp: "Linux uses a modular monolithic kernel (core OS services in kernel space), whereas QNX and Minix 3 are classic microkernels running most services in user space."
  },
  {
    id: "o1_05",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "User Space vs Kernel Space/Mode",
    difficulty: "Easy",
    q: "Why do modern CPUs support dual-mode operation (User Mode and Kernel Mode)?",
    options: [
      "To protect the OS and hardware from faulty or malicious user programs executing privileged instructions",
      "To double the clock speed of the processor during gaming",
      "To allow JavaScript code to bypass browser sandboxing",
      "To eliminate the need for RAM in embedded devices"
    ],
    ans: 0,
    exp: "Dual-mode operation prevents user applications from directly accessing hardware or corrupting kernel memory by restricting privileged instructions to kernel mode."
  },
  {
    id: "o1_06",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "User Space vs Kernel Space/Mode",
    difficulty: "Medium",
    q: "Which hardware mechanism tracks whether the CPU is currently executing in User Mode or Kernel Mode?",
    options: [
      "Instruction Cache",
      "Mode bit inside the CPU status register (PSW)",
      "TLB dirty flag",
      "DMA controller counter"
    ],
    ans: 1,
    exp: "A dedicated mode bit in the Program Status Word (PSW)/processor status register distinguishes privileged kernel mode (commonly 0) from user mode (commonly 1)."
  },
  {
    id: "o1_07",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "User Space vs Kernel Space/Mode",
    difficulty: "Medium",
    q: "What happens if a program running in User Mode attempts to execute a privileged instruction such as disabling hardware interrupts or modifying page table base registers?",
    options: [
      "The CPU silently executes it with lower priority",
      "The instruction is postponed until the user logs out",
      "The hardware raises a trap/exception and transfers control to the OS, which typically terminates the offending process",
      "The program is automatically promoted to Kernel Mode permanently"
    ],
    ans: 2,
    exp: "Executing a privileged instruction in user mode triggers a hardware trap to the kernel as an illegal operation, protecting system stability and security."
  },
  {
    id: "o1_08",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "User Space vs Kernel Space/Mode",
    difficulty: "Hard",
    q: "In a typical 32-bit Linux virtual address space layout (3:1 split), how is the 4 GB virtual address space divided between User Space and Kernel Space?",
    options: [
      "2 GB User Space and 2 GB Kernel Space, where every process gets its own unrelated kernel copy",
      "1 GB User Space and 3 GB Kernel Space, with hardware I/O mapped only on reboot",
      "4 GB exclusively for User Space; Kernel runs without virtual memory",
      "3 GB User Space (0x00000000–0xBFFFFFFF) and 1 GB Kernel Space (0xC0000000–0xFFFFFFFF)"
    ],
    ans: 3,
    exp: "Classic 32-bit Linux uses a 3:1 split giving each process 3 GB of private user space and mapping the 1 GB kernel space into the upper region for fast syscall handling."
  },
  {
    id: "o1_09",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Interrupts and System Calls",
    difficulty: "Easy",
    q: "What is a System Call in an Operating System?",
    options: [
      "A programmatic interface allowing a user-space process to request a privileged service from the OS kernel",
      "A shell command used to reboot the computer from BIOS",
      "A hardware signal generated when a key is pressed on the keyboard",
      "A function call that stays strictly inside the CPU ALU cache"
    ],
    ans: 0,
    exp: "System calls (like read(), write(), fork(), open()) provide a controlled gateway from user space into kernel space to perform privileged operations."
  },
  {
    id: "o1_10",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Interrupts and System Calls",
    difficulty: "Medium",
    q: "How does a software interrupt (trap/exception) differ from a hardware interrupt?",
    options: [
      "Hardware interrupts are caused by C syntax errors; software interrupts come from disk motors",
      "A hardware interrupt originates asynchronously from external devices (e.g., timer, keyboard), while a trap is triggered synchronously by an executing instruction (e.g., division by zero or syscall)",
      "Software interrupts never save CPU registers",
      "Hardware interrupts are handled exclusively in User Space"
    ],
    ans: 1,
    exp: "Hardware interrupts are asynchronous external signals, whereas traps/exceptions are synchronous events caused by the currently executing program instruction."
  },
  {
    id: "o1_11",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Interrupts and System Calls",
    difficulty: "Medium",
    q: "What is the role of the Interrupt Vector Table (IVT) / Interrupt Descriptor Table (IDT)?",
    options: [
      "It queues user print jobs before sending them to the spooler",
      "It tracks disk free blocks for ext4 filesystems",
      "It maps each interrupt number to the memory address of its corresponding Interrupt Service Routine (ISR)",
      "It stores environment variables for Bash shells"
    ],
    ans: 2,
    exp: "When an interrupt occurs, the CPU uses the interrupt number to index into the IVT/IDT and jump directly to the appropriate ISR handler in kernel space."
  },
  {
    id: "o1_12",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Interrupts and System Calls",
    difficulty: "Hard",
    q: "Why do most C programs invoke library functions like printf() instead of directly issuing raw system call instructions?",
    options: [
      "Because Linux kernels forbid C programs from making system calls",
      "Because raw system calls cannot write characters to the terminal",
      "Because printf() runs in kernel mode without ever crossing into user space",
      "C standard library wrappers ensure portability, provide user-space buffering to minimize expensive kernel transitions, and place syscall arguments in the correct ABI registers"
    ],
    ans: 3,
    exp: "libc wrappers abstract architecture-specific trap instructions and reduce mode-switch overhead via buffering (e.g., printf() batches writes before invoking write())."
  },

  // ============================================================
  // o2: Linux & Shell Programming (12 MCQs)
  // ============================================================
  {
    id: "o2",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Linux File System, Basic Commands, Redirection & Pipe",
    difficulty: "Easy",
    q: "Which Linux operator redirects standard output (stdout) and APPENDS it to a file without overwriting existing content?",
    options: [
      ">>",
      ">",
      "|",
      "<"
    ],
    ans: 0,
    exp: ">> appends stdout to the target file, whereas > truncates/overwrites it, < redirects stdin, and | pipes stdout to another command's stdin."
  },
  {
    id: "o2_01",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Linux File System, Basic Commands, Redirection & Pipe",
    difficulty: "Easy",
    q: "According to the Linux Filesystem Hierarchy Standard (FHS), which directory stores system-wide configuration files?",
    options: [
      "/bin",
      "/etc",
      "/tmp",
      "/dev"
    ],
    ans: 1,
    exp: "/etc contains host-specific system configuration files (e.g., passwd, hosts, fstab), while /dev holds device files and /tmp holds temporary files."
  },
  {
    id: "o2_02",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Linux File System, Basic Commands, Redirection & Pipe",
    difficulty: "Medium",
    q: "What does the Linux shell command `cmd > out.txt 2>&1` accomplish?",
    options: [
      "Runs cmd twice and compares both outputs in out.txt",
      "Redirects only stderr to out.txt and discards stdout",
      "Redirects stdout to out.txt and then redirects stderr (fd 2) to the same destination as stdout (fd 1)",
      "Appends stderr to the beginning of out.txt"
    ],
    ans: 2,
    exp: "File descriptor 1 is stdout and 2 is stderr; `2>&1` merges stderr into stdout so both streams go to `out.txt`."
  },
  {
    id: "o1",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "File Permissions (chmod, chown, ACL) & PS1/PS2",
    difficulty: "Easy",
    q: "What is the numeric (octal) representation of Linux file permission 'rwxr-xr--'?",
    options: [
      "755",
      "644",
      "744",
      "754"
    ],
    ans: 3,
    exp: "r=4, w=2, x=1: owner rwx = 7, group r-x = 5, others r-- = 4, giving octal 754."
  },
  {
    id: "o16",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "File Permissions (chmod, chown, ACL) & PS1/PS2",
    difficulty: "Medium",
    q: "Which Linux command changes the ownership of a file to user 'alice' and group 'dev'?",
    options: [
      "chown alice:dev file.txt",
      "chmod alice:dev file.txt",
      "chgrp alice file.txt",
      "ls -l alice:dev file.txt"
    ],
    ans: 0,
    exp: "chown user:group file changes both owner and group ownership, whereas chmod changes permission bits and chgrp changes only the group."
  },
  {
    id: "o2_03",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "File Permissions (chmod, chown, ACL) & PS1/PS2",
    difficulty: "Hard",
    q: "Which command grants read/write (`rw`) ACL permission to a specific user 'bob' on `report.txt` without changing the file's owner or group, and what does the `PS2` variable control?",
    options: [
      "chmod u+bob=rw report.txt; PS2 sets the primary login prompt",
      "setfacl -m u:bob:rw report.txt; PS2 defines the secondary continuation prompt shown for incomplete multiline commands",
      "getfacl -m u:bob:rw report.txt; PS2 sets the root password timeout",
      "chown +bob report.txt; PS2 sets the script exit code"
    ],
    ans: 1,
    exp: "`setfacl -m u:bob:rw file` modifies fine-grained POSIX ACL entries, and `PS2` (default `> `) is displayed when the shell awaits completion of a multiline command."
  },
  {
    id: "o3",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Shell Variables, Wildcards, Meta characters, Command line args",
    difficulty: "Medium",
    q: "In Bash shell scripting, what does the special variable '$?' hold?",
    options: [
      "The process ID of the current shell",
      "The number of command-line arguments",
      "The exit status of the last executed foreground command (0 = success)",
      "The script filename"
    ],
    ans: 2,
    exp: "$? stores the exit code of the most recently completed foreground command, where 0 indicates success and non-zero indicates an error."
  },
  {
    id: "o2_04",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Shell Variables, Wildcards, Meta characters, Command line args",
    difficulty: "Easy",
    q: "In a Bash script, which positional/special parameter expands to the total number of command-line arguments passed to the script (excluding the script name `$0`)?",
    options: [
      "$*",
      "$$",
      "$!",
      "$#"
    ],
    ans: 3,
    exp: "$# gives the count of positional arguments ($1, $2, ...), whereas $$ is the current shell PID and $! is the PID of the last background process."
  },
  {
    id: "o2_05",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Shell Variables, Wildcards, Meta characters, Command line args",
    difficulty: "Medium",
    q: "What is the key difference between single quotes (`'...'`) and double quotes (`\"...\"`) in Bash?",
    options: [
      "Single quotes suppress all variable and command expansion (literal text), while double quotes allow `$var` and `$(cmd)` expansion while preventing word splitting",
      "Double quotes treat every character literally, while single quotes expand `$var`",
      "Single quotes can only enclose integers",
      "They behave identically in POSIX shells"
    ],
    ans: 0,
    exp: "Single quotes preserve literal strings completely; double quotes still interpolate `$variables`, command substitutions, and certain backslash escapes."
  },
  {
    id: "o2_06",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Decision Loops (if-else, case, while, until, for) & Regex",
    difficulty: "Medium",
    q: "In Bash scripting, how does an `until` loop differ from a `while` loop?",
    options: [
      "`until` always runs zero times regardless of the condition",
      "`until` continues executing as long as its test condition evaluates to false (non-zero), whereas `while` loops as long as it is true (zero)",
      "`until` can only iterate over arrays, whereas `while` reads files",
      "`until` runs in a subshell while `while` runs in kernel mode"
    ],
    ans: 1,
    exp: "`until [ cond ]` repeats until `cond` succeeds (exit status 0); `while [ cond ]` repeats while `cond` succeeds."
  },
  {
    id: "o2_07",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Decision Loops (if-else, case, while, until, for) & Regex",
    difficulty: "Hard",
    q: "Which `grep` command with an extended regular expression matches lines starting with 'ERROR' and ending with a 3-digit numeric code?",
    options: [
      "grep 'ERROR*[0-9]' app.log",
      "grep -F '^ERROR[0-9]{3}$' app.log",
      "grep -E '^ERROR.*[0-9]{3}$' app.log",
      "grep -v 'ERROR[0-9]{3}' app.log"
    ],
    ans: 2,
    exp: "`-E` enables extended regex (for unescaped `{3}` quantifier), `^` anchors the start of the line, `.*` matches intermediate chars, and `[0-9]{3}$` matches three trailing digits."
  },
  {
    id: "o2_08",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Decision Loops (if-else, case, while, until, for) & Regex",
    difficulty: "Hard",
    q: "In a Bash `case ... esac` statement, which delimiter must terminate each pattern branch so execution does not fall through as a syntax error?",
    options: [
      "break",
      "end",
      "fi",
      ";;"
    ],
    ans: 3,
    exp: "Each standard Bash `case` branch ends with a double semicolon `;;` to prevent falling through and terminate the clause cleanly."
  },

  // ============================================================
  // o3: Processes & CPU Scheduling (12 MCQs)
  // ============================================================
  {
    id: "o4",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Process vs Thread & Process Life Cycle",
    difficulty: "Easy",
    q: "Which of the following is shared among all threads belonging to the same process?",
    options: [
      "Code, Data, Heap memory section, and open file descriptors",
      "Program Counter (PC)",
      "CPU Registers",
      "Call Stack"
    ],
    ans: 0,
    exp: "Threads share the process's address space (code, data, heap) and open files, while each thread keeps its own stack, registers, and program counter."
  },
  {
    id: "o3_01",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Process vs Thread & Process Life Cycle",
    difficulty: "Medium",
    q: "In the 5-state process life cycle, a running process that issues a blocking disk read request transitions to which state?",
    options: [
      "Ready",
      "Waiting (Blocked)",
      "Terminated",
      "New"
    ],
    ans: 1,
    exp: "When a running process waits for I/O or an event, it transitions to Waiting/Blocked; once the I/O completes, it moves to the Ready queue."
  },
  {
    id: "o3_02",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Preemptive vs Non-Preemptive Schedulers",
    difficulty: "Easy",
    q: "What distinguishes a Preemptive CPU scheduler from a Non-Preemptive scheduler?",
    options: [
      "Non-preemptive schedulers require multiple CPU cores",
      "Preemptive schedulers never use a Ready queue",
      "A preemptive scheduler can interrupt a running process and reclaim the CPU (e.g., on timer expiry or higher-priority arrival)",
      "Non-preemptive schedulers are exclusively used in Round Robin"
    ],
    ans: 2,
    exp: "Preemptive schedulers can forcibly suspend a running process to improve responsiveness, while non-preemptive schedulers let a process keep the CPU until it blocks or terminates."
  },
  {
    id: "o3_03",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Preemptive vs Non-Preemptive Schedulers",
    difficulty: "Medium",
    q: "Which OS scheduler controls the degree of multiprogramming by admitting jobs from secondary storage (disk) into main memory?",
    options: [
      "Short-Term Scheduler (CPU Scheduler)",
      "Interrupt Dispatcher",
      "TLB Manager",
      "Long-Term Scheduler (Job Scheduler)"
    ],
    ans: 3,
    exp: "The Long-Term Scheduler selects processes from the job pool on disk and loads them into memory, directly controlling the degree of multiprogramming."
  },
  {
    id: "o7",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Algorithms: FCFS, SJF, Priority, Round Robin",
    difficulty: "Hard",
    q: "Which CPU scheduling algorithm is mathematically optimal for minimizing average waiting time?",
    options: [
      "Shortest Job First (SJF) / SRTF",
      "First-Come, First-Served (FCFS)",
      "Round Robin (RR)",
      "Static Priority Scheduling"
    ],
    ans: 0,
    exp: "SJF (and its preemptive form, Shortest Remaining Time First) yields the minimum possible average waiting time for a given set of processes, though long jobs may starve."
  },
  {
    id: "o3_04",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Algorithms: FCFS, SJF, Priority, Round Robin",
    difficulty: "Easy",
    q: "Which phenomenon occurs in FCFS scheduling when short processes get stuck waiting behind one very long CPU-bound process?",
    options: [
      "Thrashing",
      "Convoy Effect",
      "Belady's Anomaly",
      "External Fragmentation"
    ],
    ans: 1,
    exp: "The Convoy Effect happens in non-preemptive FCFS when many short processes wait behind a long CPU-bound job, severely hurting average waiting time and I/O utilization."
  },
  {
    id: "o3_05",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Algorithms: FCFS, SJF, Priority, Round Robin",
    difficulty: "Medium",
    q: "In Round Robin (RR) CPU scheduling, what happens if the time quantum is chosen to be extremely large (approaching infinity)?",
    options: [
      "Average waiting time becomes strictly zero",
      "Context switch overhead overwhelms the CPU",
      "Round Robin degenerates into FCFS scheduling",
      "Processes execute in reverse arrival order"
    ],
    ans: 2,
    exp: "If the time quantum exceeds every process's CPU burst, each process runs to completion in a single turn, making RR behave identically to FCFS."
  },
  {
    id: "o8",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Belady's Anomaly",
    difficulty: "Hard",
    q: "What is 'Belady's Anomaly'?",
    options: [
      "A deadlock triggered by circular priority inversion",
      "A condition where increasing CPU cores reduces throughput linearly",
      "A bug in Linux fork() causing zombie leaks",
      "A counterintuitive phenomenon in FIFO page replacement where allocating MORE physical page frames INCREASES the number of page faults"
    ],
    ans: 3,
    exp: "FIFO is not a stack algorithm, so increasing allocated memory frames can paradoxically produce more page faults (Belady's anomaly), unlike LRU or Optimal."
  },
  {
    id: "o3_06",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Belady's Anomaly",
    difficulty: "Hard",
    q: "Why do LRU (Least Recently Used) and Optimal page replacement algorithms NEVER suffer from Belady's Anomaly?",
    options: [
      "They satisfy the stack (inclusion) property: the set of pages held in n frames is always a subset of the pages held in n+1 frames",
      "They disable virtual memory when RAM fills up",
      "They only replace read-only code pages",
      "They always keep pages sorted by PID"
    ],
    ans: 0,
    exp: "Stack algorithms satisfy the inclusion property, guaranteeing that adding more frames can never increase page faults."
  },
  {
    id: "o5",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "fork(), waitpid(), exec(), Orphan & Zombie Processes",
    difficulty: "Medium",
    q: "What does the `fork()` system call return to the CHILD process upon successful creation?",
    options: [
      "The child's positive PID",
      "0",
      "-1",
      "The parent's PID"
    ],
    ans: 1,
    exp: "fork() returns 0 to the newly created child process, the child's positive PID to the parent, and -1 to the parent on failure."
  },
  {
    id: "o6",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "fork(), waitpid(), exec(), Orphan & Zombie Processes",
    difficulty: "Medium",
    q: "What is a 'Zombie' (defunct) process in Linux/Unix?",
    options: [
      "A process whose parent terminated before it",
      "A process consuming 100% CPU in an infinite loop",
      "A process that has terminated execution but retains an entry in the process table waiting for its parent to reap its exit status via wait()/waitpid()",
      "A paused background daemon waiting for SIGCONT"
    ],
    ans: 2,
    exp: "A zombie has exited, yet its PCB entry remains until the parent calls wait()/waitpid(). In contrast, an orphan process is still running after its parent dies and is adopted by init/systemd."
  },
  {
    id: "o3_07",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "fork(), waitpid(), exec(), Orphan & Zombie Processes",
    difficulty: "Easy",
    q: "What does a successful call to an `exec()` family function (e.g., `execvp()`) do to the calling process?",
    options: [
      "Creates a duplicate child process running in parallel",
      "Suspends the process until the parent exits",
      "Converts the process into a zombie without freeing memory",
      "Replaces the current process image (code, data, stack, heap) with a new program while keeping the same PID"
    ],
    ans: 3,
    exp: "exec() overlays the calling process's address space with a new executable and does not return on success, keeping the same PID."
  },

  // ============================================================
  // o4: Memory Management (12 MCQs)
  // ============================================================
  {
    id: "o9",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Continuous/Dynamic Allocation: First Fit, Best Fit, Worst Fit",
    difficulty: "Easy",
    q: "Which contiguous memory allocation strategy allocates the smallest free hole that is large enough for the requesting process?",
    options: [
      "Best Fit",
      "First Fit",
      "Worst Fit",
      "Next Fit"
    ],
    ans: 0,
    exp: "Best Fit scans the free list for the smallest sufficient block, minimizing immediate wasted space but often leaving tiny unusable fragments."
  },
  {
    id: "o4_01",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Continuous/Dynamic Allocation: First Fit, Best Fit, Worst Fit",
    difficulty: "Easy",
    q: "Which dynamic memory allocation strategy assigns a process to the largest available free hole?",
    options: [
      "First Fit",
      "Worst Fit",
      "Best Fit",
      "Buddy Fit"
    ],
    ans: 1,
    exp: "Worst Fit allocates the largest hole hoping the leftover fragment will still be large enough to serve future processes."
  },
  {
    id: "o4_02",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Continuous/Dynamic Allocation: First Fit, Best Fit, Worst Fit",
    difficulty: "Medium",
    q: "Suppose free memory holes (in KB) are `[100, 500, 200, 300, 600]` in order. Where does a `212 KB` process get placed under First Fit?",
    options: [
      "300 KB hole",
      "600 KB hole",
      "500 KB hole",
      "200 KB hole"
    ],
    ans: 2,
    exp: "First Fit stops at the first hole large enough (>= 212 KB). 100 KB is too small, so it allocates the 500 KB hole immediately."
  },
  {
    id: "o11",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Internal/External Fragmentation & Compaction",
    difficulty: "Medium",
    q: "Paging eliminates External Fragmentation, but which memory wastage problem can it still suffer from?",
    options: [
      "Segment table overflow",
      "Thrashing only",
      "Heap buffer underflow",
      "Internal Fragmentation (unused bytes inside the last allocated frame)"
    ],
    ans: 3,
    exp: "Because frames are fixed-size blocks, the final frame allocated to a process is rarely filled completely, causing internal fragmentation."
  },
  {
    id: "o4_03",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Internal/External Fragmentation & Compaction",
    difficulty: "Easy",
    q: "What is the purpose of Memory Compaction?",
    options: [
      "To shuffle allocated memory blocks together so all small free holes merge into one large contiguous block, solving external fragmentation",
      "To zip unused files on an SSD automatically",
      "To shrink CPU cache lines from 64 bytes to 32 bytes",
      "To eliminate internal fragmentation inside fixed-size page frames"
    ],
    ans: 0,
    exp: "Compaction relocates running processes in RAM to combine scattered free holes, eliminating external fragmentation (requires dynamic relocation hardware)."
  },
  {
    id: "o4_04",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Segmentation & Segmentation Table",
    difficulty: "Medium",
    q: "What two values are stored in each entry of a Segmentation Table?",
    options: [
      "Frame number and Dirty bit",
      "Base (starting physical address) and Limit (length of the segment)",
      "Virtual PID and Priority level",
      "Disk sector and Inode number"
    ],
    ans: 1,
    exp: "Each segment entry holds Base and Limit; if offset >= Limit, the hardware traps with a segmentation fault; otherwise physical address = Base + offset."
  },
  {
    id: "o4_05",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Segmentation & Segmentation Table",
    difficulty: "Hard",
    q: "Given a Segment Table entry with Base = 1200 and Limit = 400, what happens when a process references logical address `(segment, offset = 450)`?",
    options: [
      "Physical address is 1650",
      "Physical address wraps around to 1250",
      "A hardware addressing error (trap / segmentation fault) is generated because offset >= Limit",
      "The OS doubles the Limit to 800 automatically"
    ],
    ans: 2,
    exp: "Valid offsets must satisfy `0 <= offset < Limit` (0 to 399). Offset 450 exceeds Limit 400, triggering a protection trap."
  },
  {
    id: "o10",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Paging, Page Table, TLB (Translation Lookaside Buffer)",
    difficulty: "Medium",
    q: "What is the primary purpose of the TLB (Translation Lookaside Buffer)?",
    options: [
      "Store swapped-out pages on the hard disk",
      "Prevent circular wait deadlocks between threads",
      "Compress kernel executables on boot",
      "Act as a high-speed associative cache storing recent virtual-to-physical page table translations"
    ],
    ans: 3,
    exp: "The TLB caches recent page-to-frame mappings in fast hardware memory so address translation usually avoids an extra RAM lookup to the page table."
  },
  {
    id: "o4_06",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Paging, Page Table, TLB (Translation Lookaside Buffer)",
    difficulty: "Easy",
    q: "In a paging system with a page size of 4 KB (4096 bytes), how many bits are required for the page offset?",
    options: [
      "12 bits",
      "10 bits",
      "8 bits",
      "16 bits"
    ],
    ans: 0,
    exp: "Since 4 KB = 4096 = 2^12 bytes, exactly 12 bits are needed to address every byte within a page."
  },
  {
    id: "o4_07",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Paging, Page Table, TLB (Translation Lookaside Buffer)",
    difficulty: "Hard",
    q: "If TLB lookup time is 10 ns, main memory access time is 100 ns, and the TLB hit ratio is 90%, what is the Effective Memory Access Time (EMAT) for a single-level page table?",
    options: [
      "110 ns",
      "120 ns",
      "190 ns",
      "210 ns"
    ],
    ans: 1,
    exp: "EMAT = 0.90 × (10 + 100) + 0.10 × (10 + 100 + 100) = 99 + 21 = 120 ns (a TLB miss requires one RAM read for the page table and one for the data)."
  },
  {
    id: "o12",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Dirty Bit, Shared Pages & Reentrant Code",
    difficulty: "Hard",
    q: "What does the 'Dirty Bit' (Modify Bit) in a page table entry indicate?",
    options: [
      "The page contains corrupted memory cells",
      "The page is locked permanently in L1 cache",
      "The page has been modified since it was loaded from disk and must be written back on eviction",
      "The page belongs to the kernel bootloader"
    ],
    ans: 2,
    exp: "When evicting a page with dirty bit = 1, the OS must write its changes back to backing store; if 0, the frame can simply be discarded and reused."
  },
  {
    id: "o4_08",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Dirty Bit, Shared Pages & Reentrant Code",
    difficulty: "Medium",
    q: "Why must code be 'reentrant' (pure code) in order to be safely shared among multiple processes via shared pages?",
    options: [
      "So it can skip the CPU scheduler completely",
      "Because reentrant code runs only in BIOS mode",
      "Because reentrant code consumes zero RAM frames",
      "Because it never modifies itself during execution, ensuring all processes executing the same copy remain isolated from each other's data"
    ],
    ans: 3,
    exp: "Reentrant (pure) code is read-only and stores no mutable state inside its instruction pages, allowing many processes to map the exact same physical code frames safely."
  },

  // ============================================================
  // o5: Virtual Memory & Deadlock (12 MCQs)
  // ============================================================
  {
    id: "o5_01",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Demand Paging, Page Faults & Page Replacement Algorithms",
    difficulty: "Easy",
    q: "In Demand Paging, when does a Page Fault occur?",
    options: [
      "When a process references a valid virtual page whose valid-invalid bit is 'invalid' because it is not currently loaded in physical RAM",
      "Whenever a process divides a number by zero",
      "When the CPU cache line hits in L1 memory",
      "When a hard disk exceeds 90% storage capacity"
    ],
    ans: 0,
    exp: "A page fault is a trap triggered when the CPU accesses a page marked non-resident in the page table, prompting the OS to fetch it from backing store into RAM."
  },
  {
    id: "o5_02",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Demand Paging, Page Faults & Page Replacement Algorithms",
    difficulty: "Medium",
    q: "Which page replacement algorithm evicts the page that will NOT be used for the longest period of time in the future (serving as the theoretical benchmark)?",
    options: [
      "FIFO (First-In, First-Out)",
      "Optimal (Belady's MIN) Algorithm",
      "Second-Chance (Clock) Algorithm",
      "Random Replacement"
    ],
    ans: 1,
    exp: "The Optimal algorithm achieves the lowest possible page-fault rate, though it cannot be implemented in practice without knowing future references."
  },
  {
    id: "o5_03",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Demand Paging, Page Faults & Page Replacement Algorithms",
    difficulty: "Hard",
    q: "What is 'Thrashing' in a virtual memory system?",
    options: [
      "Fragmentation caused by deleting small files rapidly",
      "A race condition between two threads modifying a mutex",
      "Excessive paging activity where the OS spends more time swapping pages in/out than executing instructions, causing CPU utilization to collapse",
      "Hardware overheating caused by TLB misses"
    ],
    ans: 2,
    exp: "Thrashing occurs when active processes lack enough frames to hold their working sets, causing continuous page faults and severe throughput collapse."
  },
  {
    id: "o13",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock: 4 Necessary Conditions, Prevention & Avoidance",
    difficulty: "Easy",
    q: "Which of the following is NOT one of Coffman's 4 necessary conditions for Deadlock?",
    options: [
      "Mutual Exclusion",
      "Hold and Wait",
      "No Preemption",
      "Starvation"
    ],
    ans: 3,
    exp: "Deadlock requires all four Coffman conditions: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Starvation is a distinct liveness issue."
  },
  {
    id: "o15",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock: 4 Necessary Conditions, Prevention & Avoidance",
    difficulty: "Hard",
    q: "Which well-known deadlock avoidance algorithm checks whether granting a resource request leaves the system in a 'Safe State'?",
    options: [
      "Banker's Algorithm",
      "Dijkstra's Shortest Path Algorithm",
      "Peterson's Algorithm",
      "LRU Algorithm"
    ],
    ans: 0,
    exp: "Banker's Algorithm simulates allocating requested resources and runs a safety check to ensure a safe completion sequence still exists for all processes."
  },
  {
    id: "o5_04",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock: 4 Necessary Conditions, Prevention & Avoidance",
    difficulty: "Medium",
    q: "How does imposing a strict global ordering (numbering) on all resource types prevent deadlock?",
    options: [
      "It eliminates Mutual Exclusion for printers",
      "It breaks the Circular Wait condition because processes may only request resources in strictly increasing order",
      "It allows processes to preempt any CPU register",
      "It converts every counting semaphore into a spinlock"
    ],
    ans: 1,
    exp: "If every process acquires resources in ascending numerical order, a cycle in the resource allocation wait-for graph becomes mathematically impossible."
  },
  {
    id: "o5_05",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock: 4 Necessary Conditions, Prevention & Avoidance",
    difficulty: "Medium",
    q: "In a Resource Allocation Graph (RAG) where every resource type has ONLY a SINGLE instance, what does a cycle imply?",
    options: [
      "No deadlock can ever occur",
      "The system is guaranteed to be in a safe state",
      "A cycle is both a necessary and sufficient condition for deadlock",
      "Thrashing is imminent"
    ],
    ans: 2,
    exp: "For single-instance resources, a cycle strictly proves deadlock. For multi-instance resources, a cycle is necessary but not sufficient."
  },
  {
    id: "o14",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Semaphores, Mutex, Producer-Consumer Problem",
    difficulty: "Medium",
    q: "What is the key difference between a Mutex and a Counting Semaphore?",
    options: [
      "Mutex works only for disk I/O; Semaphore works only for CPU scheduling",
      "Semaphores cannot ever lead to deadlocks",
      "They are identical primitives with different names",
      "A Mutex provides binary locking with ownership (only the locking thread unlocks it); a Semaphore uses a counter for signaling/resource pools"
    ],
    ans: 3,
    exp: "A Mutex enforces ownership semantics so only the thread holding the lock can release it, whereas any thread can signal()/post() a counting semaphore."
  },
  {
    id: "o5_06",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Semaphores, Mutex, Producer-Consumer Problem",
    difficulty: "Easy",
    q: "In the classic bounded-buffer Producer-Consumer problem with buffer size `N`, what are the correct initial values for semaphores `mutex`, `empty`, and `full`?",
    options: [
      "mutex = 1, empty = N, full = 0",
      "mutex = 0, empty = 0, full = N",
      "mutex = N, empty = 1, full = 1",
      "mutex = 1, empty = 0, full = N"
    ],
    ans: 0,
    exp: "Initially 1 thread can enter the critical section (mutex=1), all N buffer slots are free (empty=N), and 0 slots contain items (full=0)."
  },
  {
    id: "o5_07",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Semaphores, Mutex, Producer-Consumer Problem",
    difficulty: "Hard",
    q: "In the Producer code of the bounded-buffer problem, what happens if a developer swaps `wait(empty); wait(mutex);` to `wait(mutex); wait(empty);`?",
    options: [
      "Buffer throughput doubles safely",
      "Deadlock occurs if the producer acquires `mutex` when the buffer is full and blocks on `empty`, preventing the consumer from acquiring `mutex` to drain a slot",
      "The consumer overwrites uninitialized slots silently",
      "Nothing changes because wait() operations commute"
    ],
    ans: 1,
    exp: "Holding `mutex` while sleeping on `empty` blocks the consumer from entering the critical section to free a slot, creating a classic deadlock."
  },
  {
    id: "o5_08",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock vs Starvation",
    difficulty: "Easy",
    q: "What is the fundamental difference between Deadlock and Starvation?",
    options: [
      "Deadlock only occurs in single-threaded programs",
      "Starvation immediately crashes the OS kernel with a panic",
      "In Deadlock, blocked processes wait indefinitely on each other making zero progress; in Starvation, a runnable process is perpetually postponed while other processes keep making progress",
      "Deadlock affects only disk space; Starvation affects only RAM"
    ],
    ans: 2,
    exp: "Deadlock halts a cycle of processes waiting on each other's resources, whereas starvation unfairly denies CPU/resources to a lower-priority process while higher-priority ones progress."
  },
  {
    id: "o5_09",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock vs Starvation",
    difficulty: "Medium",
    q: "Which technique is commonly used in Priority Scheduling to prevent Starvation?",
    options: [
      "Disabling hardware interrupts permanently",
      "Removing the Ready queue entirely",
      "Switching from paging to segmentation",
      "Aging (gradually increasing the priority of processes that wait in the system for a long time)"
    ],
    ans: 3,
    exp: "Aging prevents indefinite postponement by incrementally boosting a waiting process's priority until it eventually gets scheduled."
  },

  // ============================================================
  // s1: Git & GitHub (12 MCQs)
  // ============================================================
  {
    id: "s1",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Working Directory, Staging Area, Local Repo",
    difficulty: "Easy",
    q: "Which Git command moves modified files from the Working Directory to the Staging Area (Index)?",
    options: [
      "git add",
      "git commit",
      "git push",
      "git init"
    ],
    ans: 0,
    exp: "git add snapshots changes from the working directory into the staging area so they will be included in the next commit."
  },
  {
    id: "s1_01",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Working Directory, Staging Area, Local Repo",
    difficulty: "Medium",
    q: "In Git's three-tree architecture, which command shows line-by-line differences between the Staging Area (Index) and the last commit (HEAD)?",
    options: [
      "git diff",
      "git diff --staged",
      "git log --stat",
      "git status -b"
    ],
    ans: 1,
    exp: "`git diff` compares working tree vs staging area, whereas `git diff --staged` (or `--cached`) compares staging area vs HEAD."
  },
  {
    id: "s1_02",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Working Directory, Staging Area, Local Repo",
    difficulty: "Hard",
    q: "What does `git reset --soft HEAD~1` do when undoing the most recent commit?",
    options: [
      "Deletes the commit and permanently wipes all modified files from disk",
      "Moves HEAD back one commit and unstages the changes into the working directory",
      "Moves HEAD back one commit while keeping the undone commit's changes in the Staging Area (Index)",
      "Reverts the commit by pushing a force-deleted branch to GitHub"
    ],
    ans: 2,
    exp: "`--soft` moves only the HEAD branch pointer back while leaving both the index (staging area) and working directory untouched."
  },
  {
    id: "s1_03",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "git init, add, commit, status, log",
    difficulty: "Easy",
    q: "What hidden directory does `git init` create in a project root to store repository metadata, objects, and commit history?",
    options: [
      ".github/",
      ".gitignore/",
      ".gitkeep/",
      ".git/"
    ],
    ans: 3,
    exp: "`git init` initializes the `.git/` directory containing objects, refs, HEAD, config, and hooks for the local repository."
  },
  {
    id: "s1_04",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "git init, add, commit, status, log",
    difficulty: "Easy",
    q: "Which `git log` option displays each commit concisely on a single line with its abbreviated hash and message?",
    options: [
      "git log --oneline",
      "git log --compact",
      "git log --single",
      "git log --tiny"
    ],
    ans: 0,
    exp: "`git log --oneline` compresses each commit to a short SHA-1 hash and subject line, often paired with `--graph --decorate`."
  },
  {
    id: "s1_05",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "git init, add, commit, status, log",
    difficulty: "Medium",
    q: "What does `git commit -a -m \"msg\"` do regarding untracked files?",
    options: [
      "It automatically stages and commits all untracked files too",
      "It stages and commits modifications/deletions to already-tracked files only; untracked files are ignored",
      "It creates a new branch named 'msg'",
      "It commits directly to GitHub without needing git push"
    ],
    ans: 1,
    exp: "The `-a` flag auto-stages tracked files that were modified or deleted, but never adds brand-new untracked files."
  },
  {
    id: "s1_06",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Branching, Merging & Conflict Resolution",
    difficulty: "Easy",
    q: "Which Git command creates a new branch called `feature-auth` and immediately switches HEAD to it?",
    options: [
      "git branch feature-auth",
      "git merge feature-auth",
      "git switch -c feature-auth",
      "git init feature-auth"
    ],
    ans: 2,
    exp: "`git switch -c feature-auth` (or legacy `git checkout -b feature-auth`) creates and switches to the new branch in one step."
  },
  {
    id: "s1_07",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Branching, Merging & Conflict Resolution",
    difficulty: "Medium",
    q: "When does Git perform a 'Fast-Forward' merge?",
    options: [
      "Whenever a merge conflict occurs on README.md",
      "Only when merging with `--squash`",
      "When two branches modify the exact same lines simultaneously",
      "When the target branch has no new commits since the feature branch diverged, so Git simply advances the branch pointer forward"
    ],
    ans: 3,
    exp: "If the current branch is a direct ancestor of the branch being merged, Git moves the pointer forward without creating an extra merge commit."
  },
  {
    id: "s1_08",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Branching, Merging & Conflict Resolution",
    difficulty: "Hard",
    q: "After encountering a merge conflict marked by `<<<<<<<`, `=======`, and `>>>>>>>`, what are the exact final steps to complete the merge?",
    options: [
      "Edit the conflicted files to keep desired code, remove the conflict markers, run `git add <file>`, and run `git commit`",
      "Delete the `.git/` folder and re-run `git init`",
      "Run `git push --force` immediately without editing the files",
      "Run `git branch -d main` and re-clone the repository"
    ],
    ans: 0,
    exp: "Resolving a merge conflict requires manually fixing the content and removing markers, staging the resolved files via `git add`, and finalizing with `git commit`."
  },
  {
    id: "s2",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "GitHub: clone, push, pull",
    difficulty: "Medium",
    q: "What does `git pull` actually execute under the hood?",
    options: [
      "git add + git commit",
      "git fetch + git merge (or rebase if configured)",
      "git clone + git push",
      "git reset + git checkout"
    ],
    ans: 1,
    exp: "`git pull` downloads remote commits (`git fetch`) and integrates them into the current local branch (`git merge` by default)."
  },
  {
    id: "s1_09",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "GitHub: clone, push, pull",
    difficulty: "Medium",
    q: "What is the key difference between `git fetch` and `git pull`?",
    options: [
      "`git fetch` deletes local uncommitted changes; `git pull` saves them",
      "`git fetch` uploads commits to GitHub; `git pull` downloads them",
      "`git fetch` downloads remote commits/refs without altering your local working branch, whereas `git pull` also merges/integrates them",
      "There is no difference; they are exact aliases"
    ],
    ans: 2,
    exp: "`git fetch` safely updates remote-tracking branches (like `origin/main`) so you can inspect changes before deciding to merge."
  },
  {
    id: "s1_10",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "GitHub: clone, push, pull",
    difficulty: "Hard",
    q: "What does the `-u` flag do in `git push -u origin main`?",
    options: [
      "Unlocks read-only GitHub repositories",
      "Undoes the last push from GitHub",
      "Uploads only untracked files to origin",
      "Sets `origin/main` as the upstream tracking branch so future pushes/pulls can omit the remote and branch names"
    ],
    ans: 3,
    exp: "`-u` (`--set-upstream`) links the local branch to the remote branch, allowing shorthand `git push` and `git pull` thereafter."
  },

  // ============================================================
  // s2: Software Engineering & UML (12 MCQs)
  // ============================================================
  {
    id: "s2_01",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "SDLC Models & Requirements Engineering",
    difficulty: "Easy",
    q: "Which SDLC model explicitly incorporates a dedicated Risk Analysis quadrant in every iteration?",
    options: [
      "Spiral Model",
      "Waterfall Model",
      "Big Bang Model",
      "Code-and-Fix Model"
    ],
    ans: 0,
    exp: "Boehm's Spiral Model combines iterative prototyping with systematic risk assessment in each loop, making it suitable for large, high-risk projects."
  },
  {
    id: "s2_02",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "SDLC Models & Requirements Engineering",
    difficulty: "Easy",
    q: "In Requirements Engineering, which of the following is an example of a Non-Functional Requirement (NFR)?",
    options: [
      "A user can reset their password via an email OTP link",
      "The checkout API must respond within 300 ms for 95% of requests under 5,000 concurrent users",
      "An admin can export monthly invoices as PDF",
      "The system calculates GST based on billing state"
    ],
    ans: 1,
    exp: "NFRs define quality attributes such as performance, security, scalability, and reliability, whereas functional requirements specify features/behaviors."
  },
  {
    id: "s2_03",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "SDLC Models & Requirements Engineering",
    difficulty: "Medium",
    q: "Which document formally captures both functional and non-functional requirements agreed upon between client and development team before design begins?",
    options: [
      "Unit Test Report",
      "Dockerfile",
      "SRS (Software Requirements Specification)",
      "Sprint Burndown Chart"
    ],
    ans: 2,
    exp: "The SRS serves as the baseline contract detailing what the system must do, constraints, interfaces, and quality criteria."
  },
  {
    id: "s3",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Design: Modularity, Cohesion, Coupling, Layering",
    difficulty: "Easy",
    q: "For maintainable software design, which combination of Cohesion and Coupling is ideal?",
    options: [
      "Low Cohesion, High Coupling",
      "High Cohesion, High Coupling",
      "Low Cohesion, Low Coupling",
      "High Cohesion, Low Coupling"
    ],
    ans: 3,
    exp: "High cohesion (each module has one clear focused responsibility) and low coupling (minimal dependencies between modules) minimize ripple effects during changes."
  },
  {
    id: "s2_04",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Design: Modularity, Cohesion, Coupling, Layering",
    difficulty: "Hard",
    q: "Which type of Cohesion is considered the STRONGEST (best), and which type of Coupling is considered the WORST (tightest)?",
    options: [
      "Functional Cohesion (best) and Content Coupling (worst)",
      "Coincidental Cohesion (best) and Data Coupling (worst)",
      "Temporal Cohesion (best) and Message Coupling (worst)",
      "Logical Cohesion (best) and Stamp Coupling (worst)"
    ],
    ans: 0,
    exp: "Functional cohesion (every element contributes to a single well-defined task) is best; content coupling (one module directly modifying another's internals) is worst."
  },
  {
    id: "s2_05",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Design: Modularity, Cohesion, Coupling, Layering",
    difficulty: "Medium",
    q: "In a classic 3-tier layered architecture (Presentation → Business Logic → Data Access), what is the primary benefit of strict layering?",
    options: [
      "Eliminates the need for databases entirely",
      "Enables separation of concerns so UI, business rules, and persistence logic can evolve and be tested independently",
      "Allows the UI to bypass validation and write SQL directly",
      "Reduces source code to a single class file"
    ],
    ans: 1,
    exp: "Strict layering isolates changes (e.g., swapping the database or frontend framework) by constraining each layer to interact only with its adjacent layer."
  },
  {
    id: "s2_06",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Function-Oriented vs Object-Oriented Design",
    difficulty: "Easy",
    q: "What is the primary decomposition unit in Function-Oriented Design (Structured Design) compared to Object-Oriented Design?",
    options: [
      "Both decompose exclusively around SQL tables",
      "Function-Oriented uses classes; Object-Oriented uses flowcharts",
      "Function-Oriented decomposes top-down into functions/procedures operating on shared data; Object-Oriented organizes software around objects bundling state and behavior",
      "Function-Oriented supports polymorphism natively while Object-Oriented does not"
    ],
    ans: 2,
    exp: "Structured/function-oriented design centers on tasks and data flow (DFDs, structure charts), while OOD encapsulates data and methods inside interacting objects."
  },
  {
    id: "s2_07",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Function-Oriented vs Object-Oriented Design",
    difficulty: "Medium",
    q: "Which diagram tool is central to Structured Analysis / Function-Oriented Design for modeling how data moves and transforms through processes?",
    options: [
      "Sequence Diagram",
      "Deployment Diagram",
      "Component Diagram",
      "Data Flow Diagram (DFD)"
    ],
    ans: 3,
    exp: "DFDs visualize external entities, processes, data stores, and data flows in function-oriented systems."
  },
  {
    id: "s2_08",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Function-Oriented vs Object-Oriented Design",
    difficulty: "Hard",
    q: "Why does Object-Oriented Design generally scale better than Function-Oriented Design for large evolving enterprise systems?",
    options: [
      "Encapsulation localizes state changes, reducing unintended side effects across modules when requirements evolve",
      "Global shared variables run faster than object methods",
      "OOD requires zero documentation or design diagrams",
      "OOD automatically eliminates runtime bugs without testing"
    ],
    ans: 0,
    exp: "In function-oriented systems, changing a shared global data structure often impacts many functions; OOD encapsulates data behind stable interfaces."
  },
  {
    id: "s4",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "UML Diagrams & Coding Conventions",
    difficulty: "Medium",
    q: "In UML, which diagram represents the dynamic flow of interactions and time-ordered message exchanges between objects/lifelines?",
    options: [
      "Class Diagram",
      "Sequence Diagram",
      "Use Case Diagram",
      "Deployment Diagram"
    ],
    ans: 1,
    exp: "A Sequence Diagram models dynamic behavior by displaying vertical lifelines and horizontal messages arranged in chronological order."
  },
  {
    id: "s2_09",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "UML Diagrams & Coding Conventions",
    difficulty: "Medium",
    q: "In a UML Class Diagram, how is a strong whole-part 'Composition' relationship (where the child cannot exist without the parent) drawn?",
    options: [
      "Hollow diamond at the whole (parent) end",
      "Dashed line with an open arrowhead",
      "Filled (solid) diamond at the whole (parent) end",
      "Solid line with a hollow triangle arrowhead"
    ],
    ans: 2,
    exp: "A filled diamond denotes Composition (strong ownership/lifecycle dependency), whereas a hollow diamond denotes Aggregation."
  },
  {
    id: "s2_10",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "UML Diagrams & Coding Conventions",
    difficulty: "Hard",
    q: "In a UML Use Case Diagram, what does an `<<include>>` relationship between two use cases indicate?",
    options: [
      "An optional extension invoked only on rare errors",
      "An inheritance relationship between two human actors",
      "A database foreign-key link between entities",
      "A mandatory reusable behavior that the base use case always invokes as part of its execution"
    ],
    ans: 3,
    exp: "`<<include>>` extracts mandatory common behavior (e.g., `Place Order` includes `Validate Payment`), whereas `<<extend>>` models optional/conditional behavior."
  },

  // ============================================================
  // s3: Agile, Scrum & Jira (12 MCQs)
  // ============================================================
  {
    id: "s3_01",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Agile Manifesto, Components & Benefits",
    difficulty: "Easy",
    q: "According to the Agile Manifesto, which value is prioritized over 'Comprehensive Documentation'?",
    options: [
      "Working software",
      "Contract negotiation",
      "Following a rigid plan",
      "Processes and tools"
    ],
    ans: 0,
    exp: "The four core Agile values prioritize: Individuals & interactions, Working software, Customer collaboration, and Responding to change."
  },
  {
    id: "s3_02",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Agile Manifesto, Components & Benefits",
    difficulty: "Easy",
    q: "What does the Agile Manifesto state about the items on the right side (e.g., processes, documentation, contracts, following a plan)?",
    options: [
      "They are strictly forbidden in Agile teams",
      "While there is value in the items on the right, Agile values the items on the left more",
      "They must be skipped until after final release",
      "Only the Scrum Master is allowed to use them"
    ],
    ans: 1,
    exp: "Agile does not reject documentation or planning; it simply places greater emphasis on adaptability, people, collaboration, and delivering working software."
  },
  {
    id: "s3_03",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Agile Manifesto, Components & Benefits",
    difficulty: "Medium",
    q: "Which of the following is a primary benefit of delivering software in short iterative increments under Agile?",
    options: [
      "Eliminates the need for automated or manual testing",
      "Fixes all requirements permanently before day 1",
      "Enables early customer feedback, faster risk detection, and quicker time-to-value",
      "Removes the need for stakeholder communication"
    ],
    ans: 2,
    exp: "Short iterations put working features in front of stakeholders rapidly so course corrections happen early while changes are inexpensive."
  },
  {
    id: "s3_04",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Agile Manifesto, Components & Benefits",
    difficulty: "Hard",
    q: "Which INVEST attribute ensures a User Story is small enough to be completed within a single sprint?",
    options: [
      "Independent",
      "Negotiable",
      "Valuable",
      "Small"
    ],
    ans: 3,
    exp: "INVEST stands for Independent, Negotiable, Valuable, Estimable, Small, and Testable—helping teams craft sprint-ready User Stories."
  },
  {
    id: "s5",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Scrum Roles, Events, Artifacts & XP",
    difficulty: "Easy",
    q: "In Scrum, who is accountable for maximizing product value and ordering/prioritizing the Product Backlog?",
    options: [
      "Product Owner",
      "Scrum Master",
      "QA Lead",
      "DevOps Engineer"
    ],
    ans: 0,
    exp: "The Product Owner owns and orders the Product Backlog to maximize value; the Scrum Master coaches Scrum practices and removes impediments."
  },
  {
    id: "s6",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Scrum Roles, Events, Artifacts & XP",
    difficulty: "Medium",
    q: "In Scrum, what is the standard timebox for the Daily Scrum (Stand-up) event?",
    options: [
      "5 minutes",
      "15 minutes",
      "1 hour",
      "2 hours"
    ],
    ans: 1,
    exp: "The Daily Scrum is strictly timeboxed to 15 minutes for Developers to inspect progress toward the Sprint Goal and adapt their plan."
  },
  {
    id: "s3_05",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Scrum Roles, Events, Artifacts & XP",
    difficulty: "Medium",
    q: "Which Scrum event focuses specifically on inspecting how the team collaborated, its tools, and processes to plan concrete improvements for the next Sprint?",
    options: [
      "Sprint Planning",
      "Sprint Review",
      "Sprint Retrospective",
      "Backlog Refinement"
    ],
    ans: 2,
    exp: "Sprint Review inspects the Product Increment with stakeholders; Sprint Retrospective inspects the team's people, process, and tools."
  },
  {
    id: "s3_06",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Scrum Roles, Events, Artifacts & XP",
    difficulty: "Hard",
    q: "Which pair of engineering practices is famously associated with Extreme Programming (XP)?",
    options: [
      "Waterfall handoffs and annual releases",
      "Six-month design freezes and isolated coding",
      "Manual FTP deployment and no code reviews",
      "Pair Programming and Test-Driven Development (TDD)"
    ],
    ans: 3,
    exp: "XP emphasizes technical excellence through practices like Pair Programming, TDD, Continuous Integration, Refactoring, and Simple Design."
  },
  {
    id: "s3_07",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Atlassian Jira: Projects, Tasks, Sub-tasks & Sprints",
    difficulty: "Easy",
    q: "In Atlassian Jira, what is the standard descending issue hierarchy for organizing Agile work?",
    options: [
      "Epic → Story/Task/Bug → Sub-task",
      "Sub-task → Story → Epic",
      "Sprint → Release → Epic",
      "Bug → Sub-task → Project"
    ],
    ans: 0,
    exp: "Jira groups large initiatives as Epics, breaks them into Stories/Tasks/Bugs, and decomposes actionable items into Sub-tasks."
  },
  {
    id: "s3_08",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Atlassian Jira: Projects, Tasks, Sub-tasks & Sprints",
    difficulty: "Medium",
    q: "What is the purpose of a Sprint Burndown Chart in a Jira Scrum project?",
    options: [
      "To rank individual developers by lines of code written",
      "To visually track remaining work (e.g., Story Points) against time left in the Sprint compared to an ideal guideline",
      "To measure server CPU utilization during builds",
      "To display the total Git commit count per branch"
    ],
    ans: 1,
    exp: "A Sprint Burndown Chart shows whether the team is on track to complete committed sprint work by plotting remaining effort over days of the sprint."
  },
  {
    id: "s3_09",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Atlassian Jira: Projects, Tasks, Sub-tasks & Sprints",
    difficulty: "Medium",
    q: "Which Jira board template limits work-in-progress (WIP) across a continuous flow rather than organizing work into fixed timeboxed Sprints?",
    options: [
      "Waterfall Gantt template",
      "Release Freeze template",
      "Kanban board",
      "Bugzilla archive"
    ],
    ans: 2,
    exp: "Kanban boards focus on continuous delivery using WIP limits per column, whereas Scrum boards operate in fixed-duration Sprints."
  },
  {
    id: "s3_10",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Atlassian Jira: Projects, Tasks, Sub-tasks & Sprints",
    difficulty: "Hard",
    q: "In Jira Scrum boards, what happens to incomplete issues when you click 'Complete Sprint'?",
    options: [
      "Jira permanently deletes them from the database",
      "Jira automatically marks them as 'Done' to preserve velocity",
      "Jira locks them inside a read-only archive forever",
      "Jira prompts you to move incomplete issues either to the Product Backlog or to another/new Sprint"
    ],
    ans: 3,
    exp: "Completing a sprint preserves transparency by moving unfinished work back to the Backlog or into the next planned sprint (excluding partial story points from completed velocity)."
  },

  // ============================================================
  // s4: DevOps, Docker & Kubernetes (12 MCQs)
  // ============================================================
  {
    id: "s4_01",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "DevOps Ecosystem & Phases",
    difficulty: "Easy",
    q: "Which sequence accurately represents the continuous DevOps lifecycle phases (infinity loop)?",
    options: [
      "Plan → Code → Build → Test → Release → Deploy → Operate → Monitor",
      "Deploy → Delete → Plan → Ignore → Bill",
      "Code → Operate → Plan → Release → Build",
      "Test → Monitor → Plan → Skip Build → Deploy"
    ],
    ans: 0,
    exp: "DevOps integrates development and operations through continuous Planning, Coding, Building, Testing, Releasing, Deploying, Operating, and Monitoring."
  },
  {
    id: "s4_02",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "DevOps Ecosystem & Phases",
    difficulty: "Medium",
    q: "What is 'Infrastructure as Code' (IaC) in the DevOps ecosystem?",
    options: [
      "Manually clicking through cloud consoles to configure production servers",
      "Managing and provisioning servers, networks, and environments through version-controlled declarative/scripted files (e.g., Terraform, Ansible)",
      "Writing SQL queries inside frontend React components",
      "Storing plain-text root passwords in public GitHub issues"
    ],
    ans: 1,
    exp: "IaC ensures reproducible, auditable, and automated environment provisioning by treating infrastructure definitions like application source code."
  },
  {
    id: "s7",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Architecture, Dockerfile, Container Lifecycle & YAML",
    difficulty: "Easy",
    q: "Which Dockerfile instruction specifies the base image from which a new Docker image is built?",
    options: [
      "RUN",
      "CMD",
      "FROM",
      "COPY"
    ],
    ans: 2,
    exp: "Every valid Dockerfile starts with a `FROM` instruction declaring the parent/base image layer."
  },
  {
    id: "s8",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Architecture, Dockerfile, Container Lifecycle & YAML",
    difficulty: "Medium",
    q: "What is the key difference between a Docker Image and a Docker Container?",
    options: [
      "An Image is a running process; a Container is a static zip archive",
      "Containers cannot run on Linux servers",
      "Images cannot be pushed to container registries like Docker Hub",
      "An Image is an immutable read-only template/blueprint; a Container is a live runnable instance created from that image"
    ],
    ans: 3,
    exp: "Images contain stacked read-only filesystem layers; running an image adds a thin writable layer to create an isolated container instance."
  },
  {
    id: "s4_03",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Architecture, Dockerfile, Container Lifecycle & YAML",
    difficulty: "Medium",
    q: "How do `RUN` and `CMD` differ inside a Dockerfile?",
    options: [
      "`RUN` executes commands during image build time creating a new layer; `CMD` defines the default command executed when a container starts",
      "`CMD` runs at build time; `RUN` runs only when deleting a container",
      "They are completely interchangeable",
      "`RUN` works only on Windows containers"
    ],
    ans: 0,
    exp: "Use `RUN` to install packages/dependencies while building the image, and `CMD` (or `ENTRYPOINT`) to launch the application process at container runtime."
  },
  {
    id: "s4_04",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Architecture, Dockerfile, Container Lifecycle & YAML",
    difficulty: "Hard",
    q: "In a `docker-compose.yml` file, what does the mapping `ports: [\"8080:80\"]` configure?",
    options: [
      "Forwards container port 8080 to host port 80",
      "Maps host port 8080 to container port 80 so external traffic on host:8080 reaches port 80 inside the container",
      "Opens 8080 concurrent TCP connections inside the bridge",
      "Blocks traffic on ports 80 through 8080"
    ],
    ans: 1,
    exp: "Docker port publishing uses `HOST_PORT:CONTAINER_PORT` syntax, routing incoming traffic on host port 8080 to container port 80."
  },
  {
    id: "s4_05",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Swarm, Docker Stack",
    difficulty: "Easy",
    q: "What is Docker Swarm?",
    options: [
      "A Python library for unit testing REST APIs",
      "A Git GUI client for Windows",
      "Docker's built-in native container orchestration and clustering mode for managing multiple Docker hosts",
      "A firewall replacement for Linux iptables"
    ],
    ans: 2,
    exp: "Docker Swarm turns a pool of Docker engines into a single virtual cluster with manager/worker nodes, scaling, and overlay networking."
  },
  {
    id: "s4_06",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Swarm, Docker Stack",
    difficulty: "Hard",
    q: "Which command deploys a complete multi-service application defined in a Compose YAML file onto a Docker Swarm cluster?",
    options: [
      "docker build -t stack .",
      "docker run --swarm compose.yml",
      "docker pull --stack compose.yml",
      "docker stack deploy -c docker-compose.yml myapp"
    ],
    ans: 3,
    exp: "`docker stack deploy -c <file> <stack-name>` creates and manages Swarm services, overlay networks, and replicas declared in the YAML file."
  },
  {
    id: "s9",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Kubernetes: Cluster, Services, Dashboard & Deployment",
    difficulty: "Hard",
    q: "In Kubernetes, what is the smallest deployable computing unit that you can create and manage?",
    options: [
      "Pod",
      "Container",
      "Node",
      "Namespace"
    ],
    ans: 0,
    exp: "A Pod is the smallest deployable unit in Kubernetes, wrapping one or more tightly coupled containers that share network IP and storage volumes."
  },
  {
    id: "s4_07",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Kubernetes: Cluster, Services, Dashboard & Deployment",
    difficulty: "Medium",
    q: "Which Kubernetes Control Plane component acts as the central key-value store persisting the entire cluster's desired state and configuration?",
    options: [
      "kubelet",
      "etcd",
      "kube-proxy",
      "Containerd"
    ],
    ans: 1,
    exp: "`etcd` is a strongly consistent distributed key-value store backing Kubernetes cluster state; only `kube-apiserver` communicates with it directly."
  },
  {
    id: "s4_08",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Kubernetes: Cluster, Services, Dashboard & Deployment",
    difficulty: "Easy",
    q: "Why do Kubernetes clusters use a `Service` resource in front of a set of Pods?",
    options: [
      "To compile Java bytecode inside each worker node",
      "To permanently prevent Pods from ever restarting",
      "To provide a stable virtual IP address, DNS name, and load balancing across ephemeral Pods whose IPs change on restart",
      "To replace the container runtime engine"
    ],
    ans: 2,
    exp: "Pods are mortal and receive new IPs upon rescheduling; a Service selects matching Pods by labels and exposes a stable network endpoint."
  },
  {
    id: "s4_09",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Kubernetes: Cluster, Services, Dashboard & Deployment",
    difficulty: "Medium",
    q: "What is the primary role of a Kubernetes `Deployment` object (and its underlying `ReplicaSet`)?",
    options: [
      "To manage physical server BIOS updates",
      "To render browser UI charts for Prometheus",
      "To encrypt SSH keys for developers",
      "To declaratively maintain a desired number of Pod replicas and support zero-downtime rolling updates and rollbacks"
    ],
    ans: 3,
    exp: "A Deployment manages ReplicaSets to keep the specified replica count healthy and orchestrates controlled rolling updates or rollbacks."
  },

  // ============================================================
  // s5: Software Testing Overview (12 MCQs)
  // ============================================================
  {
    id: "s11",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Verification vs Validation, QA vs QC vs Testing",
    difficulty: "Medium",
    q: "Which statement accurately distinguishes Verification from Validation?",
    options: [
      "Verification: 'Are we building the product right?' (static reviews/inspections) | Validation: 'Are we building the right product?' (dynamic execution)",
      "Verification: 'Are we building the right product?' | Validation: 'Are we building the product right?'",
      "Both refer exclusively to load testing after deployment",
      "Verification happens only after customer sign-off"
    ],
    ans: 0,
    exp: "Verification checks conformance to specifications without running code (reviews, walkthroughs); Validation executes software to confirm it meets user needs."
  },
  {
    id: "s5_01",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Verification vs Validation, QA vs QC vs Testing",
    difficulty: "Easy",
    q: "How does Quality Assurance (QA) differ from Quality Control (QC)?",
    options: [
      "QA is defect detection by running apps; QC is writing coding standards",
      "QA is process-oriented (preventing defects); QC is product-oriented (identifying defects through testing and inspections)",
      "QA is done only by end users; QC is done only by managers",
      "They mean the exact opposite of Verification and Testing"
    ],
    ans: 1,
    exp: "QA focuses on improving development processes to prevent defects proactively; QC inspects and tests the actual product to catch defects."
  },
  {
    id: "s5_02",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Verification vs Validation, QA vs QC vs Testing",
    difficulty: "Hard",
    q: "Which of the following activities is an example of Verification (Static Testing) rather than Validation (Dynamic Testing)?",
    options: [
      "Running a JMeter load test against a staging endpoint",
      "Executing Selenium regression scripts in Chrome",
      "Conducting a formal peer code review and SRS walkthrough",
      "Performing User Acceptance Testing (UAT) on production data"
    ],
    ans: 2,
    exp: "Static testing techniques (inspections, walkthroughs, peer reviews, static analyzers) verify artifacts without executing the program."
  },
  {
    id: "s12",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "STLC & V-Model",
    difficulty: "Medium",
    q: "In the V-Model of software development, which testing level pairs directly with High-Level / System Design?",
    options: [
      "Unit Testing",
      "Acceptance Testing",
      "Smoke Testing",
      "Integration Testing"
    ],
    ans: 3,
    exp: "In the V-Model: Requirements ↔ Acceptance Testing, System/High-Level Design ↔ Integration/System Testing, and Detailed/Low-Level Design ↔ Unit Testing."
  },
  {
    id: "s5_03",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "STLC & V-Model",
    difficulty: "Easy",
    q: "In the Software Testing Life Cycle (STLC), which phase immediately follows Test Planning?",
    options: [
      "Test Case Development / Design",
      "Test Cycle Closure",
      "Production Deployment",
      "Sprint Retrospective"
    ],
    ans: 0,
    exp: "The typical STLC sequence is: Requirement Analysis → Test Planning → Test Case Development → Environment Setup → Test Execution → Test Cycle Closure."
  },
  {
    id: "s5_04",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "STLC & V-Model",
    difficulty: "Medium",
    q: "What is the purpose of a Requirement Traceability Matrix (RTM) created during STLC?",
    options: [
      "To calculate server RAM usage during tests",
      "To map every requirement to its corresponding test cases, ensuring 100% test coverage and identifying gaps",
      "To store Jenkins SSH credentials securely",
      "To replace Git commit messages"
    ],
    ans: 1,
    exp: "An RTM links requirements bidirectionally to test cases and defects so no requirement goes untested."
  },
  {
    id: "s10",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Manual vs Automation, White/Black/Grey-box Testing",
    difficulty: "Easy",
    q: "Testing a software application purely through inputs and outputs without inspecting its internal source code is called:",
    options: [
      "White-box testing",
      "Unit profiling",
      "Black-box testing",
      "Branch coverage testing"
    ],
    ans: 2,
    exp: "Black-box testing validates functional behavior strictly against specifications without knowledge of internal code structure."
  },
  {
    id: "s5_05",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Manual vs Automation, White/Black/Grey-box Testing",
    difficulty: "Hard",
    q: "Which scenario is MOST appropriate for Test Automation rather than Manual Testing?",
    options: [
      "One-time exploratory testing of a brand-new prototype UI",
      "Evaluating visual aesthetics and subjective user friendliness",
      "Testing a feature that is changing its layout every single hour",
      "Stable, repetitive Regression Test suites executed across every CI/CD build"
    ],
    ans: 3,
    exp: "Automation delivers high ROI on stable, repeatable suites (especially regression and smoke tests), while exploratory and usability checks excel manually."
  },
  {
    id: "s5_06",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Manual vs Automation, White/Black/Grey-box Testing",
    difficulty: "Medium",
    q: "What characterizes Grey-box Testing?",
    options: [
      "The tester has partial knowledge of internal structures (e.g., database schema, architecture, API contracts) and designs tests from a user perspective",
      "Testing only grayscale images on mobile devices",
      "Executing code exclusively on staging servers with zero assertions",
      "Automated static linting without any runtime testing"
    ],
    ans: 0,
    exp: "Grey-box testing blends black-box and white-box approaches—common in API, integration, database, and penetration testing."
  },
  {
    id: "s5_07",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Functional vs Non-Functional Testing",
    difficulty: "Easy",
    q: "Which of the following is a Functional testing type rather than a Non-Functional testing type?",
    options: [
      "Stress Testing",
      "Smoke Testing",
      "Load Testing",
      "Security Penetration Testing"
    ],
    ans: 1,
    exp: "Smoke testing verifies core functional workflows of a new build, whereas load, stress, usability, and security tests are non-functional."
  },
  {
    id: "s5_08",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Functional vs Non-Functional Testing",
    difficulty: "Medium",
    q: "What is the key difference between Regression Testing and Retesting (Confirmation Testing)?",
    options: [
      "Regression testing checks only newly fixed bugs; Retesting tests the whole app",
      "They are identical terms in IEEE standards",
      "Retesting verifies a specific defect fix passes; Regression testing verifies existing unaffected features were not broken by recent code changes",
      "Retesting is automated; Regression testing can never be automated"
    ],
    ans: 2,
    exp: "Retesting confirms the reported bug is resolved, while regression testing guards against unintended side effects elsewhere in the codebase."
  },
  {
    id: "s5_09",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Functional vs Non-Functional Testing",
    difficulty: "Hard",
    q: "How does Stress Testing differ from Load Testing?",
    options: [
      "Stress testing checks only spelling mistakes in UI labels",
      "Load testing runs without any network connection",
      "Stress testing guarantees zero software bugs in production",
      "Load testing measures performance under expected/peak normal traffic, while Stress testing pushes the system beyond its designed limits to observe failure behavior and recovery"
    ],
    ans: 3,
    exp: "Load testing validates behavior up to target capacity; Stress testing intentionally overloads resources to find breaking points and verify graceful recovery."
  },

  // ============================================================
  // s6: Selenium Automation (12 MCQs)
  // ============================================================
  {
    id: "s6_01",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Selenium WebDriver",
    difficulty: "Easy",
    q: "What is the primary role of Selenium WebDriver?",
    options: [
      "Automates real web browsers programmatically by sending commands through browser-specific drivers (e.g., ChromeDriver, GeckoDriver) using W3C WebDriver protocol",
      "Directly executes SQL migrations on PostgreSQL databases",
      "Compiles C# code into native Android APKs",
      "Acts as a production web hosting reverse proxy"
    ],
    ans: 0,
    exp: "Selenium WebDriver drives browsers natively through the W3C WebDriver protocol, enabling automated end-to-end UI testing across browsers and languages."
  },
  {
    id: "s6_02",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Selenium WebDriver",
    difficulty: "Medium",
    q: "What is the difference between `driver.close()` and `driver.quit()` in Selenium WebDriver?",
    options: [
      "`driver.close()` deletes cookies; `driver.quit()` minimizes the browser",
      "`driver.close()` closes only the currently focused browser window/tab; `driver.quit()` closes all associated windows and terminates the WebDriver session",
      "`driver.quit()` keeps the browser open in headless mode",
      "They behave identically in all scenarios"
    ],
    ans: 1,
    exp: "Always call `driver.quit()` in teardown to cleanly end the WebDriver process and prevent orphaned browser driver processes."
  },
  {
    id: "s6_03",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Selenium WebDriver",
    difficulty: "Medium",
    q: "Which Selenium wait strategy pauses execution for a specific element until a given condition (such as `elementToBeClickable`) is satisfied?",
    options: [
      "Thread.sleep()",
      "Implicit Wait only",
      "Explicit Wait (`WebDriverWait` + `ExpectedConditions`)",
      "Static Wait"
    ],
    ans: 2,
    exp: "Explicit waits poll dynamically up to a timeout for a specific condition on an individual element, avoiding brittle fixed delays from `Thread.sleep()`."
  },
  {
    id: "s6_04",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Selenium WebDriver",
    difficulty: "Hard",
    q: "What exception does Selenium WebDriver throw if a previously located `WebElement` becomes detached from the DOM after an AJAX refresh before you interact with it?",
    options: [
      "NoSuchWindowException",
      "TimeoutException",
      "NullPointerException",
      "StaleElementReferenceException"
    ],
    ans: 3,
    exp: "`StaleElementReferenceException` happens when the DOM re-renders and invalidates an old element reference; re-locating the element fixes it."
  },
  {
    id: "s13",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Locators: ID, name, class, tag name, XPath",
    difficulty: "Easy",
    q: "Which Selenium WebDriver locator is generally the fastest and most reliable when unique on a page?",
    options: [
      "By.id()",
      "Absolute XPath",
      "By.tagName()",
      "By.linkText()"
    ],
    ans: 0,
    exp: "`By.id()` maps directly to `document.getElementById()` and is unaffected by layout shifts, making it the fastest and most resilient locator."
  },
  {
    id: "s6_05",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Locators: ID, name, class, tag name, XPath",
    difficulty: "Easy",
    q: "What is the key structural difference between an Absolute XPath (`/html/body/...`) and a Relative XPath (`//input[@id='email']`)?",
    options: [
      "Absolute XPath is immune to DOM changes",
      "Absolute XPath starts from the root `/` node and is brittle to UI changes; Relative XPath starts anywhere using `//` and is far more maintainable",
      "Relative XPath works only on Internet Explorer",
      "Absolute XPath uses CSS syntax"
    ],
    ans: 1,
    exp: "Relative XPath expressions target elements directly by attributes/text without depending on the full ancestor hierarchy."
  },
  {
    id: "s6_06",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Locators: ID, name, class, tag name, XPath",
    difficulty: "Medium",
    q: "Which method returns a `List<WebElement>` of ALL matching elements (returning an empty list instead of throwing `NoSuchElementException` if none match)?",
    options: [
      "driver.findElement()",
      "driver.getAll()",
      "driver.findElements()",
      "driver.querySelector()"
    ],
    ans: 2,
    exp: "`findElements()` returns an empty list when no match exists, whereas `findElement()` throws `NoSuchElementException`."
  },
  {
    id: "s6_07",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Locators: ID, name, class, tag name, XPath",
    difficulty: "Hard",
    q: "Which Relative XPath accurately locates a `<button>` whose visible text contains 'Submit' even if its ID changes dynamically on every page load?",
    options: [
      "//button[@id='Submit']",
      "/button/text='Submit'",
      "button.contains(Submit)",
      "//button[contains(text(),'Submit')]"
    ],
    ans: 3,
    exp: "The XPath `contains(text(),'Submit')` function matches buttons dynamically by partial inner text without relying on volatile IDs."
  },
  {
    id: "s14",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Interactions: text, radio, checkbox, dropdown, mouse/keyboard",
    difficulty: "Medium",
    q: "Which Selenium helper class is designed specifically to interact with HTML `<select>` dropdown menus?",
    options: [
      "Select (`org.openqa.selenium.support.ui.Select`)",
      "Dropdown",
      "Actions",
      "WebElementList"
    ],
    ans: 0,
    exp: "The `Select` class wraps `<select>` elements and offers `selectByVisibleText()`, `selectByValue()`, and `selectByIndex()`."
  },
  {
    id: "s6_08",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Interactions: text, radio, checkbox, dropdown, mouse/keyboard",
    difficulty: "Easy",
    q: "Before typing a new email into a text input box that already contains default text, which pair of `WebElement` methods should you call?",
    options: [
      "click() then quit()",
      "clear() then sendKeys(\"user@example.com\")",
      "reset() then write()",
      "submit() then sendKeys()"
    ],
    ans: 1,
    exp: "`sendKeys()` appends text to existing input content, so calling `clear()` first avoids concatenating onto stale text."
  },
  {
    id: "s6_09",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Interactions: text, radio, checkbox, dropdown, mouse/keyboard",
    difficulty: "Easy",
    q: "Which boolean method checks whether a checkbox or radio button is currently checked/selected?",
    options: [
      "isDisplayed()",
      "isEnabled()",
      "isSelected()",
      "isClickable()"
    ],
    ans: 2,
    exp: "`isSelected()` returns true for checked checkboxes/radio buttons, `isDisplayed()` checks visibility, and `isEnabled()` checks interactivity."
  },
  {
    id: "s6_10",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Interactions: text, radio, checkbox, dropdown, mouse/keyboard",
    difficulty: "Hard",
    q: "Which Selenium class handles complex mouse and keyboard gestures such as hover (`moveToElement`), right-click (`contextClick`), double-click, and drag-and-drop?",
    options: [
      "Select",
      "Alert",
      "JavascriptExecutor",
      "Actions (requiring `.perform()` at the end)"
    ],
    ans: 3,
    exp: "The `Actions` builder chains mouse/keyboard gestures and executes them only when `.perform()` (or `.build().perform()`) is invoked."
  },

  // ============================================================
  // s7: CI/CD Pipeline & Jenkins (12 MCQs)
  // ============================================================
  {
    id: "s7_01",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Delivery Pipeline Concepts",
    difficulty: "Easy",
    q: "What is the primary goal of Continuous Integration (CI)?",
    options: [
      "Automatically build and run unit/integration tests every time developers merge small code changes into a shared repository",
      "Deploy untested branches directly to paying customers once a year",
      "Replace version control systems with emailed zip files",
      "Prevent developers from writing unit tests"
    ],
    ans: 0,
    exp: "CI detects integration conflicts and regressions quickly by continuously compiling and testing every commit on a shared branch."
  },
  {
    id: "s7_02",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Delivery Pipeline Concepts",
    difficulty: "Medium",
    q: "What distinguishes Continuous Delivery from Continuous Deployment?",
    options: [
      "Continuous Delivery skips all automated testing",
      "Continuous Delivery keeps software releasable to production via a manual approval gate; Continuous Deployment releases every passing build to production automatically",
      "Continuous Deployment works only on desktop software",
      "There is no difference between the two terms"
    ],
    ans: 1,
    exp: "Both automate build, test, and staging stages; Continuous Delivery stops at a manual release button, whereas Continuous Deployment automates the final production push."
  },
  {
    id: "s7_03",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Delivery Pipeline Concepts",
    difficulty: "Medium",
    q: "In a CI/CD Delivery Pipeline, why should fast Unit Tests execute BEFORE slow End-to-End Selenium UI Tests?",
    options: [
      "Because Selenium cannot run on Linux",
      "Because Unit Tests require production databases to be running",
      "Fail-fast feedback: Unit Tests catch logic defects in seconds before committing resources to slower staging deployments and UI suites",
      "Because Unit Tests deploy Docker containers automatically"
    ],
    ans: 2,
    exp: "Ordering stages from fastest/cheapest checks to slower integration/UI suites shortens feedback loops and avoids wasting build agent time on broken builds."
  },
  {
    id: "s7_04",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Delivery Pipeline Concepts",
    difficulty: "Hard",
    q: "What does the principle 'Build Once, Deploy Many' mean in a CI/CD delivery pipeline?",
    options: [
      "Run `mvn clean compile` differently for Dev, QA, and Prod servers",
      "Compile code only on the developer's laptop and copy source files via FTP",
      "Disable environment variables across all staging servers",
      "Package one immutable artifact (e.g., JAR/Docker image) and promote that exact artifact through Dev, QA, Staging, and Prod using externalized configuration"
    ],
    ans: 3,
    exp: "Promoting the exact same verified artifact eliminates discrepancies caused by rebuilding different binaries per environment."
  },
  {
    id: "s16",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Jenkins Setup, Master-Slave Nodes",
    difficulty: "Hard",
    q: "In a Jenkins Controller (Master) – Agent (Slave) architecture, what is the primary responsibility of an Agent node?",
    options: [
      "Executing the actual build, test, and deployment jobs delegated by the Controller",
      "Hosting the Jenkins web dashboard and plugins UI",
      "Managing Jenkins user authentication passwords",
      "Replacing Git as the source code repository"
    ],
    ans: 0,
    exp: "Agents offload heavy job execution from the Controller so builds can run in parallel across multiple operating systems and hardware profiles."
  },
  {
    id: "s7_05",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Jenkins Setup, Master-Slave Nodes",
    difficulty: "Easy",
    q: "What is the default HTTP port on which Jenkins runs out of the box?",
    options: [
      "3000",
      "8080",
      "3306",
      "22"
    ],
    ans: 1,
    exp: "Jenkins binds to port `8080` by default for its web UI unless overridden during startup or service configuration."
  },
  {
    id: "s7_06",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Jenkins Setup, Master-Slave Nodes",
    difficulty: "Medium",
    q: "How do Jenkins Pipeline stages target a specific Agent node (for instance, a Linux machine equipped with Chrome and Maven)?",
    options: [
      "By hardcoding the developer's laptop password in pom.xml",
      "By deleting all other nodes in Jenkins settings",
      "By specifying the Agent's assigned label inside the `agent { label '...' }` directive",
      "By changing the Jenkins web port to 443"
    ],
    ans: 2,
    exp: "Labels group nodes by capability (e.g., `linux-maven`, `windows-dotnet`), allowing pipelines to schedule workloads on matching agents."
  },
  {
    id: "s7_07",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Jenkins Setup, Master-Slave Nodes",
    difficulty: "Medium",
    q: "Which common protocols are used by a Jenkins Controller to launch and communicate with remote Agent nodes?",
    options: [
      "SMTP and POP3",
      "FTP and Telnet",
      "DNS and DHCP",
      "SSH (common for Linux agents) and Inbound WebSocket/JNLP Java Agent protocol"
    ],
    ans: 3,
    exp: "Jenkins commonly connects to Linux agents over SSH and to Windows/firewalled agents via the Inbound (JNLP/WebSocket) agent protocol."
  },
  {
    id: "s15",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Building Pipelines & Integrating Maven/Selenium with Jenkins",
    difficulty: "Easy",
    q: "What is the standard filename placed in the root of a Git repository to define a Jenkins Pipeline as Code?",
    options: [
      "Jenkinsfile",
      "pipeline.json",
      "build.jenkins",
      "ci.xml"
    ],
    ans: 0,
    exp: "A `Jenkinsfile` uses Groovy-based DSL (Declarative or Scripted) to version-control build, test, and deployment stages alongside source code."
  },
  {
    id: "s7_08",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Building Pipelines & Integrating Maven/Selenium with Jenkins",
    difficulty: "Easy",
    q: "In a Declarative `Jenkinsfile`, which top-level block contains cleanup actions or notifications (like `always`, `success`, `failure`) executed after stages complete?",
    options: [
      "agent",
      "post",
      "triggers",
      "environment"
    ],
    ans: 1,
    exp: "The `post` section runs conditional actions (e.g., archiving JUnit reports, sending email/Slack alerts, cleaning workspace) based on pipeline outcome."
  },
  {
    id: "s7_09",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Building Pipelines & Integrating Maven/Selenium with Jenkins",
    difficulty: "Medium",
    q: "Which Maven command is typically invoked in a Jenkins stage to clean previous outputs, compile the project, and execute JUnit/TestNG/Selenium test suites?",
    options: [
      "mvn init --skip-tests",
      "mvn compile -DskipTests",
      "mvn clean test",
      "mvn push origin main"
    ],
    ans: 2,
    exp: "`mvn clean test` wipes `target/`, compiles sources/tests, and executes the configured test suite (e.g., Surefire running TestNG/Selenium tests)."
  },
  {
    id: "s7_10",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Building Pipelines & Integrating Maven/Selenium with Jenkins",
    difficulty: "Hard",
    q: "When integrating Selenium WebDriver tests into a headless Linux Jenkins build agent without a physical monitor, which browser configuration is essential?",
    options: [
      "Increasing the Jenkins web port to 9090",
      "Disabling Maven completely inside Jenkinsfile",
      "Replacing ChromeDriver with a bash `echo` command",
      "Running the browser in Headless mode (e.g., ChromeOptions `--headless=new` or via Xvfb virtual framebuffer) and publishing TestNG/JUnit XML reports"
    ],
    ans: 3,
    exp: "Linux CI servers lack GUI displays, so Selenium must launch browsers in headless mode (or under Xvfb) while Jenkins archives XML/HTML reports for visibility."
  }
]);
