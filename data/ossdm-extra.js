window.CCEE_QUESTIONS = (window.CCEE_QUESTIONS || []).concat([
  // ============================================================
  // o1: Introduction to Operating Systems (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "o1_em01",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Role, Functions, Types & Examples of OS",
    difficulty: "Easy",
    q: "Which type of Operating System collects similar non-interactive jobs together and executes them sequentially in groups without direct user interaction during execution?",
    options: [
      "Batch Operating System",
      "Real-Time Operating System",
      "Embedded Operating System",
      "Mobile Operating System"
    ],
    ans: 0,
    exp: "A Batch OS groups jobs with similar requirements (e.g., payroll processing) and runs them one after another with no interactive user input during execution."
  },
  {
    id: "o1_em02",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Role, Functions, Types & Examples of OS",
    difficulty: "Easy",
    q: "What does SPOOLing (Simultaneous Peripheral Operations On-Line) allow an Operating System to do?",
    options: [
      "Compress RAM pages using GPU hardware",
      "Buffer data (such as print jobs) on disk so slow peripheral devices can consume it asynchronously while the CPU executes other tasks",
      "Execute C source code without compiling it first",
      "Prevent users from creating subdirectories"
    ],
    ans: 1,
    exp: "Spooling uses disk as a large queue/buffer between fast CPUs and slow devices like printers so jobs overlap with CPU computation."
  },
  {
    id: "o1_em03",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Role, Functions, Types & Examples of OS",
    difficulty: "Medium",
    q: "During computer startup (booting), what is the primary responsibility of the bootstrap program (bootloader) stored in firmware/ROM?",
    options: [
      "Encrypting all user emails on disk",
      "Scheduling round-robin CPU time slices for browser tabs",
      "Initializing basic hardware, locating the OS kernel on storage, and loading it into RAM to begin execution",
      "Creating user accounts inside /etc/passwd"
    ],
    ans: 2,
    exp: "The bootstrap loader runs right after POST to initialize hardware essentials and load the operating system kernel from disk into main memory."
  },
  {
    id: "o1_em04",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Role, Functions, Types & Examples of OS",
    difficulty: "Medium",
    q: "What is the main difference between Multiprogramming and Multiprocessing?",
    options: [
      "Multiprogramming requires at least 4 physical CPUs; Multiprocessing uses only 1 CPU",
      "Multiprogramming deletes idle files; Multiprocessing creates backups",
      "They are identical terms referring to dual-booting two OSes",
      "Multiprogramming keeps multiple programs in memory to maximize a single CPU's utilization during I/O waits, whereas Multiprocessing uses multiple CPUs/cores executing instructions simultaneously"
    ],
    ans: 3,
    exp: "Multiprogramming overlaps CPU and I/O across jobs on one processor, while multiprocessing achieves true parallel execution across multiple processors or cores."
  },
  {
    id: "o1_em05",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "User Space vs Kernel Space/Mode",
    difficulty: "Easy",
    q: "Which of the following is a privileged instruction that may only be executed in Kernel Mode?",
    options: [
      "Disabling hardware interrupts or setting the hardware timer",
      "Adding two integer variables in a loop",
      "Reading the current calendar time of day",
      "Copying a value from one general-purpose register to another"
    ],
    ans: 0,
    exp: "Disabling interrupts or modifying timer registers can monopolize or crash the system, so CPUs restrict such instructions strictly to Kernel Mode."
  },
  {
    id: "o1_em06",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "User Space vs Kernel Space/Mode",
    difficulty: "Easy",
    q: "In classic x86 hardware protection rings (Ring 0 through Ring 3), which rings are conventionally used by the OS Kernel and normal User Applications respectively?",
    options: [
      "Kernel: Ring 3; User Applications: Ring 0",
      "Kernel: Ring 0; User Applications: Ring 3",
      "Kernel: Ring 1; User Applications: Ring 2",
      "Both Kernel and User Applications run exclusively in Ring 3"
    ],
    ans: 1,
    exp: "Ring 0 holds the highest privilege level for the OS kernel, while Ring 3 holds the least privilege for user-space applications."
  },
  {
    id: "o1_em07",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "User Space vs Kernel Space/Mode",
    difficulty: "Medium",
    q: "Compared to a Monolithic kernel, what is a key performance trade-off of a Microkernel architecture?",
    options: [
      "A microkernel cannot run on 64-bit processors",
      "A microkernel crashes the whole OS whenever a single user-space driver fails",
      "A microkernel improves modularity and fault isolation, but incurs extra IPC (Inter-Process Communication) and mode-switch overhead between user-space services",
      "A microkernel disables all memory protection bits"
    ],
    ans: 2,
    exp: "Because device drivers and filesystems run in separate user-space servers in a microkernel, communicating via message passing adds overhead compared to direct kernel calls."
  },
  {
    id: "o1_em08",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Interrupts and System Calls",
    difficulty: "Easy",
    q: "Which category of OS system calls do POSIX calls such as open(), read(), write(), and close() belong to?",
    options: [
      "Process Control",
      "Device Management",
      "Protection & Security",
      "File Management"
    ],
    ans: 3,
    exp: "open(), read(), write(), and close() manipulate files and directories, placing them in the File Management category of system calls."
  },
  {
    id: "o1_em09",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Interrupts and System Calls",
    difficulty: "Medium",
    q: "How does DMA (Direct Memory Access) improve system efficiency during large disk I/O transfers?",
    options: [
      "It transfers an entire block directly between the I/O device and RAM, interrupting the CPU only once when the block transfer completes",
      "It bypasses RAM completely and writes disk sectors into CPU registers",
      "It triggers an interrupt after every single bit read from the disk",
      "It disables virtual memory until the computer shuts down"
    ],
    ans: 0,
    exp: "DMA offloads byte-by-byte copying from the CPU, dramatically reducing interrupt overhead and freeing the CPU to run other processes during transfers."
  },
  {
    id: "o1_em10",
    module: "ossdm",
    sessionId: "o1",
    topic: "Introduction to Operating Systems",
    subtopic: "Interrupts and System Calls",
    difficulty: "Medium",
    q: "What is a Non-Maskable Interrupt (NMI)?",
    options: [
      "A low-priority print completion signal that users can turn off in Bash",
      "A critical hardware interrupt (such as a severe memory error or hardware failure) that cannot be ignored or disabled by standard interrupt-masking instructions",
      "A software warning generated by GCC during compilation",
      "A routine timer tick sent only when the CPU is idle"
    ],
    ans: 1,
    exp: "NMIs bypass the interrupt-disable flag so the CPU immediately handles urgent, unrecoverable hardware events like parity errors or watchdog timeouts."
  },

  // ============================================================
  // o2: Linux & Shell Programming (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "o2_em01",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Linux File System, Basic Commands, Redirection & Pipe",
    difficulty: "Easy",
    q: "Which Linux command displays the last 10 lines of a log file by default, and can continuously monitor newly appended lines when passed the -f flag?",
    options: [
      "head",
      "cat",
      "tail",
      "touch"
    ],
    ans: 2,
    exp: "`tail app.log` prints the final 10 lines, and `tail -f app.log` follows the file in real time as new log entries are appended."
  },
  {
    id: "o2_em02",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Linux File System, Basic Commands, Redirection & Pipe",
    difficulty: "Easy",
    q: "What does the Linux command `wc -l report.txt` output?",
    options: [
      "The list of files inside report.txt",
      "The longest line inside report.txt",
      "The file size in megabytes",
      "The total number of lines in report.txt"
    ],
    ans: 3,
    exp: "`wc` counts words, lines, and bytes; the `-l` option prints only the newline (line) count."
  },
  {
    id: "o2_em03",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Linux File System, Basic Commands, Redirection & Pipe",
    difficulty: "Medium",
    q: "Which Linux command extracts only the 1st field (username) and 3rd field (UID) from the colon-delimited file `/etc/passwd`?",
    options: [
      "cut -d':' -f1,3 /etc/passwd",
      "grep -d':' -f1,3 /etc/passwd",
      "sort -t':' -k1,3 /etc/passwd",
      "head -n 1,3 /etc/passwd"
    ],
    ans: 0,
    exp: "`cut -d':' -f1,3` sets `:` as the field delimiter (`-d`) and outputs fields 1 and 3 (`-f`) from each line."
  },
  {
    id: "o2_em04",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "File Permissions (chmod, chown, ACL) & PS1/PS2",
    difficulty: "Easy",
    q: "What symbolic permissions are assigned to a file after running `chmod 644 notes.txt`?",
    options: [
      "rwxr-xr-x",
      "rw-r--r--",
      "rw-rw-rw-",
      "r--r--r--"
    ],
    ans: 1,
    exp: "Octal 6 = 4+2 (`rw-`), 4 = `r--`, 4 = `r--`, giving owner read/write and group/others read-only (`rw-r--r--`)."
  },
  {
    id: "o2_em05",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "File Permissions (chmod, chown, ACL) & PS1/PS2",
    difficulty: "Medium",
    q: "If a user's `umask` is `022`, what default permission mode is assigned to a newly created regular file (base permission `666`)?",
    options: [
      "755",
      "666",
      "644",
      "622"
    ],
    ans: 2,
    exp: "New files start with base mode `666` (no execute bit). Masking out `022` (`666 & ~022`) removes write access for group and others, resulting in `644`."
  },
  {
    id: "o2_em06",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "File Permissions (chmod, chown, ACL) & PS1/PS2",
    difficulty: "Medium",
    q: "Why is the Sticky Bit (`t`, seen in `drwxrwxrwt`) set on shared Linux directories like `/tmp`?",
    options: [
      "It makes every file inside `/tmp` automatically executable",
      "It hides `/tmp` from the `ls -la` command",
      "It permanently locks files so even root cannot delete them",
      "It prevents users from deleting or renaming files owned by other users inside that writable directory"
    ],
    ans: 3,
    exp: "With the sticky bit enabled (`chmod +t`), only the file owner, directory owner, or root can delete or rename a file in `/tmp`."
  },
  {
    id: "o2_em07",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Shell Variables, Wildcards, Meta characters, Command line args",
    difficulty: "Easy",
    q: "In Linux shell globbing (wildcards), which character matches EXACTLY one single character in a filename?",
    options: [
      "?",
      "*",
      "^",
      "$"
    ],
    ans: 0,
    exp: "`?` matches exactly one arbitrary character (e.g., `file?.txt` matches `file1.txt` but not `file12.txt`), whereas `*` matches zero or more characters."
  },
  {
    id: "o2_em08",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Shell Variables, Wildcards, Meta characters, Command line args",
    difficulty: "Medium",
    q: "In Bash, what does running `export APP_ENV=production` do compared to simply writing `APP_ENV=production`?",
    options: [
      "Saves the variable permanently into the Linux kernel source code",
      "Marks APP_ENV as an environment variable so it is inherited by child processes and scripts launched from the current shell",
      "Deletes APP_ENV automatically after one command",
      "Makes APP_ENV read-only for the root user only"
    ],
    ans: 1,
    exp: "Unexported variables stay local to the current shell; `export` promotes the variable into the environment passed down to spawned child processes."
  },
  {
    id: "o2_em09",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Decision Loops (if-else, case, while, until, for) & Regex",
    difficulty: "Easy",
    q: "Which keyword terminates an `if ... then ... else` conditional block in Bash shell scripting?",
    options: [
      "endif",
      "end",
      "fi",
      "done"
    ],
    ans: 2,
    exp: "Bash closes conditional `if` blocks with `fi` (`if` reversed), `case` blocks with `esac`, and loops with `done`."
  },
  {
    id: "o2_em10",
    module: "ossdm",
    sessionId: "o2",
    topic: "Linux & Shell Programming",
    subtopic: "Decision Loops (if-else, case, while, until, for) & Regex",
    difficulty: "Medium",
    q: "Which `awk` command prints the 2nd comma-separated column of every line in `students.csv`?",
    options: [
      "awk -d',' '{print $2}' students.csv",
      "awk -f',' 'echo $2' students.csv",
      "awk '{split $2}' students.csv",
      "awk -F',' '{print $2}' students.csv"
    ],
    ans: 3,
    exp: "`-F','` sets the input field separator (`FS`) to a comma, and `{print $2}` outputs the second field of each record."
  },

  // ============================================================
  // o3: Processes & CPU Scheduling (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "o3_em01",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Process vs Thread & Process Life Cycle",
    difficulty: "Easy",
    q: "Which kernel data structure stores a process's PID, current state, Program Counter, CPU registers, scheduling priority, and open file info?",
    options: [
      "PCB (Process Control Block)",
      "TLB (Translation Lookaside Buffer)",
      "FAT (File Allocation Table)",
      "DNS Cache"
    ],
    ans: 0,
    exp: "The OS maintains a Process Control Block (PCB) for every process as its complete execution snapshot and management record."
  },
  {
    id: "o3_em02",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Process vs Thread & Process Life Cycle",
    difficulty: "Medium",
    q: "Why is Context Switching considered pure overhead in an Operating System?",
    options: [
      "Because it doubles the size of the hard disk",
      "Because the CPU does no useful user-program work while saving the old process's PCB/registers and loading the next process's state",
      "Because it permanently deletes ready-queue entries",
      "Because it prevents threads from sharing heap memory"
    ],
    ans: 1,
    exp: "During a context switch, the CPU spends cycles strictly swapping execution contexts (and may lose cache/TLB locality) without executing application instructions."
  },
  {
    id: "o3_em03",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Preemptive vs Non-Preemptive Schedulers",
    difficulty: "Easy",
    q: "Which OS module actually hands control of the CPU to the process chosen by the Short-Term Scheduler?",
    options: [
      "Spooler",
      "Linker",
      "Dispatcher",
      "Compiler"
    ],
    ans: 2,
    exp: "The Dispatcher performs the context switch, switches to user mode, and jumps to the resume location; the delay incurred is called dispatch latency."
  },
  {
    id: "o3_em04",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Preemptive vs Non-Preemptive Schedulers",
    difficulty: "Medium",
    q: "What is the primary role of the Medium-Term Scheduler (Swapper)?",
    options: [
      "Selecting the next instruction inside the ALU pipeline",
      "Assigning MAC addresses to network cards",
      "Compiling C programs into object files",
      "Temporarily swapping suspended processes out of RAM to disk (and back later) to manage memory pressure and reduce the degree of multiprogramming"
    ],
    ans: 3,
    exp: "Medium-term scheduling improves the process mix and frees RAM when memory is overcommitted by swapping inactive processes out to backing store."
  },
  {
    id: "o3_em05",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Algorithms: FCFS, SJF, Priority, Round Robin",
    difficulty: "Easy",
    q: "Three processes P1 (burst 6 ms), P2 (burst 4 ms), and P3 (burst 2 ms) all arrive at t = 0 and execute in order P1, P2, P3 under FCFS. What is the average waiting time?",
    options: [
      "5.33 ms",
      "4.00 ms",
      "6.00 ms",
      "3.33 ms"
    ],
    ans: 0,
    exp: "Waiting times are P1 = 0 ms, P2 = 6 ms, P3 = 10 ms. Total = 16 ms, so average waiting time = 16 / 3 ≈ 5.33 ms."
  },
  {
    id: "o3_em06",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Algorithms: FCFS, SJF, Priority, Round Robin",
    difficulty: "Medium",
    q: "Two processes P1 (burst 5 ms) and P2 (burst 4 ms) arrive at t = 0 in order P1, P2 under Round Robin with time quantum q = 2 ms. At what time does P2 complete?",
    options: [
      "6 ms",
      "8 ms",
      "9 ms",
      "7 ms"
    ],
    ans: 1,
    exp: "Execution trace: P1 [0–2], P2 [2–4], P1 [4–6], P2 [6–8], P1 [8–9]. Thus P2 finishes at t = 8 ms."
  },
  {
    id: "o3_em07",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Belady's Anomaly",
    difficulty: "Medium",
    q: "Under FIFO page replacement for the reference string `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`, how do total page faults change when physical frames increase from 3 to 4?",
    options: [
      "They decrease from 10 to 7",
      "They remain constant at 8",
      "They increase from 9 to 10 (demonstrating Belady's Anomaly)",
      "They drop to 5 (one per distinct page)"
    ],
    ans: 2,
    exp: "With FIFO, 3 frames produce 9 faults whereas 4 frames produce 10 faults on this classic reference string—proving Belady's Anomaly concretely."
  },
  {
    id: "o3_em08",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "Belady's Anomaly",
    difficulty: "Easy",
    q: "If a process starts with empty memory frames and references a string containing `m` distinct pages, what is the minimum possible number of page faults when at least `m` frames are available?",
    options: [
      "0",
      "1",
      "2m",
      "m (one compulsory cold-start fault per distinct page)"
    ],
    ans: 3,
    exp: "Each distinct page must be loaded into RAM at least once on its first access (cold-start/compulsory miss), yielding a minimum of `m` faults."
  },
  {
    id: "o3_em09",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "fork(), waitpid(), exec(), Orphan & Zombie Processes",
    difficulty: "Easy",
    q: "Assuming every call succeeds, how many TOTAL processes (including the original parent process) exist after executing `fork(); fork(); fork();` sequentially?",
    options: [
      "8",
      "3",
      "4",
      "6"
    ],
    ans: 0,
    exp: "`n` sequential `fork()` calls yield 2^n total processes. For n = 3, 2^3 = 8 total processes (1 original parent + 7 newly created children)."
  },
  {
    id: "o3_em10",
    module: "ossdm",
    sessionId: "o3",
    topic: "Processes & CPU Scheduling",
    subtopic: "fork(), waitpid(), exec(), Orphan & Zombie Processes",
    difficulty: "Medium",
    q: "What is an 'Orphan' process in Linux/Unix, and what happens to it?",
    options: [
      "A terminated child whose parent never called wait()",
      "A still-running child process whose parent terminated before it; it is adopted (reparented) by init/systemd (PID 1)",
      "A process that executes exec() without calling fork()",
      "A kernel thread that disables paging permanently"
    ],
    ans: 1,
    exp: "Unlike a zombie (dead child awaiting reaping), an orphan is alive without its original parent and is adopted by PID 1 (init/systemd) or a subreaper."
  },

  // ============================================================
  // o4: Memory Management (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "o4_em01",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Continuous/Dynamic Allocation: First Fit, Best Fit, Worst Fit",
    difficulty: "Easy",
    q: "Which contiguous allocation strategy behaves like First Fit except that each new search begins from where the PREVIOUS allocation ended instead of from the start of memory?",
    options: [
      "Best Fit",
      "Worst Fit",
      "Next Fit",
      "Quick Fit"
    ],
    ans: 2,
    exp: "Next Fit keeps a roving pointer from the last allocated hole to avoid clustering searches and tiny fragments near the beginning of memory."
  },
  {
    id: "o4_em02",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Continuous/Dynamic Allocation: First Fit, Best Fit, Worst Fit",
    difficulty: "Medium",
    q: "Given free memory holes `[100, 500, 200, 300, 600]` KB, which hole is chosen for a `212 KB` process under the Best Fit algorithm?",
    options: [
      "200 KB hole",
      "500 KB hole",
      "600 KB hole",
      "300 KB hole"
    ],
    ans: 3,
    exp: "Best Fit picks the smallest hole large enough to hold 212 KB. Among 500, 300, and 600 KB, the 300 KB hole leaves the smallest leftover (88 KB)."
  },
  {
    id: "o4_em03",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Internal/External Fragmentation & Compaction",
    difficulty: "Easy",
    q: "Which statement accurately defines External Fragmentation?",
    options: [
      "Total free memory is sufficient to satisfy a request, but it is split into small non-contiguous holes so no single hole is large enough",
      "Unused bytes remain trapped inside a fixed-size block already allocated to a process",
      "A process exceeds its assigned CPU time quantum",
      "Disk cache blocks become corrupted during power loss"
    ],
    ans: 0,
    exp: "External fragmentation arises in variable-sized contiguous allocation when scattered free holes cannot be combined without compaction."
  },
  {
    id: "o4_em04",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Internal/External Fragmentation & Compaction",
    difficulty: "Medium",
    q: "In a paging system with a fixed page size of `4 KB`, a process requires `10 KB` of memory. How many frames are allocated and how much internal fragmentation occurs?",
    options: [
      "2 frames allocated, 2 KB internal fragmentation",
      "3 frames allocated, 2 KB internal fragmentation",
      "3 frames allocated, 0 KB internal fragmentation",
      "4 frames allocated, 6 KB internal fragmentation"
    ],
    ans: 1,
    exp: "10 KB needs ceil(10 / 4) = 3 frames (12 KB total), leaving 12 − 10 = 2 KB unused inside the last frame."
  },
  {
    id: "o4_em05",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Segmentation & Segmentation Table",
    difficulty: "Easy",
    q: "Which memory management scheme mirrors a programmer's logical view (code, stack, data, heap) using variable-sized blocks and suffers from External—but NOT Internal—Fragmentation?",
    options: [
      "Fixed-size Paging",
      "Demand Paging",
      "Segmentation",
      "Static Equal Partitioning"
    ],
    ans: 2,
    exp: "Because each segment is sized exactly to match its logical unit, segmentation avoids internal fragmentation but creates external fragmentation between variable segments."
  },
  {
    id: "o4_em06",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Segmentation & Segmentation Table",
    difficulty: "Medium",
    q: "If a Segment Table entry has Base = `2400` and Limit = `600`, what physical address corresponds to the logical address `(segment, offset = 350)`?",
    options: [
      "950",
      "2050",
      "3000",
      "2750"
    ],
    ans: 3,
    exp: "Since offset 350 < Limit 600, the access is valid and physical address = Base + offset = 2400 + 350 = 2750."
  },
  {
    id: "o4_em07",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Paging, Page Table, TLB (Translation Lookaside Buffer)",
    difficulty: "Easy",
    q: "Which hardware component translates logical (virtual) addresses generated by the CPU into physical RAM addresses at runtime?",
    options: [
      "MMU (Memory Management Unit)",
      "ALU (Arithmetic Logic Unit)",
      "BIOS",
      "Spooler"
    ],
    ans: 0,
    exp: "The MMU performs dynamic virtual-to-physical address translation using page tables, segment tables, and the TLB."
  },
  {
    id: "o4_em08",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Paging, Page Table, TLB (Translation Lookaside Buffer)",
    difficulty: "Medium",
    q: "In a paging system with a `32-bit` virtual address space and a `4 KB` page size, how many bits are used for the Virtual Page Number (VPN)?",
    options: [
      "12 bits",
      "20 bits",
      "16 bits",
      "24 bits"
    ],
    ans: 1,
    exp: "A 4 KB (2^12) page needs 12 offset bits, leaving 32 − 12 = 20 bits for the virtual page number."
  },
  {
    id: "o4_em09",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Dirty Bit, Shared Pages & Reentrant Code",
    difficulty: "Easy",
    q: "Which control bit in a page table entry tells the OS whether a page is currently loaded in physical RAM or still resides on disk?",
    options: [
      "Dirty Bit",
      "Parity Bit",
      "Valid-Invalid (Present) Bit",
      "Mode Bit"
    ],
    ans: 2,
    exp: "The valid-invalid (present) bit marks whether the page has a valid physical frame mapping in RAM; accessing an invalid valid-address entry triggers a page fault."
  },
  {
    id: "o4_em10",
    module: "ossdm",
    sessionId: "o4",
    topic: "Memory Management",
    subtopic: "Dirty Bit, Shared Pages & Reentrant Code",
    difficulty: "Medium",
    q: "What is the primary memory-saving benefit of Shared Pages (such as shared standard library code like `libc`)?",
    options: [
      "Each process stores two duplicate copies of every library in RAM",
      "Shared pages bypass the CPU instruction cache",
      "They prevent processes from opening files",
      "Multiple processes map their page table entries to the exact same physical code frames, avoiding redundant copies of read-only reentrant code"
    ],
    ans: 3,
    exp: "Sharing one physical copy of read-only library/executable code across many processes drastically reduces total RAM consumption."
  },

  // ============================================================
  // o5: Virtual Memory & Deadlock (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "o5_em01",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Demand Paging, Page Faults & Page Replacement Algorithms",
    difficulty: "Easy",
    q: "What key capability does Virtual Memory provide to applications?",
    options: [
      "Allows programs larger than available physical RAM to execute by loading only active pages into memory and storing inactive ones on disk",
      "Increases the physical clock frequency of DDR RAM sticks",
      "Eliminates the need for any secondary storage device",
      "Prevents all syntax errors during program compilation"
    ],
    ans: 0,
    exp: "Virtual memory separates logical user address space from physical RAM, enabling large programs and higher multiprogramming via demand paging."
  },
  {
    id: "o5_em02",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Demand Paging, Page Faults & Page Replacement Algorithms",
    difficulty: "Medium",
    q: "Given `3` initially empty frames and the reference string `1, 2, 3, 2, 4, 1, 3`, how many page faults occur under LRU (Least Recently Used) replacement?",
    options: [
      "5",
      "6",
      "7",
      "4"
    ],
    ans: 1,
    exp: "Faults occur on 1 [1], 2 [1,2], 3 [1,2,3]; 2 hits [1,3,2]; 4 faults evicting 1 [3,2,4]; 1 faults evicting 3 [2,4,1]; 3 faults evicting 2 [4,1,3] → 6 total faults."
  },
  {
    id: "o5_em03",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Demand Paging, Page Faults & Page Replacement Algorithms",
    difficulty: "Medium",
    q: "In Denning's Working Set model, what does the 'working set' of a process represent?",
    options: [
      "The total size of the compiled executable on disk",
      "The number of open TCP sockets owned by the process",
      "The set of pages referenced within the most recent Δ (working-set window) memory references, capturing its active locality",
      "The list of terminated child processes awaiting waitpid()"
    ],
    ans: 2,
    exp: "Ensuring each active process receives at least enough frames to hold its working set prevents excessive page faults and thrashing."
  },
  {
    id: "o5_em04",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock: 4 Necessary Conditions, Prevention & Avoidance",
    difficulty: "Easy",
    q: "Requiring every process to request and acquire ALL of its required resources before starting execution breaks which Coffman condition?",
    options: [
      "Mutual Exclusion",
      "No Preemption",
      "Circular Wait",
      "Hold and Wait"
    ],
    ans: 3,
    exp: "If a process acquires all resources up front (or releases held ones before requesting new ones), it never holds a resource while waiting for another."
  },
  {
    id: "o5_em05",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock: 4 Necessary Conditions, Prevention & Avoidance",
    difficulty: "Medium",
    q: "A system has `3` processes, each requiring a maximum of `4` instances of resource `R`. What is the MINIMUM number of instances of `R` needed to guarantee the system is deadlock-free?",
    options: [
      "10",
      "9",
      "12",
      "7"
    ],
    ans: 0,
    exp: "Worst-case near-deadlock gives every process (Max − 1) = 3 instances (3 × 3 = 9). Adding 1 more guarantees progress: 9 + 1 = 10 instances."
  },
  {
    id: "o5_em06",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock: 4 Necessary Conditions, Prevention & Avoidance",
    difficulty: "Easy",
    q: "What strategy does the 'Ostrich Algorithm' adopt for handling deadlocks?",
    options: [
      "Immediately terminating the highest-priority process every minute",
      "Ignoring the deadlock problem on the assumption that deadlocks are rare and prevention/detection overhead is too costly",
      "Running Banker's Algorithm before every memory read",
      "Forcing all processes to run strictly one at a time"
    ],
    ans: 1,
    exp: "General-purpose OSes often use the Ostrich approach for rare user-level deadlocks, trading theoretical perfection for much lower runtime overhead."
  },
  {
    id: "o5_em07",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Semaphores, Mutex, Producer-Consumer Problem",
    difficulty: "Easy",
    q: "What are the two classic atomic operations defined on a Semaphore?",
    options: [
      "open() and close()",
      "fork() and exec()",
      "wait() (P) and signal() (V)",
      "push() and pop()"
    ],
    ans: 2,
    exp: "Edsger Dijkstra defined atomic `P()` (`wait`/decrement) and `V()` (`signal`/increment) operations to synchronize access to shared resources safely."
  },
  {
    id: "o5_em08",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Semaphores, Mutex, Producer-Consumer Problem",
    difficulty: "Medium",
    q: "A counting semaphore `S` is initialized to `5`. If `8` `wait(S)` operations and `4` `signal(S)` operations are performed on it (using standard negative-value queuing semantics), what is the final value of `S`?",
    options: [
      "0",
      "-1",
      "3",
      "1"
    ],
    ans: 3,
    exp: "Each wait() decrements S by 1 and each signal() increments S by 1: 5 − 8 + 4 = 1."
  },
  {
    id: "o5_em09",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock vs Starvation",
    difficulty: "Easy",
    q: "In Shortest Job First (SJF) scheduling, what problem can a very long CPU-bound job experience if short jobs keep arriving continuously?",
    options: [
      "Starvation (indefinite postponement)",
      "Belady's Anomaly",
      "Deadlock with itself",
      "External Fragmentation"
    ],
    ans: 0,
    exp: "Continuous arrival of shorter jobs repeatedly preempts or precedes the long job, causing starvation even though the system keeps making progress."
  },
  {
    id: "o5_em10",
    module: "ossdm",
    sessionId: "o5",
    topic: "Virtual Memory & Deadlock",
    subtopic: "Deadlock vs Starvation",
    difficulty: "Medium",
    q: "In a Wait-For Graph (WFG) derived from a single-instance Resource Allocation Graph for deadlock detection, what do nodes represent and what does a cycle mean?",
    options: [
      "Nodes are disk blocks; a cycle indicates fragmentation",
      "Nodes are processes only; a directed cycle indicates that a deadlock exists",
      "Nodes are CPU cores; a cycle indicates optimal load balancing",
      "Nodes are virtual pages; a cycle indicates thrashing"
    ],
    ans: 1,
    exp: "A WFG collapses resource nodes into process-to-process wait edges; for single-instance resources, any cycle proves deadlock."
  },

  // ============================================================
  // s1: Git & GitHub (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "s1_em01",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Working Directory, Staging Area, Local Repo",
    difficulty: "Easy",
    q: "Which special file in a Git repository specifies intentionally untracked files and folders (such as `node_modules/`, `target/`, or `.env`) that Git should ignore?",
    options: [
      ".gitexclude",
      ".gitconfig",
      ".gitignore",
      ".gitattributes"
    ],
    ans: 2,
    exp: "Patterns listed in `.gitignore` prevent Git from tracking build outputs, dependencies, logs, and local secret files."
  },
  {
    id: "s1_em02",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Working Directory, Staging Area, Local Repo",
    difficulty: "Easy",
    q: "Which Git command temporarily shelves uncommitted changes from your working directory so you can switch branches cleanly and reapply them later?",
    options: [
      "git freeze",
      "git shelter",
      "git pause",
      "git stash"
    ],
    ans: 3,
    exp: "`git stash` saves tracked uncommitted modifications onto a stash stack and cleans the working tree; `git stash pop` restores them later."
  },
  {
    id: "s1_em03",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Working Directory, Staging Area, Local Repo",
    difficulty: "Medium",
    q: "What does `git reset --mixed HEAD~1` (Git's default reset mode) do?",
    options: [
      "Moves HEAD back one commit and unstages the commit's changes while keeping the edits safely in your Working Directory",
      "Permanently deletes all modified files from disk",
      "Keeps all undone changes staged in the Index",
      "Creates a new revert commit on GitHub"
    ],
    ans: 0,
    exp: "`--mixed` resets HEAD and the staging area (index) to the target commit, leaving your working-tree file modifications intact."
  },
  {
    id: "s1_em04",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "git init, add, commit, status, log",
    difficulty: "Easy",
    q: "Which Git command displays your current branch along with which files are staged, modified-but-unstaged, or untracked?",
    options: [
      "git check",
      "git status",
      "git inspect",
      "git info"
    ],
    ans: 1,
    exp: "`git status` summarizes the exact state of the Working Directory and Staging Area relative to `HEAD`."
  },
  {
    id: "s1_em05",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "git init, add, commit, status, log",
    difficulty: "Medium",
    q: "Which command configures your Git author name globally for all repositories under your user account?",
    options: [
      "git set user.name \"Asha\"",
      "git init --author \"Asha\"",
      "git config --global user.name \"Asha\"",
      "git commit --author-global \"Asha\""
    ],
    ans: 2,
    exp: "`git config --global` writes settings to `~/.gitconfig`, applying the specified identity across all local repositories."
  },
  {
    id: "s1_em06",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "git init, add, commit, status, log",
    difficulty: "Medium",
    q: "Which command safely undoes an already-pushed commit on a shared branch by creating a NEW commit that applies the exact opposite changes?",
    options: [
      "git reset --hard",
      "git rm --commit",
      "git clean -fd",
      "git revert <commit-hash>"
    ],
    ans: 3,
    exp: "`git revert` preserves history by recording a compensating inverse commit, making it safe for shared remote branches."
  },
  {
    id: "s1_em07",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Branching, Merging & Conflict Resolution",
    difficulty: "Easy",
    q: "Which command lists all local branches and marks the currently active branch with an asterisk (`*`)?",
    options: [
      "git branch",
      "git status --all",
      "git list-branches",
      "git show --branches"
    ],
    ans: 0,
    exp: "Running `git branch` with no arguments prints local branch names, highlighting the checked-out branch with `*`."
  },
  {
    id: "s1_em08",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "Branching, Merging & Conflict Resolution",
    difficulty: "Medium",
    q: "What is the difference between `git branch -d feature` and `git branch -D feature`?",
    options: [
      "`-d` deletes remote branches; `-D` deletes local branches",
      "`-d` refuses to delete if unmerged (safe delete); `-D` force-deletes the branch even with unmerged commits",
      "`-d` renames the branch; `-D` merges it into main",
      "There is no difference"
    ],
    ans: 1,
    exp: "`-D` is shorthand for `--delete --force`, overriding Git's safety check that blocks deletion of unmerged branches."
  },
  {
    id: "s1_em09",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "GitHub: clone, push, pull",
    difficulty: "Easy",
    q: "Which command downloads an entire remote GitHub repository (including commit history) into a new local folder and sets `origin` automatically?",
    options: [
      "git init <url>",
      "git push <url>",
      "git clone <url>",
      "git merge <url>"
    ],
    ans: 2,
    exp: "`git clone <url>` creates a full local repository mirror, checks out the default branch, and configures `origin` pointing to the URL."
  },
  {
    id: "s1_em10",
    module: "ossdm",
    sessionId: "s1",
    topic: "Git & GitHub",
    subtopic: "GitHub: clone, push, pull",
    difficulty: "Medium",
    q: "Which command prints all configured remote names (such as `origin`) along with their fetch and push URLs?",
    options: [
      "git status -r",
      "git config --url",
      "git log --remotes",
      "git remote -v"
    ],
    ans: 3,
    exp: "`git remote -v` (verbose) lists each remote alias paired with its corresponding fetch and push repository URLs."
  },

  // ============================================================
  // s2: Software Engineering & UML (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "s2_em01",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "SDLC Models & Requirements Engineering",
    difficulty: "Easy",
    q: "Which sequential SDLC model is best suited ONLY for projects where requirements are crystal clear, fixed, and unlikely to change?",
    options: [
      "Waterfall Model",
      "Agile Scrum",
      "Spiral Model",
      "Evolutionary Prototyping"
    ],
    ans: 0,
    exp: "The Waterfall Model flows linearly through phases and struggles when requirements change midway, making it suitable only for well-understood, stable projects."
  },
  {
    id: "s2_em02",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "SDLC Models & Requirements Engineering",
    difficulty: "Easy",
    q: "Which SDLC approach builds an early, simplified working mockup specifically to clarify ambiguous user requirements and collect feedback quickly?",
    options: [
      "Big Bang Model",
      "Prototyping Model",
      "V-Model",
      "Waterfall Model"
    ],
    ans: 1,
    exp: "Prototyping lets customers interact with a quick mockup early, resolving misunderstandings before investing in full-scale development."
  },
  {
    id: "s2_em03",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "SDLC Models & Requirements Engineering",
    difficulty: "Medium",
    q: "Updating an existing working application so it continues to run properly after migrating from Windows Server to Linux or upgrading the DBMS is an example of:",
    options: [
      "Corrective Maintenance",
      "Preventive Maintenance",
      "Adaptive Maintenance",
      "Emergency Maintenance"
    ],
    ans: 2,
    exp: "Adaptive maintenance adjusts software to changes in its operating environment (OS, hardware, cloud, laws), whereas corrective fixes defects."
  },
  {
    id: "s2_em04",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Design: Modularity, Cohesion, Coupling, Layering",
    difficulty: "Easy",
    q: "Which type of Coupling is considered the BEST (loosest and most desirable) between software modules?",
    options: [
      "Content Coupling",
      "Common (Global) Coupling",
      "Control Coupling",
      "Data Coupling"
    ],
    ans: 3,
    exp: "Data coupling occurs when modules share only the exact primitive/simple data parameters they need, minimizing hidden dependencies."
  },
  {
    id: "s2_em05",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Design: Modularity, Cohesion, Coupling, Layering",
    difficulty: "Medium",
    q: "What is Coincidental Cohesion?",
    options: [
      "The weakest (worst) cohesion, where unrelated functions are arbitrarily grouped into the same module with no logical connection",
      "The strongest cohesion, where every line serves one exact task",
      "Grouping functions solely because they run at system startup",
      "Passing data sequentially from one function's output to the next"
    ],
    ans: 0,
    exp: "Coincidental cohesion (e.g., a catch-all `MiscUtils` class full of unrelated helpers) reduces readability and reuse."
  },
  {
    id: "s2_em06",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Design: Modularity, Cohesion, Coupling, Layering",
    difficulty: "Medium",
    q: "When module A passes an entire composite object (like a full `Customer` record) to module B even though B only reads the `city` field, this is called:",
    options: [
      "Data Coupling",
      "Stamp Coupling",
      "Content Coupling",
      "Functional Coupling"
    ],
    ans: 1,
    exp: "Stamp coupling shares a composite data structure when only a subset of its fields is needed, exposing unnecessary structure details."
  },
  {
    id: "s2_em07",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Function-Oriented vs Object-Oriented Design",
    difficulty: "Easy",
    q: "In Structured Analysis, what is a Level-0 Data Flow Diagram (DFD) also known as?",
    options: [
      "Sequence Diagram",
      "Deployment Diagram",
      "Context Diagram",
      "Class Diagram"
    ],
    ans: 2,
    exp: "A Context Diagram (Level-0 DFD) draws the entire system as a single high-level process showing data flows to and from external entities."
  },
  {
    id: "s2_em08",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "Function-Oriented vs Object-Oriented Design",
    difficulty: "Medium",
    q: "Which SOLID Object-Oriented Design principle states that classes should be 'open for extension, but closed for modification'?",
    options: [
      "Single Responsibility Principle (SRP)",
      "Dependency Inversion Principle (DIP)",
      "Interface Segregation Principle (ISP)",
      "Open/Closed Principle (OCP)"
    ],
    ans: 3,
    exp: "OCP encourages adding new behavior via inheritance/polymorphism/plugins rather than editing already-tested existing source code."
  },
  {
    id: "s2_em09",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "UML Diagrams & Coding Conventions",
    difficulty: "Easy",
    q: "Which UML diagram is a static structural diagram depicting classes, their attributes, methods, and relationships?",
    options: [
      "Class Diagram",
      "Activity Diagram",
      "State Machine Diagram",
      "Sequence Diagram"
    ],
    ans: 0,
    exp: "Class Diagrams capture the static blueprint of an object-oriented system, including visibility modifiers (`+`, `-`, `#`) and relationships."
  },
  {
    id: "s2_em10",
    module: "ossdm",
    sessionId: "s2",
    topic: "Software Engineering & UML",
    subtopic: "UML Diagrams & Coding Conventions",
    difficulty: "Medium",
    q: "In a UML Class Diagram, what does a solid line ending with a hollow (unfilled) triangle arrowhead pointing to another class denote?",
    options: [
      "Composition",
      "Generalization (Inheritance / IS-A relationship)",
      "Aggregation",
      "Dependency"
    ],
    ans: 1,
    exp: "A solid line with a hollow triangular arrowhead represents inheritance (generalization) from a subclass pointing up to its superclass."
  },

  // ============================================================
  // s3: Agile, Scrum & Jira (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "s3_em01",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Agile Manifesto, Components & Benefits",
    difficulty: "Easy",
    q: "How many guiding principles accompany the 4 core values of the Agile Manifesto?",
    options: [
      "4",
      "7",
      "12",
      "20"
    ],
    ans: 2,
    exp: "The Agile Manifesto consists of 4 foundational values and 12 supporting principles focused on customer satisfaction, collaboration, and adaptability."
  },
  {
    id: "s3_em02",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Agile Manifesto, Components & Benefits",
    difficulty: "Easy",
    q: "Which format represents the standard Agile User Story template?",
    options: [
      "CREATE TABLE <name> AS <columns>",
      "IF <condition> THEN <fix> ELSE <reject>",
      "Step 1: Code, Step 2: Skip Tests, Step 3: Ship",
      "As a <role/user>, I want <goal/feature>, so that <benefit/value>"
    ],
    ans: 3,
    exp: "This classic template keeps requirements concise and centered on who wants a capability and why it delivers business value."
  },
  {
    id: "s3_em03",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Agile Manifesto, Components & Benefits",
    difficulty: "Medium",
    q: "According to the Agile Manifesto, 'Customer collaboration' is valued over:",
    options: [
      "Contract negotiation",
      "Working software",
      "Responding to change",
      "Individuals and interactions"
    ],
    ans: 0,
    exp: "The four Agile pairs are: Individuals & interactions > Processes & tools; Working software > Comprehensive documentation; Customer collaboration > Contract negotiation; Responding to change > Following a plan."
  },
  {
    id: "s3_em04",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Agile Manifesto, Components & Benefits",
    difficulty: "Medium",
    q: "What does 'Velocity' measure in an Agile Scrum team?",
    options: [
      "How many lines of code each individual developer types per hour",
      "The total amount of work (typically in Story Points) completed by the team in a Sprint, used for forecasting future Sprint capacity",
      "Server network latency between GitHub and Jenkins",
      "The percentage of bugs discovered by customers"
    ],
    ans: 1,
    exp: "Velocity helps a single team predict how many story points it can realistically commit to in upcoming sprints; it should not be used to rank or compare different teams."
  },
  {
    id: "s3_em05",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Scrum Roles, Events, Artifacts & XP",
    difficulty: "Easy",
    q: "Which Scrum accountability acts as a servant-leader who coaches the team on Scrum practices, facilitates events, and helps remove impediments?",
    options: [
      "Product Owner",
      "QA Analyst",
      "Scrum Master",
      "Database Administrator"
    ],
    ans: 2,
    exp: "The Scrum Master ensures Scrum is understood and enacted, removing organizational blockers so the team stays productive."
  },
  {
    id: "s3_em06",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Scrum Roles, Events, Artifacts & XP",
    difficulty: "Easy",
    q: "According to the Scrum Guide, what is the maximum duration of a single Sprint?",
    options: [
      "3 months",
      "6 months",
      "1 year",
      "1 month (4 weeks) or less"
    ],
    ans: 3,
    exp: "Sprints are fixed-length iterations of one month or less (most commonly 2 weeks) to maintain tight feedback loops and limit risk."
  },
  {
    id: "s3_em07",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Scrum Roles, Events, Artifacts & XP",
    difficulty: "Medium",
    q: "What is the purpose of the 'Definition of Done' (DoD) in Scrum?",
    options: [
      "A shared formal description of quality standards (e.g., code reviewed, tests passing, docs updated) that an Increment must meet to be considered complete",
      "A list of employees leaving the company",
      "A rigid 6-month project budget document",
      "A button in Jira that deletes a project"
    ],
    ans: 0,
    exp: "The DoD creates transparency by giving everyone the exact same understanding of what 'complete' and potentially shippable mean."
  },
  {
    id: "s3_em08",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Atlassian Jira: Projects, Tasks, Sub-tasks & Sprints",
    difficulty: "Easy",
    q: "In Atlassian Jira, which standard issue type specifically tracks a software defect or problem that impairs product functionality?",
    options: [
      "Epic",
      "Bug",
      "Sprint",
      "Component"
    ],
    ans: 1,
    exp: "Jira uses the `Bug` issue type to record reproducible defects, severity/priority, reproduction steps, and fix status."
  },
  {
    id: "s3_em09",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Atlassian Jira: Projects, Tasks, Sub-tasks & Sprints",
    difficulty: "Medium",
    q: "What is JQL in Atlassian Jira?",
    options: [
      "Java Queue Library for Jenkins plugins",
      "JSON Quality Linter for frontend builds",
      "Jira Query Language — a structured syntax used to search and filter issues precisely across projects",
      "JavaScript Quick Loader for dashboards"
    ],
    ans: 2,
    exp: "JQL enables powerful queries such as `project = WEB AND status = \"In Progress\" AND priority = High` for boards, dashboards, and reports."
  },
  {
    id: "s3_em10",
    module: "ossdm",
    sessionId: "s3",
    topic: "Agile, Scrum & Jira",
    subtopic: "Atlassian Jira: Projects, Tasks, Sub-tasks & Sprints",
    difficulty: "Medium",
    q: "How does a Product Backlog differ from a Sprint Backlog in Scrum and Jira?",
    options: [
      "Product Backlog is deleted after every Sprint; Sprint Backlog stays forever",
      "They are identical lists with different names",
      "Sprint Backlog contains only completed Bugs from last year",
      "Product Backlog is the ordered master list of all future product work; Sprint Backlog is the subset selected for the current Sprint plus the plan to deliver it"
    ],
    ans: 3,
    exp: "During Sprint Planning, the team pulls top-priority Product Backlog items into the Sprint Backlog to commit toward the Sprint Goal."
  },

  // ============================================================
  // s4: DevOps, Docker & Kubernetes (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "s4_em01",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "DevOps Ecosystem & Phases",
    difficulty: "Easy",
    q: "Why are Docker Containers significantly lighter and faster to start than traditional Virtual Machines (VMs)?",
    options: [
      "Containers share the host OS kernel directly using isolation primitives, whereas VMs boot a full separate guest OS atop a hypervisor",
      "Containers cannot run any network services",
      "VMs do not use RAM or CPU cores",
      "Containers run directly inside the monitor hardware"
    ],
    ans: 0,
    exp: "By sharing the host kernel via Linux namespaces and cgroups, containers skip full OS boot overhead and consume far less disk and memory."
  },
  {
    id: "s4_em02",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "DevOps Ecosystem & Phases",
    difficulty: "Medium",
    q: "What is the primary goal of Continuous Monitoring (e.g., Prometheus, Grafana, ELK) in the DevOps lifecycle?",
    options: [
      "Replacing Git version control in production",
      "Collecting real-time metrics, logs, and alerts from deployed systems to detect outages/bottlenecks early and feed insights back into planning",
      "Writing CSS styles for frontend forms",
      "Blocking all developer commits after 5 PM"
    ],
    ans: 1,
    exp: "Continuous monitoring closes the DevOps feedback loop, enabling fast incident response, SLA tracking, and data-driven improvements."
  },
  {
    id: "s4_em03",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Architecture, Dockerfile, Container Lifecycle & YAML",
    difficulty: "Easy",
    q: "Which command builds a Docker image named `myapp:v1` using the `Dockerfile` located in the current directory?",
    options: [
      "docker create myapp:v1 .",
      "docker run -b myapp:v1",
      "docker build -t myapp:v1 .",
      "docker make myapp:v1"
    ],
    ans: 2,
    exp: "`docker build -t <name>:<tag> <context>` builds an image from the Dockerfile in `.` (current directory) and tags it `myapp:v1`."
  },
  {
    id: "s4_em04",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Architecture, Dockerfile, Container Lifecycle & YAML",
    difficulty: "Easy",
    q: "Which flag in `docker run` launches a container in detached (background) mode and prints its container ID?",
    options: [
      "-b",
      "-bg",
      "-silent",
      "-d"
    ],
    ans: 3,
    exp: "`docker run -d nginx` runs the container in the background so your terminal prompt returns immediately."
  },
  {
    id: "s4_em05",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Architecture, Dockerfile, Container Lifecycle & YAML",
    difficulty: "Medium",
    q: "Which Dockerfile instruction sets the default directory inside the image for subsequent `RUN`, `CMD`, `ENTRYPOINT`, `COPY`, and `ADD` instructions?",
    options: [
      "WORKDIR",
      "CD",
      "DIR",
      "BASEDIR"
    ],
    ans: 0,
    exp: "`WORKDIR /app` creates the directory if missing and sets it as the persistent working directory for following layers and container startup."
  },
  {
    id: "s4_em06",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Swarm, Docker Stack",
    difficulty: "Easy",
    q: "Which command initializes a new Docker Swarm cluster on the current Docker host, making it the first manager node?",
    options: [
      "docker cluster start",
      "docker swarm init",
      "docker stack new",
      "docker node enable"
    ],
    ans: 1,
    exp: "`docker swarm init` enables Swarm mode on the node and outputs the join token command for adding worker or additional manager nodes."
  },
  {
    id: "s4_em07",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Docker Swarm, Docker Stack",
    difficulty: "Medium",
    q: "Which Docker Swarm command scales an existing service named `web` to run `5` identical container replicas?",
    options: [
      "docker replica web 5",
      "docker swarm grow web=5",
      "docker service scale web=5",
      "docker build --replicas=5 web"
    ],
    ans: 2,
    exp: "`docker service scale web=5` updates the desired replica count of service `web`, and Swarm schedules tasks across healthy cluster nodes."
  },
  {
    id: "s4_em08",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Kubernetes: Cluster, Services, Dashboard & Deployment",
    difficulty: "Easy",
    q: "What is the standard command-line tool used to communicate with the Kubernetes API server and manage cluster resources?",
    options: [
      "kubecli",
      "k8srun",
      "dockerctl",
      "kubectl"
    ],
    ans: 3,
    exp: "`kubectl` executes commands such as `kubectl get pods`, `kubectl apply -f deploy.yaml`, and `kubectl logs <pod>` against a cluster."
  },
  {
    id: "s4_em09",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Kubernetes: Cluster, Services, Dashboard & Deployment",
    difficulty: "Medium",
    q: "Which Kubernetes component runs on EVERY worker node and ensures that containers described in PodSpecs are running and healthy?",
    options: [
      "kubelet",
      "etcd",
      "kube-scheduler",
      "kube-controller-manager"
    ],
    ans: 0,
    exp: "The `kubelet` node agent receives PodSpecs from the API server and manages container execution through the container runtime."
  },
  {
    id: "s4_em10",
    module: "ossdm",
    sessionId: "s4",
    topic: "DevOps, Docker & Kubernetes",
    subtopic: "Kubernetes: Cluster, Services, Dashboard & Deployment",
    difficulty: "Medium",
    q: "Which Kubernetes `Service` type is the default and exposes Pods strictly on an INTERNAL cluster IP unreachable from outside the cluster?",
    options: [
      "LoadBalancer",
      "ClusterIP",
      "NodePort",
      "Ingress"
    ],
    ans: 1,
    exp: "`ClusterIP` gives a Service a stable virtual IP accessible only within the Kubernetes cluster, ideal for internal microservices and databases."
  },

  // ============================================================
  // s5: Software Testing Overview (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "s5_em01",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Verification vs Validation, QA vs QC vs Testing",
    difficulty: "Easy",
    q: "In software testing terminology, which sequence correctly orders Error, Defect (Bug), and Failure?",
    options: [
      "Failure causes a Defect which causes an Error",
      "Defect and Error are always observed only by end users",
      "A human Error introduces a Defect (Bug) in the code, which may cause an observable Failure during execution",
      "Failures occur only before coding begins"
    ],
    ans: 2,
    exp: "A developer makes an Error (mistake), resulting in a Defect/Bug inside an artifact; executing that defect produces a runtime Failure."
  },
  {
    id: "s5_em02",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Verification vs Validation, QA vs QC vs Testing",
    difficulty: "Easy",
    q: "Software Testing is properly considered a subset of which broader quality discipline?",
    options: [
      "Database Normalization",
      "Network Routing",
      "Project Budgeting",
      "Quality Control (QC)"
    ],
    ans: 3,
    exp: "QC verifies product quality through reviews, inspections, and testing; testing is the execution-focused activity inside QC (which sits under broader QA)."
  },
  {
    id: "s5_em03",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Verification vs Validation, QA vs QC vs Testing",
    difficulty: "Medium",
    q: "According to the classic 'Pesticide Paradox' principle in software testing, what happens if you run the exact same set of test cases repeatedly over time?",
    options: [
      "Eventually those tests stop discovering new defects, so test suites must be regularly reviewed and expanded",
      "Every remaining bug disappears automatically",
      "Test execution becomes 100% immune to regressions",
      "Software achieves guaranteed zero-defect status"
    ],
    ans: 0,
    exp: "Just like pests develop resistance to the same spray, unchanged test cases miss newly introduced defects and must evolve with the application."
  },
  {
    id: "s5_em04",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "STLC & V-Model",
    difficulty: "Easy",
    q: "In the V-Model, which testing level pairs directly with Detailed (Low-Level) Design / module coding?",
    options: [
      "Acceptance Testing",
      "Unit Testing",
      "System Testing",
      "Alpha Testing"
    ],
    ans: 1,
    exp: "Detailed/Low-Level Design maps to Unit Testing, High-Level Design maps to Integration Testing, and Business Requirements map to Acceptance Testing."
  },
  {
    id: "s5_em05",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "STLC & V-Model",
    difficulty: "Medium",
    q: "In STLC, how do Entry Criteria differ from Exit Criteria?",
    options: [
      "Entry Criteria apply only to production; Exit Criteria apply only to code reviews",
      "They mean the exact same thing in test plans",
      "Entry Criteria specify conditions that must be met to START a test phase; Exit Criteria specify conditions required to COMPLETE and sign off that phase",
      "Entry Criteria count lines of code; Exit Criteria format logs"
    ],
    ans: 2,
    exp: "Examples: Entry = test environment ready & smoke passed; Exit = 100% critical test cases executed & zero unresolved high-severity defects."
  },
  {
    id: "s5_em06",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "STLC & V-Model",
    difficulty: "Medium",
    q: "Which statement accurately distinguishes Defect Severity from Defect Priority?",
    options: [
      "Severity sets the developer's salary; Priority measures RAM usage",
      "They are strictly identical values in Jira",
      "Severity is set by end users; Priority is always computed by compilers",
      "Severity measures the technical impact of a defect on the system; Priority measures how urgently the business needs it fixed"
    ],
    ans: 3,
    exp: "For example, a misspelled company logo on the home page may have Low Severity (minor technical impact) but High Priority (major brand visibility)."
  },
  {
    id: "s5_em07",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Manual vs Automation, White/Black/Grey-box Testing",
    difficulty: "Easy",
    q: "Which testing approach inspects internal source code, control flows, loops, and branches directly (commonly used during Unit Testing)?",
    options: [
      "White-box Testing",
      "Black-box Testing",
      "Usability Testing",
      "Compatibility Testing"
    ],
    ans: 0,
    exp: "White-box (structural/glass-box) testing designs test cases from internal code logic to achieve metrics like statement or branch coverage."
  },
  {
    id: "s5_em08",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Manual vs Automation, White/Black/Grey-box Testing",
    difficulty: "Medium",
    q: "Which black-box test design technique divides input values into valid and invalid groups so that testing one representative value from each group covers the class?",
    options: [
      "Branch Coverage",
      "Equivalence Partitioning",
      "Mutation Testing",
      "Static Code Analysis"
    ],
    ans: 1,
    exp: "Equivalence Partitioning trims redundant tests by grouping inputs expected to behave identically; it is commonly paired with Boundary Value Analysis."
  },
  {
    id: "s5_em09",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Functional vs Non-Functional Testing",
    difficulty: "Easy",
    q: "What is 'Sanity Testing'?",
    options: [
      "A 48-hour stress test simulating 100,000 concurrent users",
      "Checking UI color contrast for accessibility compliance",
      "A narrow, focused functional check performed after minor changes or bug fixes to confirm the specific updated feature works before deeper testing",
      "Writing unit tests before production code"
    ],
    ans: 2,
    exp: "Unlike broad Smoke testing, Sanity testing is a quick, targeted subset verification confirming a specific patch or module behaves rationally."
  },
  {
    id: "s5_em10",
    module: "ossdm",
    sessionId: "s5",
    topic: "Software Testing Overview",
    subtopic: "Functional vs Non-Functional Testing",
    difficulty: "Medium",
    q: "Which non-functional testing type evaluates how intuitive, easy to learn, and user-friendly an application's interface is for end users?",
    options: [
      "Volume Testing",
      "Recovery Testing",
      "Regression Testing",
      "Usability Testing"
    ],
    ans: 3,
    exp: "Usability testing measures user experience factors such as navigation clarity, learnability, error messaging, and task completion ease."
  },

  // ============================================================
  // s6: Selenium Automation (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "s6_em01",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Selenium WebDriver",
    difficulty: "Easy",
    q: "Which component of the Selenium suite enables running tests in parallel across multiple browsers, versions, and remote operating systems using a Hub/Router and Nodes?",
    options: [
      "Selenium Grid",
      "Selenium IDE",
      "Selenium RC",
      "Selenium Maven"
    ],
    ans: 0,
    exp: "Selenium Grid distributes WebDriver test sessions across connected Node machines to accelerate cross-browser and parallel testing."
  },
  {
    id: "s6_em02",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Selenium WebDriver",
    difficulty: "Easy",
    q: "Which `WebDriver` method opens a specified webpage URL in the browser and waits for the initial page load to complete?",
    options: [
      "driver.openUrl(\"https://example.com\")",
      "driver.get(\"https://example.com\")",
      "driver.loadPage(\"https://example.com\")",
      "driver.fetch(\"https://example.com\")"
    ],
    ans: 1,
    exp: "`driver.get(url)` navigates directly to the target URL and waits until the browser finishes loading the page."
  },
  {
    id: "s6_em03",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Selenium WebDriver",
    difficulty: "Medium",
    q: "How does an Implicit Wait behave in Selenium WebDriver?",
    options: [
      "It pauses execution unconditionally for the full duration on every single line",
      "It only applies to JavaScript alert popups",
      "It configures a global maximum polling timeout for `findElement`/`findElements` before throwing `NoSuchElementException`",
      "It automatically clicks retry buttons inside modals"
    ],
    ans: 2,
    exp: "An implicit wait applies globally for the session; as soon as an element appears in the DOM before the timeout expires, execution resumes immediately."
  },
  {
    id: "s6_em04",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Selenium WebDriver",
    difficulty: "Medium",
    q: "How do you accept or dismiss a JavaScript browser confirmation popup (`alert` / `confirm`) in Selenium WebDriver?",
    options: [
      "driver.findElement(By.id(\"alert\")).close()",
      "driver.getWindowHandle().dismiss()",
      "new Select(alert).click()",
      "driver.switchTo().alert() followed by .accept() or .dismiss()"
    ],
    ans: 3,
    exp: "`driver.switchTo().alert()` returns an `Alert` object exposing `accept()`, `dismiss()`, `getText()`, and `sendKeys()`."
  },
  {
    id: "s6_em05",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Locators: ID, name, class, tag name, XPath",
    difficulty: "Easy",
    q: "Which Selenium locator matches an HTML anchor `<a>` element using its EXACT full visible hyperlink text?",
    options: [
      "By.linkText()",
      "By.href()",
      "By.tagName()",
      "By.anchor()"
    ],
    ans: 0,
    exp: "`By.linkText()` matches the complete anchor text (e.g., \"Sign In\"), while `By.partialLinkText()` matches a substring."
  },
  {
    id: "s6_em06",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Locators: ID, name, class, tag name, XPath",
    difficulty: "Easy",
    q: "Which Selenium locator targets an element directly by a single value from its HTML `class` attribute?",
    options: [
      "By.name()",
      "By.className()",
      "By.id()",
      "By.value()"
    ],
    ans: 1,
    exp: "`By.className(\"btn-primary\")` locates elements having that class name (compound space-separated class lists require CSS selectors or XPath)."
  },
  {
    id: "s6_em07",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Locators: ID, name, class, tag name, XPath",
    difficulty: "Medium",
    q: "Which HTML element does the locator `By.cssSelector(\"input#email\")` target?",
    options: [
      "An `<input>` element with class=\"email\"",
      "Any element containing the word email in its inner text",
      "An `<input>` element with id=\"email\"",
      "A `<form>` element named email"
    ],
    ans: 2,
    exp: "In CSS selectors, `#` selects an `id` attribute and `.` selects a `class` attribute, so `input#email` matches `<input id=\"email\">`."
  },
  {
    id: "s6_em08",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Interactions: text, radio, checkbox, dropdown, mouse/keyboard",
    difficulty: "Easy",
    q: "Which `WebElement` method retrieves the visible inner text rendered inside an HTML element such as an `<h1>` heading or error banner?",
    options: [
      "getValue()",
      "getContent()",
      "readLabel()",
      "getText()"
    ],
    ans: 3,
    exp: "`element.getText()` returns the visible, CSS-rendered inner text of the element and its descendants."
  },
  {
    id: "s6_em09",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Interactions: text, radio, checkbox, dropdown, mouse/keyboard",
    difficulty: "Medium",
    q: "When using Selenium's `Select` helper on `<option value=\"IN\">India</option>`, which method chooses the option specifically by its HTML `value` attribute (\"IN\")?",
    options: [
      "selectByValue(\"IN\")",
      "selectByVisibleText(\"IN\")",
      "selectByIndex(\"IN\")",
      "selectByName(\"IN\")"
    ],
    ans: 0,
    exp: "`selectByValue(\"IN\")` matches the `value` attribute, whereas `selectByVisibleText(\"India\")` matches the label displayed to users."
  },
  {
    id: "s6_em10",
    module: "ossdm",
    sessionId: "s6",
    topic: "Selenium Automation",
    subtopic: "Interactions: text, radio, checkbox, dropdown, mouse/keyboard",
    difficulty: "Medium",
    q: "Using Selenium's `Actions` class, which call correctly double-clicks a target `WebElement`?",
    options: [
      "element.clickTwice()",
      "actions.doubleClick(element).perform()",
      "actions.contextClick(element).execute()",
      "driver.doubleClick(element)"
    ],
    ans: 1,
    exp: "Complex gestures are built via `Actions` (`doubleClick`, `contextClick`, `moveToElement`, `dragAndDrop`) and only run once `.perform()` is called."
  },

  // ============================================================
  // s7: CI/CD Pipeline & Jenkins (10 new MCQs: 5E, 5M)
  // ============================================================
  {
    id: "s7_em01",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Delivery Pipeline Concepts",
    difficulty: "Easy",
    q: "What is a 'Build Artifact' in a CI/CD delivery pipeline?",
    options: [
      "A meeting invite for Sprint Planning",
      "A temporary comment left inside a pull request",
      "The compiled, packaged, versioned output (e.g., JAR, WAR, ZIP, or Docker image) generated by the build stage for testing and deployment",
      "A list of unmerged developer branches"
    ],
    ans: 2,
    exp: "Artifacts are stored in repositories like Nexus, Artifactory, or Docker Hub so downstream QA and deployment stages reuse the exact verified binary."
  },
  {
    id: "s7_em02",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Delivery Pipeline Concepts",
    difficulty: "Easy",
    q: "Why is 'Continuous Feedback' (emails, Slack alerts, dashboards, test reports) critical in a CI/CD pipeline?",
    options: [
      "It eliminates the need for version control",
      "It slows down commits deliberately",
      "It disables automated test suites during nights",
      "It notifies developers immediately when a build or test breaks so issues are fixed while context is fresh"
    ],
    ans: 3,
    exp: "Fast, automated feedback prevents broken code from piling up on shared branches and minimizes mean time to recovery (MTTR)."
  },
  {
    id: "s7_em03",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Delivery Pipeline Concepts",
    difficulty: "Medium",
    q: "Which deployment strategy runs two identical production environments ('Blue' live and 'Green' idle), deploys the new release to Green, validates it, and switches router traffic over instantly for near-zero downtime?",
    options: [
      "Blue-Green Deployment",
      "Big Bang Deployment",
      "Recreate (Cold Stop) Deployment",
      "Manual FTP Overwrite"
    ],
    ans: 0,
    exp: "Blue-Green deployment minimizes downtime and enables instant rollback by flipping traffic back to the untouched Blue environment if problems arise."
  },
  {
    id: "s7_em04",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Jenkins Setup, Master-Slave Nodes",
    difficulty: "Easy",
    q: "In which programming language is Jenkins built (requiring a compatible JDK/JRE to run)?",
    options: [
      "Go",
      "Java",
      "Rust",
      "PHP"
    ],
    ans: 1,
    exp: "Jenkins is an open-source Java automation server distributed as a `.war` package, native installers, or Docker images."
  },
  {
    id: "s7_em05",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Jenkins Setup, Master-Slave Nodes",
    difficulty: "Medium",
    q: "Which trigger mechanism starts a Jenkins build IMMEDIATELY when code is pushed to GitHub, avoiding wasteful periodic polling?",
    options: [
      "Manual button click every hour",
      "Cron job at midnight",
      "GitHub Webhook",
      "Email forwarding rule"
    ],
    ans: 2,
    exp: "A GitHub Webhook pushes an HTTP POST event to Jenkins the instant a commit or PR event occurs, giving immediate CI feedback with zero polling load."
  },
  {
    id: "s7_em06",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Jenkins Setup, Master-Slave Nodes",
    difficulty: "Medium",
    q: "What does the Jenkins cron schedule `H/15 * * * *` specify?",
    options: [
      "Run once every 15 hours on Mondays only",
      "Run only on the 15th day of every month",
      "Pause Jenkins for 15 minutes after startup",
      "Run approximately every 15 minutes, using Jenkins' hash token `H` to spread job execution times evenly and prevent load spikes"
    ],
    ans: 3,
    exp: "Jenkins' `H` (hash) symbol staggers jobs across the interval so dozens of pipelines do not hit the controller and Git server at the exact same second."
  },
  {
    id: "s7_em07",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Building Pipelines & Integrating Maven/Selenium with Jenkins",
    difficulty: "Easy",
    q: "In a Declarative `Jenkinsfile`, which required block encloses the individual `stage('Build')`, `stage('Test')`, and `stage('Deploy')` phases?",
    options: [
      "stages { ... }",
      "phases { ... }",
      "jobs { ... }",
      "workflows { ... }"
    ],
    ans: 0,
    exp: "A Declarative Jenkinsfile organizes execution inside `pipeline { agent any; stages { stage('...') { steps { ... } } } }`."
  },
  {
    id: "s7_em08",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Building Pipelines & Integrating Maven/Selenium with Jenkins",
    difficulty: "Easy",
    q: "Which XML file in a Maven Java/Selenium project defines dependencies, build plugins (such as Surefire), and project configuration?",
    options: [
      "build.gradle",
      "pom.xml",
      "package.json",
      "web.xml"
    ],
    ans: 1,
    exp: "`pom.xml` (Project Object Model) is Maven's core descriptor declaring coordinates, libraries like Selenium/TestNG, and build lifecycle plugins."
  },
  {
    id: "s7_em09",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Building Pipelines & Integrating Maven/Selenium with Jenkins",
    difficulty: "Medium",
    q: "Which Jenkins pipeline step reads XML test reports (e.g., `**/target/surefire-reports/*.xml`) from Maven runs to render pass/fail charts and mark unstable builds?",
    options: [
      "archiveLogs",
      "publishGit",
      "junit",
      "compileReport"
    ],
    ans: 2,
    exp: "The `junit` step from the JUnit plugin parses JUnit/TestNG XML results, records test trends per build, and flags test failures automatically."
  },
  {
    id: "s7_em10",
    module: "ossdm",
    sessionId: "s7",
    topic: "CI/CD Pipeline & Jenkins",
    subtopic: "Building Pipelines & Integrating Maven/Selenium with Jenkins",
    difficulty: "Medium",
    q: "Which Jenkins project type automatically discovers every branch or pull request in a Git repository that contains a `Jenkinsfile` and manages a separate pipeline job for each?",
    options: [
      "Freestyle Project",
      "External Job",
      "Maven Static Folder",
      "Multibranch Pipeline"
    ],
    ans: 3,
    exp: "Multibranch Pipeline keeps CI/CD synchronized with Git workflows automatically, building feature branches and PRs without manual job creation."
  }
]);
