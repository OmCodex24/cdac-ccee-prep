window.CCEE_QUESTIONS = (window.CCEE_QUESTIONS || []).concat([
    // ---------- SESSION j1: Introduction to JavaEE (12 MCQs) ----------
    {
        id: "j1_01",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE Overview",
        difficulty: "Easy",
        q: "In a multi-tier Java EE (Jakarta EE) enterprise application, which tier is primarily responsible for handling HTTP requests, rendering views, and managing user navigation?",
        options: [
            "Web Tier (Presentation Tier)",
            "Database Tier (EIS Tier)",
            "JVM Bytecode Verification Tier",
            "Message Broker Storage Tier"
        ],
        ans: 0,
        exp: "The Web Tier houses Servlets, JSPs, and web frameworks that process client HTTP requests and generate responses or views."
    },
    {
        id: "j1_02",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE Overview",
        difficulty: "Medium",
        q: "Why does Java EE follow a specification-and-implementation model (e.g., Servlet API implemented by Tomcat or Jetty)?",
        options: [
            "To restrict enterprise apps to a single operating system",
            "To ensure vendor portability so applications run across compliant servers without rewriting code",
            "To eliminate the need for compiling Java source files into bytecode",
            "To replace relational databases with static XML files"
        ],
        ans: 1,
        exp: "Java EE/Jakarta EE defines standard APIs (specifications) that multiple vendors implement, allowing portable deployment across compliant servers."
    },
    {
        id: "j1_03",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE Container",
        difficulty: "Easy",
        q: "Which of the following services is directly provided by a Java EE Web Container (Servlet Container)?",
        options: [
            "Automatic SQL schema normalization",
            "Compiling frontend React TypeScript bundles",
            "Servlet lifecycle management, multithreading, and HTTP request/response handling",
            "Operating system kernel process scheduling"
        ],
        ans: 2,
        exp: "A Web Container manages Servlet/JSP lifecycles, spawns threads per request, parses HTTP messages, and enforces declarative web security."
    },
    {
        id: "j1_04",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE Container",
        difficulty: "Hard",
        q: "In a full Java EE architecture, what is the difference between a Web Container and an EJB Container?",
        options: [
            "Web Containers manage static HTML only, while EJB Containers render JSP pages",
            "Web Containers can only run on Windows, while EJB Containers run only on Linux",
            "EJB Containers handle HTTP cookie parsing, while Web Containers manage distributed transactions",
            "Web Containers host Servlets and JSPs, while EJB Containers manage business components with transaction, pooling, and remote access services"
        ],
        ans: 3,
        exp: "Full Jakarta EE application servers include both containers: the Web Container manages Servlets/JSPs/filters, and the EJB Container manages enterprise beans and JTA transactions."
    },
    {
        id: "j1_05",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Packaging Web applications",
        difficulty: "Easy",
        q: "What archive file format is standard for packaging a deployable Java EE web application containing Servlets, JSPs, and WEB-INF?",
        options: [
            "WAR (Web Application Archive)",
            "EXE (Windows Executable)",
            "APK (Android Package)",
            "ZIP-ONLY without metadata"
        ],
        ans: 0,
        exp: "Java web applications are packaged as .war files with a standard structure (including WEB-INF/classes, WEB-INF/lib, and optional web.xml)."
    },
    {
        id: "j1_06",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Packaging Web applications",
        difficulty: "Medium",
        q: "When packaging multiple modules (such as a WAR module and an EJB JAR module) together into a single enterprise archive, which file extension is used?",
        options: [
            ".tar",
            ".ear",
            ".war2",
            ".class"
        ],
        ans: 1,
        exp: "An EAR (Enterprise Archive) bundles one or more WARs, EJB JARs, and shared libraries with META-INF/application.xml for deployment to an application server."
    },
    {
        id: "j1_07",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Web Servers and Application Servers",
        difficulty: "Easy",
        q: "Which of the following is an example of a full Java EE / Jakarta EE Application Server rather than just a lightweight Servlet Container?",
        options: [
            "Apache HTTP Server (httpd)",
            "Nginx",
            "WildFly (JBoss) / GlassFish",
            "Redis"
        ],
        ans: 2,
        exp: "WildFly and GlassFish implement the full Jakarta EE platform (EJB, JMS, JTA, CDI, etc.), whereas httpd and Nginx are static/reverse-proxy web servers."
    },
    {
        id: "j1_08",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Web Servers and Application Servers",
        difficulty: "Medium",
        q: "Why do many production deployments put Nginx or Apache HTTP Server in front of Apache Tomcat?",
        options: [
            "Because Tomcat cannot parse HTTP headers",
            "Because Tomcat does not support Java Servlets",
            "Because Nginx compiles JSP files faster than javac",
            "To offload static file serving, TLS termination, reverse proxying, and load balancing"
        ],
        ans: 3,
        exp: "A dedicated HTTP reverse proxy handles TLS, compression, caching, static assets, and load balancing across multiple Tomcat instances efficiently."
    },
    {
        id: "j1_09",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE compliant web application",
        difficulty: "Medium",
        q: "In a Java EE compliant web application, why can clients NOT directly access files placed inside the WEB-INF directory via a browser URL?",
        options: [
            "The Web Container explicitly blocks direct HTTP requests to WEB-INF to protect classes, libraries, and configuration",
            "Operating system file permissions encrypt WEB-INF at runtime",
            "WEB-INF files are automatically deleted during WAR deployment",
            "Browsers only parse files whose parent folder is named META-INF"
        ],
        ans: 0,
        exp: "Per the Servlet specification, WEB-INF (containing classes, lib, web.xml, and protected JSPs) is private and accessible only via server-side forwarding or classloading."
    },
    {
        id: "j1_10",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE compliant web application",
        difficulty: "Hard",
        q: "Inside a compliant WAR archive, where must third-party dependency JAR files (such as a JDBC driver bundled with the app) be placed?",
        options: [
            "WEB-INF/classes/",
            "WEB-INF/lib/",
            "META-INF/jars/",
            "Root folder of the WAR"
        ],
        ans: 1,
        exp: "Compiled application .class files go in WEB-INF/classes, while packaged dependency .jar files go in WEB-INF/lib so the webapp classloader finds them."
    },
    {
        id: "j1_11",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Deployment tools",
        difficulty: "Medium",
        q: "Which statement accurately describes Apache Tomcat's hot/manager deployment workflow for a WAR file?",
        options: [
            "A WAR file must be manually extracted into C:\\Windows\\System32",
            "Tomcat only deploys applications committed directly to GitHub",
            "A WAR copied into webapps/ (or uploaded via Tomcat Manager / Maven plugin) is automatically unpacked and deployed under its context path",
            "Deployment requires reinstalling the JDK on every release"
        ],
        ans: 2,
        exp: "Tomcat auto-deploys WARs dropped into the webapps/ directory (defaulting the context path to the WAR filename) or uploaded via its Manager app, IDE integration, or CI/CD tools."
    },
    {
        id: "j1_12",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Web application life cycle",
        difficulty: "Hard",
        q: "Which sequence correctly represents the lifecycle stages of a Java EE web application inside a container?",
        options: [
            "Destroy -> Undeploy -> Request Processing -> Deploy",
            "Request Processing -> Compilation -> Context Initialization -> Packaging",
            "Redeploy -> Context Destroyed -> ServletContext Creation -> Deployment",
            "Deployment -> Context Initialization (ServletContextListener) -> Request Serving -> Context Destruction -> Undeployment"
        ],
        ans: 3,
        exp: "When deployed, the container creates ServletContext and notifies listeners; it then routes requests until shutdown/undeploy, when contextDestroyed() fires and resources are released."
    },

    // ---------- SESSION j2: Servlets & Session Management (12 MCQs) ----------
    {
        id: "j1",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Dynamic Content Generation & Servlet Life Cycle",
        difficulty: "Easy",
        q: "Which method is called only ONCE during the entire lifecycle of a Servlet?",
        options: ["service()", "doGet()", "init()", "destroyRequest()"],
        ans: 2,
        exp: "The Servlet container calls init() exactly once when loading the Servlet into memory, service() for every request, and destroy() once before unloading."
    },
    {
        id: "j2",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "HttpServlet, HttpServletRequest, HttpServletResponse",
        difficulty: "Easy",
        q: "Which HTTP method is idempotent and typically used to replace an existing resource entirely?",
        options: ["POST", "PUT", "PATCH", "CONNECT"],
        ans: 1,
        exp: "PUT replaces the target resource with the request payload and is idempotent (calling it multiple times yields the same server state)."
    },
    {
        id: "j3",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Session Tracking: Cookies, HttpSession, Request Dispatcher",
        difficulty: "Medium",
        q: "What is the key difference between RequestDispatcher.forward() and HttpServletResponse.sendRedirect()?",
        options: ["forward() performs a client-side redirect; sendRedirect() is server-side", "forward() retains the same request/response objects on the server; sendRedirect() creates a new HTTP request from the client", "sendRedirect() is faster because it skips the browser", "forward() changes the URL in the browser address bar"],
        ans: 1,
        exp: "forward() transfers control internally on the server preserving request attributes and URL, whereas sendRedirect() sends HTTP 302 to the client triggering a brand-new GET request."
    },
    {
        id: "j4",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Page Navigation, Listeners & Filters",
        difficulty: "Medium",
        q: "Which Servlet annotation replaces traditional <filter> mapping in web.xml?",
        options: ["@WebServlet", "@WebListener", "@WebFilter", "@ServletFilter"],
        ans: 2,
        exp: "@WebFilter maps a javax/jakarta.servlet.Filter to URL patterns or servlet names."
    },
    {
        id: "j5",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Jakarta EE Overview",
        difficulty: "Hard",
        q: "In Jakarta EE / Servlet 5+, which package replaced javax.servlet.*?",
        options: ["org.apache.servlet.*", "jakarta.servlet.*", "java.ee.servlet.*", "sun.servlet.*"],
        ans: 1,
        exp: "Following the transition from Java EE to Eclipse Jakarta EE, all javax.* enterprise packages migrated to jakarta.*."
    },
    {
        id: "j2_01",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Servlet API, Deployment & Annotations",
        difficulty: "Easy",
        q: "Which attribute of @WebServlet forces the Servlet container to instantiate and initialize the Servlet at server startup rather than on the first request?",
        options: [
            "loadOnStartup = 1",
            "eagerInit = true",
            "autoBoot = true",
            "asyncSupported = true"
        ],
        ans: 0,
        exp: "Setting loadOnStartup to a non-negative integer instructs the container to load and call init() on the Servlet during application startup (lower numbers load first)."
    },
    {
        id: "j2_02",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Servlet API, Deployment & Annotations",
        difficulty: "Medium",
        q: "What is the key scope difference between ServletConfig and ServletContext?",
        options: [
            "ServletConfig is shared by all web apps on the server; ServletContext is private to one request",
            "ServletConfig stores JSON only; ServletContext stores only Cookies",
            "ServletConfig is specific to a single Servlet; ServletContext is shared across the entire web application",
            "Both are created fresh for every individual HTTP GET request"
        ],
        ans: 2,
        exp: "Each Servlet gets its own ServletConfig (its init parameters), whereas one ServletContext exists per web application for app-wide parameters and attributes."
    },
    {
        id: "j2_03",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "HttpServlet, HttpServletRequest, HttpServletResponse",
        difficulty: "Easy",
        q: "Which HttpServletRequest method retrieves multiple values submitted by checkboxes sharing the same HTML parameter name (e.g., name=\"skills\")?",
        options: [
            "getParameter(\"skills\")",
            "getAttribute(\"skills\")",
            "getHeader(\"skills\")",
            "getParameterValues(\"skills\")"
        ],
        ans: 3,
        exp: "getParameterValues(String name) returns a String[] of all values for that parameter, while getParameter() returns only the first value."
    },
    {
        id: "j2_04",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Exception Handling & Servlet/DAO/POJO DB Layers",
        difficulty: "Medium",
        q: "In a layered Servlet + DAO + POJO web application, where should JDBC SQL queries and ResultSet-to-POJO mapping logic reside?",
        options: [
            "Inside the DAO (Data Access Object) layer",
            "Inside the HTML login form",
            "Directly inside Filter.init()",
            "Inside the web.xml <welcome-file-list>"
        ],
        ans: 0,
        exp: "Encapsulating SQL and ResultSet mapping inside DAO classes separates persistence logic from HTTP request/response handling in Servlets."
    },
    {
        id: "j2_05",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Exception Handling & Servlet/DAO/POJO DB Layers",
        difficulty: "Hard",
        q: "How should a Servlet open and close JDBC Connections (acquired from a pool/factory) safely inside doPost() to prevent connection leaks when SQLException occurs?",
        options: [
            "Store one static Connection in a Servlet field and never close it",
            "Call System.exit(0) inside the catch block",
            "Disable SQLException handling completely",
            "Use try-with-resources for Connection, PreparedStatement, and ResultSet (or close in finally)"
        ],
        ans: 3,
        exp: "Try-with-resources guarantees that ResultSet, PreparedStatement, and Connection are closed/returned to the pool even if an exception is thrown."
    },
    {
        id: "j2_06",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Session Tracking: Cookies, HttpSession, Request Dispatcher",
        difficulty: "Medium",
        q: "What does calling request.getSession(false) return if the client does NOT already have a valid active HttpSession?",
        options: [
            "A brand-new empty HttpSession object",
            "An HTTP 404 response automatically",
            "Throws IOException",
            "null"
        ],
        ans: 3,
        exp: "getSession(false) checks for an existing session and returns null if none exists, preventing accidental creation of empty sessions for unauthenticated requests."
    },
    {
        id: "j2_07",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Page Navigation, Listeners & Filters",
        difficulty: "Hard",
        q: "In a Servlet Filter's doFilter(request, response, chain) method, what happens if you forget to call chain.doFilter(request, response) (and do not write a response)?",
        options: [
            "The Servlet container automatically invokes the target Servlet anyway",
            "The container converts the request into an asynchronous WebSocket",
            "A compilation error occurs in javac",
            "Request processing stops inside the filter; downstream filters and the target Servlet are never invoked"
        ],
        ans: 3,
        exp: "Calling chain.doFilter() passes control to the next filter or target resource; omitting it blocks the request (useful only when intentionally rejecting or redirecting)."
    },

    // ---------- SESSION j3: MVC Architecture & JSP (12 MCQs) ----------
    {
        id: "j6",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Directives, Implicit/Explicit Objects, Scriptlets, Expressions, EL",
        difficulty: "Easy",
        q: "Which JSP element is used to import Java classes or define page-level settings like contentType and errorPage?",
        options: ["Scriptlet <% %>", "Declaration <%! %>", "Page Directive <%@ page ... %>", "Expression <%= %>"],
        ans: 2,
        exp: "The <%@ page ... %> directive provides translation-time instructions to the JSP container such as imports, errorPage, isErrorPage, and session."
    },
    {
        id: "j7",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Scope & JSP Error Page handling",
        difficulty: "Medium",
        q: "Which JSP implicit object is ONLY available when isErrorPage=\"true\" is set in the page directive?",
        options: ["error", "exception", "throwable", "pageContext"],
        ans: 1,
        exp: "The implicit 'exception' object (java.lang.Throwable) is injected exclusively into JSP error pages marked with isErrorPage=\"true\"."
    },
    {
        id: "j8",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Directives, Implicit/Explicit Objects, Scriptlets, Expressions, EL",
        difficulty: "Medium",
        q: "In JSP Expression Language (EL), what is the order in which scopes are searched when resolving ${user}?",
        options: ["application → session → request → page", "page → request → session → application", "request → page → session → application", "session → request → page → application"],
        ans: 1,
        exp: "EL searches from narrowest to widest scope: pageScope → requestScope → sessionScope → applicationScope."
    },
    {
        id: "j3_01",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "MVC Architecture",
        difficulty: "Easy",
        q: "In a classic Servlet-JSP MVC Model 2 architecture, which component acts as the Controller?",
        options: [
            "Servlet",
            "JSP file",
            "JavaBean / POJO",
            "CSS stylesheet"
        ],
        ans: 0,
        exp: "In MVC Model 2, Servlets act as Controllers handling HTTP requests and business coordination, JavaBeans/DAOs serve as the Model, and JSPs render the View."
    },
    {
        id: "j3_02",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "MVC Architecture",
        difficulty: "Medium",
        q: "What is the main drawback of MVC Model 1 (JSP-only architecture) compared to Model 2?",
        options: [
            "Model 1 forbids connecting to databases",
            "Model 1 mixes navigation, business logic, and presentation in JSP pages, making maintenance hard",
            "Model 1 requires Spring Boot auto-configuration",
            "Model 1 cannot generate HTML tables"
        ],
        ans: 1,
        exp: "Model 1 routes requests directly to JSPs containing heavy Java logic, violating separation of concerns; Model 2 centralizes control in Servlets."
    },
    {
        id: "j3_03",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "JSP: Separating UI from Content generation",
        difficulty: "Easy",
        q: "Why were JSPs introduced as a complement to raw Servlets?",
        options: [
            "To replace JDBC connection pooling",
            "To compile Java into browser-side JavaScript",
            "To separate HTML/UI markup from Java backend logic instead of concatenating HTML inside out.println() calls",
            "To disable HTTP sessions across the application"
        ],
        ans: 2,
        exp: "Writing complex HTML via PrintWriter inside Servlets is tedious and error-prone; JSP lets developers write template markup with dynamic placeholders."
    },
    {
        id: "j3_04",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Life cycle of a JSP page",
        difficulty: "Medium",
        q: "What happens internally the FIRST time a client requests a JSP page?",
        options: [
            "The browser downloads the raw .jsp file and executes Java locally",
            "The container converts the JSP into a Servlet .java file only on shutdown",
            "JSP skips compilation and runs as an interpreted Python script",
            "The container translates the JSP to a Servlet source file, compiles it to .class, instantiates it, calls jspInit(), and then calls _jspService()"
        ],
        ans: 3,
        exp: "Every JSP is translated into a Servlet class and compiled before its lifecycle methods jspInit(), _jspService(), and jspDestroy() execute."
    },
    {
        id: "j3_05",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Life cycle of a JSP page",
        difficulty: "Hard",
        q: "Which JSP lifecycle method MUST NOT be overridden manually in a JSP declaration tag <%! ... %> because the JSP container generates it from page content?",
        options: [
            "_jspService()",
            "jspInit()",
            "jspDestroy()",
            "getServletInfo()"
        ],
        ans: 0,
        exp: "You may override jspInit() and jspDestroy() inside <%! %>, but _jspService() is generated automatically from the JSP template and scriptlets."
    },
    {
        id: "j3_06",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Directives, Implicit/Explicit Objects, Scriptlets, Expressions, EL",
        difficulty: "Hard",
        q: "Where is a variable declared inside a JSP declaration tag <%! int count = 0; %> placed in the generated Servlet?",
        options: [
            "As a local variable inside _jspService()",
            "Inside the browser's localStorage",
            "As an instance variable of the generated Servlet class (shared across concurrent requests)",
            "Inside web.xml as a context-param"
        ],
        ans: 2,
        exp: "Declaration tags (<%! %>) produce class-level fields or methods on the Servlet, so mutable state declared there is NOT thread-safe across requests."
    },
    {
        id: "j3_07",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Scope & JSP Error Page handling",
        difficulty: "Medium",
        q: "Which JSP scope persists data across multiple HTTP requests from the SAME user until session timeout or invalidation?",
        options: [
            "page scope",
            "request scope",
            "exception scope",
            "session scope"
        ],
        ans: 3,
        exp: "Session scope stores per-user attributes in HttpSession across requests, whereas page and request scopes expire after a single JSP/request."
    },
    {
        id: "j3_08",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "JSTL & Custom tag libraries",
        difficulty: "Easy",
        q: "Which JSTL core tag iterates over a Collection, array, or Map in a JSP without Java scriptlets?",
        options: [
            "<c:forEach>",
            "<c:importLoop>",
            "<jsp:repeat>",
            "<c:while>"
        ],
        ans: 0,
        exp: "<c:forEach items=\"${list}\" var=\"item\"> iterates cleanly over collections inside JSP views using EL."
    },
    {
        id: "j3_09",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "JSTL & Custom tag libraries",
        difficulty: "Hard",
        q: "What descriptor file maps custom JSP tag names, attributes, and handler classes so the container can validate and execute them?",
        options: [
            "pom.xml",
            "persistence.xml",
            "struts.xml",
            "TLD (Tag Library Descriptor, *.tld)"
        ],
        ans: 3,
        exp: "A .tld XML file under WEB-INF/ declares custom tag names, URI, attribute rules, and corresponding TagHandler classes."
    },

    // ---------- SESSION j4: Maven & Hibernate Framework (12 MCQs) ----------
    {
        id: "j9",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Basic Introduction to Maven & Build Life Cycle",
        difficulty: "Easy",
        q: "Which Maven lifecycle phase compiles source code, runs unit tests, and creates the JAR/WAR archive in target/?",
        options: ["compile", "test", "package", "verify"],
        ans: 2,
        exp: "The 'package' phase executes compile, test, and bundles the compiled code into a distributable format (JAR/WAR)."
    },
    {
        id: "j10",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Lifecycle of Hibernate Entities (Transient, Persistent, Detached, Removed)",
        difficulty: "Medium",
        q: "In Hibernate, which entity state indicates an object is associated with an open Session and any field changes will be synchronized to the DB on commit?",
        options: ["Transient", "Persistent (Managed)", "Detached", "Removed"],
        ans: 1,
        exp: "A Persistent/Managed entity is tracked by the Hibernate Persistence Context (dirty checking automatically generates SQL UPDATEs on flush/commit)."
    },
    {
        id: "j11",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Mappings & Relationships (OneToOne, OneToMany, ManyToMany)",
        difficulty: "Hard",
        q: "Which Hibernate fetch type is the DEFAULT for @OneToMany and @ManyToMany associations?",
        options: ["FetchType.EAGER", "FetchType.LAZY", "FetchType.JOIN", "FetchType.SELECT"],
        ans: 1,
        exp: "Collection-valued associations (@OneToMany, @ManyToMany) default to LAZY to avoid loading huge datasets unnecessarily, while single-valued (@ManyToOne, @OneToOne) default to EAGER."
    },
    {
        id: "j12",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "HQL & JPQL",
        difficulty: "Medium",
        q: "In HQL/JPQL, what do you reference in the FROM clause?",
        options: ["Database table name and column names", "Entity class name and Java field/property names", "SQL stored procedure name", "Primary key column only"],
        ans: 1,
        exp: "HQL/JPQL is object-oriented and references Entity class names and their mapped Java fields rather than raw SQL table/column names."
    },
    {
        id: "j4_01",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Basic Introduction to Maven & Build Life Cycle",
        difficulty: "Medium",
        q: "In Maven's pom.xml, which three coordinates uniquely identify a project artifact or dependency?",
        options: [
            "groupId, artifactId, version",
            "packageId, className, author",
            "repoUrl, moduleName, buildDate",
            "domain, port, license"
        ],
        ans: 0,
        exp: "Maven GAV coordinates (groupId, artifactId, and version) uniquely identify every artifact in local (~/.m2) and remote repositories."
    },
    {
        id: "j4_02",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Hibernate Framework Architecture",
        difficulty: "Easy",
        q: "In Hibernate architecture, which object is heavyweight, thread-safe, and typically created ONCE per application to produce Session instances?",
        options: [
            "Session",
            "Transaction",
            "SessionFactory",
            "Query"
        ],
        ans: 2,
        exp: "SessionFactory holds compiled entity mappings, connection pool settings, and the second-level cache; it is thread-safe and shared app-wide."
    },
    {
        id: "j4_03",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Hibernate Framework Architecture",
        difficulty: "Hard",
        q: "Which level of cache in Hibernate is enabled by default, scoped to a single Session, and guarantees repeatable object identity within that Session?",
        options: [
            "Second-level cache (Ehcache/Redis)",
            "Query cache",
            "HTTP browser cache",
            "First-level cache (Persistence Context)"
        ],
        ans: 3,
        exp: "Hibernate's first-level cache lives inside each Session automatically and caches entities loaded during that unit of work."
    },
    {
        id: "j4_04",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Hibernate with Annotations",
        difficulty: "Easy",
        q: "Which pair of Jakarta Persistence annotations marks a Java class as a database entity and specifies its primary key field?",
        options: [
            "@Entity and @Id",
            "@Component and @Key",
            "@Bean and @Primary",
            "@Service and @Unique"
        ],
        ans: 0,
        exp: "@Entity designates a persistent class mapped to a table, and @Id identifies its primary key attribute."
    },
    {
        id: "j4_05",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Hibernate with Annotations",
        difficulty: "Medium",
        q: "Which annotation prevents a Java field in an @Entity class from being mapped to a database column?",
        options: [
            "@Column(hidden = true)",
            "@IgnoreColumn",
            "@Transient",
            "@Skip"
        ],
        ans: 2,
        exp: "@Transient (jakarta.persistence.Transient) tells Hibernate to ignore the field during persistence and schema generation."
    },
    {
        id: "j4_06",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Mappings & Relationships (OneToOne, OneToMany, ManyToMany)",
        difficulty: "Medium",
        q: "In a bidirectional @OneToMany / @ManyToOne relationship between Department and Employee, what does mappedBy = \"department\" on Department's List<Employee> indicate?",
        options: [
            "Department creates a redundant join table automatically",
            "Hibernate deletes all departments when an employee leaves",
            "Queries can only run using native SQL",
            "Employee is the owning side holding the foreign key column, and Department is the inverse side"
        ],
        ans: 3,
        exp: "mappedBy marks the inverse (non-owning) side of a bidirectional association so Hibernate reuses the foreign key managed by the owning @ManyToOne side."
    },
    {
        id: "j4_07",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Collection & Component Mapping",
        difficulty: "Easy",
        q: "Which annotation pair embeds a value object (like Address with street, city, zip) as columns directly inside the owning entity's table?",
        options: [
            "@Embeddable and @Embedded",
            "@OneToOne and @JoinTable",
            "@ElementCollection and @IdClass",
            "@MappedSuperclass and @SecondaryTable"
        ],
        ans: 0,
        exp: "A component class annotated @Embeddable is embedded into an entity using @Embedded; its fields map to columns in the parent entity's table with no separate entity identity."
    },
    {
        id: "j4_08",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Collection & Component Mapping",
        difficulty: "Hard",
        q: "Which annotation maps a collection of basic values (e.g., List<String> tags) or @Embeddable objects stored in a separate collection table without creating a full entity class?",
        options: [
            "@OneToMany(mappedBy = \"tags\")",
            "@CollectionTableOnly",
            "@EmbeddedCollection",
            "@ElementCollection"
        ],
        ans: 3,
        exp: "@ElementCollection (optionally paired with @CollectionTable) maps collections of non-entity basic types or embeddables owned strictly by the parent entity."
    },

    // ---------- SESSION j5: Spring Framework (12 MCQs) ----------
    {
        id: "j13",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Dependency Injection, Spring Beans, Autowiring & Bean Scopes",
        difficulty: "Easy",
        q: "What is the default scope of a Spring Bean if no @Scope annotation is specified?",
        options: ["prototype", "request", "singleton", "session"],
        ans: 2,
        exp: "Spring defaults to singleton scope, meaning one shared bean instance per Spring IoC container."
    },
    {
        id: "j14",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Front Controller Pattern (DispatcherServlet)",
        difficulty: "Easy",
        q: "Which component acts as the Front Controller in Spring MVC?",
        options: ["ViewResolver", "HandlerMapping", "DispatcherServlet", "BeanFactory"],
        ans: 2,
        exp: "DispatcherServlet intercepts all incoming HTTP requests and coordinates HandlerMapping, Controllers, and ViewResolver."
    },
    {
        id: "j15",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Dependency Injection, Spring Beans, Autowiring & Bean Scopes",
        difficulty: "Medium",
        q: "Which annotation resolves ambiguity when multiple beans of the same type exist for @Autowired injection?",
        options: ["@Primary or @Qualifier", "@Scope", "@ComponentScan", "@BeanName"],
        ans: 0,
        exp: "@Qualifier(\"beanName\") explicitly picks the bean to inject, while @Primary sets a default candidate when multiple matching beans exist."
    },
    {
        id: "j16",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Dependency Injection, Spring Beans, Autowiring & Bean Scopes",
        difficulty: "Hard",
        q: "Which Spring dependency injection style is recommended for mandatory dependencies because it supports final fields and immutability?",
        options: ["Field injection (@Autowired on field)", "Setter injection", "Constructor injection", "Interface injection"],
        ans: 2,
        exp: "Constructor injection ensures required dependencies are non-null at object creation, allows final fields, and simplifies unit testing."
    },
    {
        id: "j5_01",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring Architecture & Modules Overview",
        difficulty: "Easy",
        q: "Which Spring Framework module provides the foundational IoC container, BeanFactory, and Dependency Injection features used by all other modules?",
        options: [
            "Spring Core Container (spring-core / spring-context)",
            "Spring WebFlux",
            "Spring Batch",
            "Spring LDAP"
        ],
        ans: 0,
        exp: "The Core Container (Core, Beans, Context, SpEL) underpins the entire Spring ecosystem with IoC and DI."
    },
    {
        id: "j5_02",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring Annotations & IoC Container",
        difficulty: "Medium",
        q: "What key advantage does ApplicationContext provide over a basic BeanFactory in Spring?",
        options: [
            "BeanFactory supports AOP while ApplicationContext does not",
            "ApplicationContext adds enterprise features such as i18n message resolution, event publishing, eager singleton initialization, and web integration",
            "BeanFactory only works with REST APIs",
            "ApplicationContext eliminates Java classes completely"
        ],
        ans: 1,
        exp: "ApplicationContext extends BeanFactory with eager bean loading (by default), MessageSource (i18n), ApplicationEvent publishing, and AOP auto-proxying support."
    },
    {
        id: "j5_03",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring Annotations & IoC Container",
        difficulty: "Easy",
        q: "Which stereotype annotation specifically marks a class as a Data Access / Persistence layer bean and enables automatic translation of vendor DB exceptions into Spring's DataAccessException hierarchy?",
        options: [
            "@Controller",
            "@Repository",
            "@RestController",
            "@Configuration"
        ],
        ans: 1,
        exp: "@Repository specializes @Component for DAOs/repositories and activates PersistenceExceptionTranslationPostProcessor."
    },
    {
        id: "j5_04",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring MVC: Model, ModelAndView, HandlerMapping, ViewResolver",
        difficulty: "Medium",
        q: "When a Spring MVC controller returns the logical view name \"products/list\", which component translates it into a physical view like \"/WEB-INF/views/products/list.jsp\"?",
        options: [
            "HandlerMapping",
            "BeanPostProcessor",
            "DataSource",
            "ViewResolver (e.g., InternalResourceViewResolver)"
        ],
        ans: 3,
        exp: "ViewResolver maps logical view names returned by controllers to actual view templates using configured prefixes and suffixes."
    },
    {
        id: "j5_05",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring MVC: Model, ModelAndView, HandlerMapping, ViewResolver",
        difficulty: "Medium",
        q: "What is the role of HandlerMapping in Spring MVC?",
        options: [
            "Inspecting incoming requests (URL, HTTP method, headers) to determine which Controller method should handle them",
            "Serializing Hibernate entities into SQL INSERT statements",
            "Encrypting user passwords using BCrypt",
            "Rendering Thymeleaf HTML tags"
        ],
        ans: 0,
        exp: "DispatcherServlet queries HandlerMapping (such as RequestMappingHandlerMapping) to locate the matching controller handler and interceptors."
    },
    {
        id: "j5_06",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Front Controller Pattern (DispatcherServlet)",
        difficulty: "Hard",
        q: "Which Spring MVC component executes the actual matched controller method and handles parameter binding (@RequestParam, @ModelAttribute, etc.) on behalf of DispatcherServlet?",
        options: [
            "ContextLoaderListener",
            "HandlerAdapter",
            "EntityManagerFactory",
            "PersistenceContext"
        ],
        ans: 1,
        exp: "HandlerAdapter decouples DispatcherServlet from handler method signatures, invoking @RequestMapping methods, resolving arguments, and returning a ModelAndView."
    },
    {
        id: "j5_07",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "JSP/Thymeleaf views, Spring Validations, i18n & Localization",
        difficulty: "Medium",
        q: "When using Bean Validation (@Valid) on a Spring MVC form-backing object, which parameter MUST be placed IMMEDIATELY after the @Valid parameter to capture validation errors without throwing an exception?",
        options: [
            "HttpSession",
            "ModelAndView",
            "ErrorsReport",
            "BindingResult"
        ],
        ans: 3,
        exp: "Spring populates BindingResult with field/object errors from @Valid only when BindingResult immediately follows the validated command object parameter."
    },
    {
        id: "j5_08",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "JSP/Thymeleaf views, Spring Validations, i18n & Localization",
        difficulty: "Hard",
        q: "Which Spring interface paired with resource bundles (messages_en.properties, messages_fr.properties) supports internationalization (i18n) of UI labels and error messages?",
        options: [
            "ViewCompiler",
            "LocaleDatabase",
            "TranslationFilter",
            "MessageSource (together with LocaleResolver)"
        ],
        ans: 3,
        exp: "MessageSource resolves localized message keys from property bundles while LocaleResolver determines the active Locale for the user."
    },

    // ---------- SESSION j6: Spring Boot (12 MCQs) ----------
    {
        id: "j17",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Essentials & Need of Spring Boot",
        difficulty: "Easy",
        q: "@SpringBootApplication is a meta-annotation combining which three annotations?",
        options: ["@Configuration, @EnableAutoConfiguration, @ComponentScan", "@Service, @Repository, @Controller", "@RestController, @Autowired, @Bean", "@Entity, @Table, @Id"],
        ans: 0,
        exp: "@SpringBootApplication combines @SpringBootConfiguration (@Configuration), @EnableAutoConfiguration, and @ComponentScan."
    },
    {
        id: "j18",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Building Spring Web Application with Boot",
        difficulty: "Medium",
        q: "Which embedded servlet container is included by default with spring-boot-starter-web?",
        options: ["Jetty", "Undertow", "Apache Tomcat", "GlassFish"],
        ans: 2,
        exp: "spring-boot-starter-web pulls in Apache Tomcat as the default embedded container."
    },
    {
        id: "j19",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Auto-Configuration & Starters",
        difficulty: "Medium",
        q: "What is the purpose of Spring Boot Starters (e.g., spring-boot-starter-data-jpa)?",
        options: ["To compile Java code into native binaries", "To aggregate curated, compatible dependencies for a specific capability", "To replace Maven/Gradle", "To generate UI HTML templates"],
        ans: 1,
        exp: "Starters simplify dependency management by bundling compatible transitive libraries for a given feature."
    },
    {
        id: "j6_01",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Essentials & Need of Spring Boot",
        difficulty: "Easy",
        q: "What major pain point of traditional Spring Framework applications does Spring Boot primarily solve?",
        options: [
            "Eliminating heavy boilerplate XML/Java configuration, manual dependency version matching, and external server deployment",
            "Removing the JVM so Java runs directly on bare metal",
            "Preventing developers from using relational databases",
            "Replacing object-oriented programming with shell scripting"
        ],
        ans: 0,
        exp: "Spring Boot uses opinionated defaults, starters, auto-configuration, and embedded servers so production-ready apps launch cleanly from main()."
    },
    {
        id: "j6_02",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Essentials & Need of Spring Boot",
        difficulty: "Hard",
        q: "In Spring Boot's default package layout, where should the @SpringBootApplication main class be placed so @ComponentScan detects controllers, services, and repositories automatically?",
        options: [
            "Inside a deeply nested sub-package like com.app.config.boot.main",
            "Inside src/main/resources",
            "In a root base package (e.g., com.app) above all sub-packages containing beans",
            "Inside src/test/java"
        ],
        ans: 2,
        exp: "@ComponentScan scans the package of the @SpringBootApplication class and all its sub-packages; placing it in the root package ensures every bean is discovered."
    },
    {
        id: "j6_03",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Auto-Configuration & Starters",
        difficulty: "Hard",
        q: "How does Spring Boot decide whether to activate a particular auto-configuration class (such as DataSourceAutoConfiguration)?",
        options: [
            "It enables every Spring module unconditionally regardless of dependencies",
            "It checks conditional annotations like @ConditionalOnClass and @ConditionalOnMissingBean based on the classpath and user-defined beans",
            "It randomly picks configurations at startup",
            "It requires manual registration inside web.xml"
        ],
        ans: 1,
        exp: "Auto-configuration uses @Conditional* annotations so beans are created only when required classes are on the classpath and not already customized by the developer."
    },
    {
        id: "j6_04",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Auto-Configuration & Starters",
        difficulty: "Easy",
        q: "Which file in src/main/resources is used by default to externalize configuration such as server.port and spring.datasource.url in Spring Boot?",
        options: [
            "boot.ini",
            "hibernate.hbm.xml",
            "servlet.cfg",
            "application.properties (or application.yml)"
        ],
        ans: 3,
        exp: "Spring Boot automatically loads externalized configuration from application.properties or application.yml (and profile-specific variants like application-dev.properties)."
    },
    {
        id: "j6_05",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Building Spring Web Application with Boot",
        difficulty: "Easy",
        q: "Which property in application.properties changes the default port of Spring Boot's embedded Tomcat server from 8080 to 9090?",
        options: [
            "server.port=9090",
            "tomcat.listen=9090",
            "http.port=9090",
            "spring.web.port=9090"
        ],
        ans: 0,
        exp: "server.port configures the listening port of the embedded web server (Tomcat, Jetty, or Undertow)."
    },
    {
        id: "j6_06",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Building Spring Web Application with Boot",
        difficulty: "Medium",
        q: "Which Spring Boot feature provides built-in production monitoring endpoints like /actuator/health and /actuator/metrics?",
        options: [
            "Spring Boot DevTools",
            "Spring Boot Actuator",
            "Spring Initializr",
            "Spring Shell"
        ],
        ans: 1,
        exp: "Adding spring-boot-starter-actuator exposes health checks, metrics, environment info, and readiness/liveness probes."
    },
    {
        id: "j6_07",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "CRUD with Spring Boot",
        difficulty: "Medium",
        q: "In a Spring Boot CRUD application using @Transactional on a service method, what happens automatically if an unchecked RuntimeException is thrown mid-method?",
        options: [
            "Half the SQL changes remain permanently committed",
            "Spring Boot deletes the entire database table",
            "The transaction is rolled back automatically",
            "Spring converts the exception into HTTP 200 OK"
        ],
        ans: 2,
        exp: "By default, @Transactional rolls back on unchecked exceptions (RuntimeException and Error), preserving data consistency across CRUD steps."
    },
    {
        id: "j6_08",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "CRUD with Spring Boot",
        difficulty: "Medium",
        q: "Which annotation activates a specific profile (e.g., \"dev\" or \"prod\") from application.properties so environment-specific CRUD database settings load automatically?",
        options: [
            "spring.env.mode=dev",
            "boot.target.env=dev",
            "spring.config.profile=dev",
            "spring.profiles.active=dev"
        ],
        ans: 3,
        exp: "spring.profiles.active activates profile-specific configuration files (such as application-dev.properties) and @Profile(\"dev\") beans."
    },
    {
        id: "j6_09",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "CRUD with Spring Boot",
        difficulty: "Hard",
        q: "Which spring.jpa.hibernate.ddl-auto value should generally be used in production (instead of create or create-drop) to avoid wiping or altering live tables unexpectedly?",
        options: [
            "create-drop",
            "create",
            "truncate",
            "validate (or none, paired with Flyway/Liquibase migrations)"
        ],
        ans: 3,
        exp: "validate checks schema compatibility without modifying tables (and none does nothing); create/create-drop destroy data and are unsafe in production."
    },

    // ---------- SESSION j7: Spring Data JPA (12 MCQs) ----------
    {
        id: "j20",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "CrudRepository & JpaRepository",
        difficulty: "Easy",
        q: "Which Spring Data interface adds pagination, sorting, and flush() support on top of CrudRepository?",
        options: ["BaseRepository", "JpaRepository", "PagingRepository", "EntityRepository"],
        ans: 1,
        exp: "JpaRepository extends ListCrudRepository and ListPagingAndSortingRepository, adding JPA-specific operations like flush() and saveAllAndFlush()."
    },
    {
        id: "j21",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Custom Queries with @Query",
        difficulty: "Medium",
        q: "Which annotation is mandatory when executing an UPDATE or DELETE query via @Query in Spring Data JPA?",
        options: ["@Transactional only", "@Modifying (along with @Transactional)", "@NativeQuery", "@Flush"],
        ans: 1,
        exp: "@Modifying informs Spring Data JPA that the query alters data instead of performing a SELECT."
    },
    {
        id: "j22",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Derived Query Methods",
        difficulty: "Hard",
        q: "Given a derived query method findByEmailAndActiveTrue(String email), what SQL condition does Spring Data generate?",
        options: ["WHERE email = ? OR active = true", "WHERE email = ? AND active = true", "WHERE email LIKE ? AND active IS NULL", "Invalid method name"],
        ans: 1,
        exp: "Spring Data parses property names and keywords ('And', 'True') to generate WHERE email = ? AND active = true."
    },
    {
        id: "j7_01",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Repository support for JPA",
        difficulty: "Easy",
        q: "Do you need to write a concrete Java class implementing an interface that extends JpaRepository<Product, Long>?",
        options: [
            "No — Spring Data JPA automatically generates a dynamic proxy implementation at runtime",
            "Yes — you must manually write JDBC code for every method",
            "Yes — unless you annotate the interface with @Entity",
            "Only when using PostgreSQL databases"
        ],
        ans: 0,
        exp: "Spring Data scans repository interfaces and registers proxy beans backed by SimpleJpaRepository at runtime, eliminating DAO boilerplate."
    },
    {
        id: "j7_02",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Repository support for JPA",
        difficulty: "Medium",
        q: "What do the two generic type parameters <Student, Long> represent in public interface StudentRepo extends JpaRepository<Student, Long>?",
        options: [
            "Database table name and max row count",
            "Controller class and HTTP status code",
            "The @Entity class type and the data type of its @Id primary key",
            "Parent entity and child entity types"
        ],
        ans: 2,
        exp: "JpaRepository<T, ID> takes the managed entity type T and the type ID of its primary key field."
    },
    {
        id: "j7_03",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Repository support for JPA",
        difficulty: "Medium",
        q: "Why does repository.findById(id) return Optional<T> instead of directly returning T?",
        options: [
            "To return multiple rows when IDs duplicate",
            "To automatically insert a blank row if none exists",
            "To force explicit handling of absent records and reduce NullPointerException bugs",
            "Because JPA forbids returning entity objects from methods"
        ],
        ans: 2,
        exp: "Optional<T> forces callers to handle the missing-entity case cleanly using orElseThrow(), orElse(), or isPresent()."
    },
    {
        id: "j7_04",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "CrudRepository & JpaRepository",
        difficulty: "Easy",
        q: "In JpaRepository, how does save(entity) behave when the entity's @Id is null (new) vs. already present in the database?",
        options: [
            "It inserts (persist) a new row when new, and updates (merge) when it already exists",
            "It always throws an exception on existing rows",
            "It deletes the previous row before failing",
            "It ignores the call unless flush() is called manually"
        ],
        ans: 0,
        exp: "save() delegates to EntityManager.persist() for new entities and EntityManager.merge() for detached/existing entities."
    },
    {
        id: "j7_05",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "CrudRepository & JpaRepository",
        difficulty: "Medium",
        q: "Which pair of Spring Data classes lets you request page 2 with 10 items sorted descending by price via repository.findAll(pageable)?",
        options: [
            "Limit and OrderClause",
            "RowBounds and SortKey",
            "SliceBuilder and IndexMap",
            "PageRequest.of(1, 10, Sort.by(\"price\").descending())"
        ],
        ans: 3,
        exp: "Spring Data page indices are 0-based, so PageRequest.of(1, 10, Sort.by(...).descending()) fetches the second page of 10 records."
    },
    {
        id: "j7_06",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Derived Query Methods",
        difficulty: "Easy",
        q: "Which derived query method checks whether a user with a given email exists without loading the full entity into memory?",
        options: [
            "existsByEmail(String email)",
            "hasUserEmail(String email)",
            "checkEmailRow(String email)",
            "containsEmail(String email)"
        ],
        ans: 0,
        exp: "The existsBy... prefix returns a boolean indicating whether any matching record exists."
    },
    {
        id: "j7_07",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Derived Query Methods",
        difficulty: "Medium",
        q: "What happens at application startup if you declare a derived query method with a typo in an entity property name (e.g., findByEmial)?",
        options: [
            "Spring silently returns an empty list at runtime",
            "Spring ignores the typo and runs SELECT *",
            "Spring Data JPA fails fast at startup with PropertyReferenceException / query creation error",
            "Hibernate automatically renames the database column to match"
        ],
        ans: 2,
        exp: "Spring Data parses and validates derived query method names while initializing repository proxies, catching typos immediately at startup."
    },
    {
        id: "j7_08",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Custom Queries with @Query",
        difficulty: "Hard",
        q: "How do you execute raw database-specific SQL (using table/column names instead of JPQL entity names) inside @Query?",
        options: [
            "Set @Query(value = \"SELECT * FROM orders WHERE ...\", nativeQuery = true)",
            "Wrap the SQL string inside /*NATIVE*/ comments",
            "Annotate the method with @SqlOnly",
            "Use @Query(jpql = false)"
        ],
        ans: 0,
        exp: "Adding nativeQuery = true tells Spring Data JPA to pass the query directly to the database as native SQL rather than parsing it as JPQL."
    },
    {
        id: "j7_09",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Custom Queries with @Query",
        difficulty: "Hard",
        q: "Which annotation binds a method parameter to a named JPQL parameter like :minPrice in @Query(\"SELECT p FROM Product p WHERE p.price >= :minPrice\")?",
        options: [
            "@PathVariable(\"minPrice\")",
            "@RequestParam(\"minPrice\")",
            "@BindVar(\"minPrice\")",
            "@Param(\"minPrice\")"
        ],
        ans: 3,
        exp: "@Param(\"minPrice\") from org.springframework.data.repository.query binds the Java argument to the named parameter :minPrice in the @Query string."
    },

    // ---------- SESSION j8: Spring AOP (12 MCQs) ----------
    {
        id: "j23",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Join Points, Pointcuts & Aspects",
        difficulty: "Easy",
        q: "In Spring AOP, what is an expression that matches specific Join Points (methods) where Advice should be applied?",
        options: ["Aspect", "Weaving", "Pointcut", "Target"],
        ans: 2,
        exp: "A Pointcut defines a predicate/expression (e.g., execution(* com.app.service.*.*(..))) that selects which Join Points trigger an Advice."
    },
    {
        id: "j24",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Advice (Before, After, Around, AfterReturning, AfterThrowing)",
        difficulty: "Hard",
        q: "Which AOP Advice type is the most powerful because it can prevent the target method from executing and modify its return value?",
        options: ["@Before", "@After", "@AfterReturning", "@Around"],
        ans: 3,
        exp: "@Around wraps the target method invocation via ProceedingJoinPoint.proceed(), allowing full control before, after, and over the return value/exception."
    },
    {
        id: "j8_01",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "AOP Overview & Terminology",
        difficulty: "Easy",
        q: "What type of concern is Spring AOP specifically designed to modularize cleanly across multiple layers?",
        options: [
            "Cross-cutting concerns such as logging, security checks, transactions, and auditing",
            "Database table normalization",
            "HTML CSS flexbox layouts",
            "Maven artifact publishing"
        ],
        ans: 0,
        exp: "AOP separates cross-cutting concerns (logging, caching, security, transactions) from core business logic to reduce code scattering and tangling."
    },
    {
        id: "j8_02",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "AOP Overview & Terminology",
        difficulty: "Medium",
        q: "Which mechanism does Spring AOP use at runtime to apply aspects to Spring beans?",
        options: [
            "Modifying the javac compiler binary",
            "Dynamic proxies (JDK dynamic proxies for interfaces or CGLIB subclass proxies)",
            "Manually rewriting .java source files on disk",
            "Running a separate microservice for every method call"
        ],
        ans: 1,
        exp: "Spring AOP creates runtime dynamic proxies wrapping target beans (JDK proxy when implementing interfaces or CGLIB subclass proxy by default in Spring Boot)."
    },
    {
        id: "j8_03",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "AOP Overview & Terminology",
        difficulty: "Easy",
        q: "Which pair of annotations declares a Spring-managed class as an AOP Aspect?",
        options: [
            "@Aspect and @Component (so Spring registers it as a bean)",
            "@Service and @PointcutOnly",
            "@Entity and @Aspect",
            "@Proxy and @Controller"
        ],
        ans: 0,
        exp: "@Aspect marks the class as an aspect definition, and @Component registers it in the Spring container so it is scanned and woven."
    },
    {
        id: "j8_04",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Advice (Before, After, Around, AfterReturning, AfterThrowing)",
        difficulty: "Medium",
        q: "What is the key difference between @After and @AfterReturning advice?",
        options: [
            "@After runs only on exceptions; @AfterReturning runs only before method entry",
            "@After runs always (like a finally block) regardless of outcome, while @AfterReturning runs only when the method completes normally without throwing an exception",
            "@AfterReturning prevents the method from returning a value",
            "There is no difference between them"
        ],
        ans: 1,
        exp: "@After (finally advice) executes whether the method succeeds or throws; @AfterReturning executes only on normal completion and can inspect the returned value."
    },
    {
        id: "j8_05",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Advice (Before, After, Around, AfterReturning, AfterThrowing)",
        difficulty: "Medium",
        q: "Which advice annotation executes only if the target method exits by throwing an exception, letting you log or inspect the thrown error via throwing = \"ex\"?",
        options: [
            "@Before",
            "@AfterCatch",
            "@AfterThrowing",
            "@OnException"
        ],
        ans: 2,
        exp: "@AfterThrowing(pointcut = \"...\", throwing = \"ex\") runs when a matched join point throws an exception matching the parameter type."
    },
    {
        id: "j8_06",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Join Points, Pointcuts & Aspects",
        difficulty: "Easy",
        q: "In Spring AOP, what kinds of Join Points are supported?",
        options: [
            "Constructor calls and static field reads",
            "Method executions on Spring-managed beans only",
            "Exception catch blocks inside static methods",
            "Local variable assignments"
        ],
        ans: 1,
        exp: "Unlike full AspectJ, proxy-based Spring AOP supports only method execution join points on Spring-managed beans."
    },
    {
        id: "j8_07",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Join Points, Pointcuts & Aspects",
        difficulty: "Hard",
        q: "What does the pointcut expression execution(* com.app.service.*.*(..)) match?",
        options: [
            "Only void methods returning nothing in com.app",
            "Only constructors with zero arguments",
            "Any method with any return type and any arguments in classes directly inside com.app.service",
            "All private fields in com.app.service"
        ],
        ans: 2,
        exp: "The first * matches any return type, com.app.service.*.* matches any class and method in that package, and (..) matches zero or more parameters."
    },
    {
        id: "j8_08",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Request Logging using AOP",
        difficulty: "Medium",
        q: "When writing a logging aspect with @Around advice to measure a controller method's execution time, which object MUST you invoke so the target method actually executes?",
        options: [
            "ProceedingJoinPoint.proceed()",
            "JoinPoint.executeNow()",
            "AspectContext.run()",
            "TargetMethod.invoke()"
        ],
        ans: 0,
        exp: "Recording start time before pjp.proceed() and elapsed time after it lets @Around advice time and return the real method result."
    },
    {
        id: "j8_09",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Request Logging using AOP",
        difficulty: "Medium",
        q: "Inside a @Before logging advice method accepting a JoinPoint parameter, which calls retrieve the intercepted method's name and argument values?",
        options: [
            "jp.getClassName() and jp.getCookies()",
            "jp.getSignature().getName() and jp.getArgs()",
            "jp.getMethodUrl() and jp.getHeaders()",
            "jp.getReturnValue() and jp.getStatus()"
        ],
        ans: 1,
        exp: "JoinPoint exposes getSignature().getName() for the method name and getArgs() for the runtime arguments passed to the intercepted method."
    },
    {
        id: "j8_10",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Request Logging using AOP",
        difficulty: "Hard",
        q: "Why does calling another method on the same class via this.helperMethod() inside a Spring bean NOT trigger an AOP logging aspect defined on helperMethod()?",
        options: [
            "AOP disables logging on any method named helperMethod",
            "Spring AOP ignores methods that return String",
            "Java forbids calling methods with this inside beans",
            "Self-invocation bypasses the Spring dynamic proxy and calls the raw target instance directly"
        ],
        ans: 3,
        exp: "Because Spring AOP intercepts calls passing through the proxy wrapper, internal this.method() calls skip the proxy and do not fire advice."
    },

    // ---------- SESSION j9: REST Services with Spring (12 MCQs) ----------
    {
        id: "j25",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "Building REST APIs with Spring Boot & JSON",
        difficulty: "Easy",
        q: "@RestController is a convenience annotation combining:",
        options: ["@Controller + @ResponseBody", "@Service + @ResponseBody", "@Component + @RequestMapping", "@Controller + @ModelAttribute"],
        ans: 0,
        exp: "@RestController combines @Controller and @ResponseBody so return values are serialized directly to HTTP response bodies (JSON/XML)."
    },
    {
        id: "j26",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "Building REST APIs with Spring Boot & JSON",
        difficulty: "Medium",
        q: "Which annotation binds a value from the URL path template /users/{id} to a controller method parameter?",
        options: ["@RequestParam", "@PathVariable", "@RequestBody", "@RequestHeader"],
        ans: 1,
        exp: "@PathVariable extracts URI template variables like {id}, whereas @RequestParam reads query parameters (?id=5)."
    },
    {
        id: "j27",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "REST CRUD Operations & Postman testing",
        difficulty: "Medium",
        q: "Which HTTP status code is most appropriate after successfully creating a new resource via POST?",
        options: ["200 OK", "201 Created", "204 No Content", "302 Found"],
        ans: 1,
        exp: "201 Created indicates the request succeeded and resulted in one or more new resources being created."
    },
    {
        id: "j9_01",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "RESTful Web Services Introduction",
        difficulty: "Easy",
        q: "What does the REST architectural constraint of \"Statelessness\" mean?",
        options: [
            "Each HTTP request from a client must contain all information needed to understand and process it, without storing client session state on the server",
            "REST APIs are forbidden from reading or writing to databases",
            "REST APIs can only return plain text without JSON",
            "Every REST endpoint must use HTTP GET only"
        ],
        ans: 0,
        exp: "Stateless servers do not keep client session context between requests, improving horizontal scalability and reliability."
    },
    {
        id: "j9_02",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "RESTful Web Services Introduction",
        difficulty: "Hard",
        q: "Which HTTP method is specifically meant for applying a partial update to an existing resource (e.g., updating only a user's email without resending all fields)?",
        options: [
            "POST",
            "GET",
            "PATCH",
            "HEAD"
        ],
        ans: 2,
        exp: "PATCH applies partial modifications to a resource, whereas PUT replaces the full representation."
    },
    {
        id: "j9_03",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "Building REST APIs with Spring Boot & JSON",
        difficulty: "Easy",
        q: "Which annotation deserializes an incoming JSON HTTP request body into a Java DTO/entity parameter in a Spring REST controller?",
        options: [
            "@ResponseBody",
            "@PathVariable",
            "@RequestBody",
            "@RequestHeader"
        ],
        ans: 2,
        exp: "@RequestBody uses HttpMessageConverters (Jackson by default) to deserialize JSON/XML payloads into Java objects."
    },
    {
        id: "j9_04",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "REST CRUD Operations & Postman testing",
        difficulty: "Easy",
        q: "When testing a POST or PUT JSON endpoint in Postman, which header tells Spring Boot the request payload is formatted as JSON?",
        options: [
            "Accept-Language: json",
            "Host: application/json",
            "Content-Type: application/json",
            "User-Agent: JSON"
        ],
        ans: 2,
        exp: "Content-Type: application/json lets Spring select MappingJackson2HttpMessageConverter to parse the request body."
    },
    {
        id: "j9_05",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "REST CRUD Operations & Postman testing",
        difficulty: "Hard",
        q: "Which annotation enables centralized REST exception handling across all @RestController classes, returning consistent JSON error responses?",
        options: [
            "@GlobalCatch",
            "@RestControllerAdvice (combined with @ExceptionHandler)",
            "@HttpErrorFilter",
            "@SuppressErrors"
        ],
        ans: 1,
        exp: "@RestControllerAdvice combines @ControllerAdvice and @ResponseBody to intercept exceptions globally and serialize structured JSON error payloads."
    },
    {
        id: "j9_06",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "Java Mail API Integration",
        difficulty: "Medium",
        q: "Which Spring Boot starter and primary interface are used to send emails via SMTP in Spring Boot?",
        options: [
            "spring-boot-starter-mail and JavaMailSender",
            "spring-boot-starter-smtp and EmailController",
            "spring-boot-starter-web and MailServlet",
            "spring-boot-starter-amqp and MailQueue"
        ],
        ans: 0,
        exp: "spring-boot-starter-mail auto-configures a JavaMailSender bean using spring.mail.* properties (host, port, username, password)."
    },
    {
        id: "j9_07",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "Java Mail API Integration",
        difficulty: "Medium",
        q: "When sending an HTML email with file attachments using JavaMailSender, which class should you use instead of SimpleMailMessage?",
        options: [
            "TextMailPacket",
            "SmtpPlainMessage",
            "MimeMessage (typically built via MimeMessageHelper)",
            "ByteStreamEmail"
        ],
        ans: 2,
        exp: "SimpleMailMessage supports plain text only; MimeMessage paired with MimeMessageHelper supports HTML bodies, inline images, and attachments."
    },
    {
        id: "j9_08",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "OpenAPI / Swagger Documentation",
        difficulty: "Medium",
        q: "In Spring Boot 3, which dependency auto-generates OpenAPI 3 documentation and serves an interactive Swagger UI at /swagger-ui/index.html?",
        options: [
            "springfox-legacy-2",
            "maven-javadoc-plugin",
            "spring-boot-starter-thymeleaf",
            "springdoc-openapi-starter-webmvc-ui"
        ],
        ans: 3,
        exp: "springdoc-openapi-starter-webmvc-ui replaces legacy Springfox for Spring Boot 3 / Jakarta EE, producing /v3/api-docs and Swagger UI."
    },
    {
        id: "j9_09",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "OpenAPI / Swagger Documentation",
        difficulty: "Hard",
        q: "Which OpenAPI annotation describes the purpose of a REST controller endpoint method in the generated Swagger documentation?",
        options: [
            "@SwaggerLabel",
            "@EndpointNote",
            "@ApiDocPath",
            "@Operation(summary = \"...\", description = \"...\")"
        ],
        ans: 3,
        exp: "In OpenAPI 3 (io.swagger.v3.oas.annotations), @Operation documents individual endpoints while @Tag groups controllers and @Schema documents DTO fields."
    },

    // ---------- SESSION j10: Testing in Spring (12 MCQs) ----------
    {
        id: "j28",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring MVC Controllers",
        difficulty: "Medium",
        q: "Which Spring Boot test slice annotation loads ONLY the web layer (Controllers, Filters) without starting the full context or DB?",
        options: ["@SpringBootTest", "@DataJpaTest", "@WebMvcTest", "@MockBean"],
        ans: 2,
        exp: "@WebMvcTest auto-configures MockMvc for testing Spring MVC controllers in isolation."
    },
    {
        id: "j10_01",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Data Layer",
        difficulty: "Easy",
        q: "Which Spring Boot test slice annotation configures only JPA repositories, Hibernate, and an embedded in-memory database (like H2) by default?",
        options: [
            "@DataJpaTest",
            "@WebMvcTest",
            "@SpringBootTest",
            "@RestClientTest"
        ],
        ans: 0,
        exp: "@DataJpaTest loads only the persistence slice (entities, repositories, DataSource) for fast, isolated repository testing."
    },
    {
        id: "j10_02",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Data Layer",
        difficulty: "Medium",
        q: "What happens to database changes made inside each @DataJpaTest test method after the method finishes by default?",
        options: [
            "They are permanently saved for the next test method",
            "The test database is exported to CSV",
            "Each test is transactional and automatically rolled back at the end of the method",
            "Only DELETE statements are rolled back"
        ],
        ans: 2,
        exp: "@DataJpaTest is meta-annotated with @Transactional, so Spring rolls back transactions after each test to keep tests isolated and repeatable."
    },
    {
        id: "j10_03",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Data Layer",
        difficulty: "Hard",
        q: "How do you prevent @DataJpaTest from replacing your configured MySQL/PostgreSQL DataSource with an embedded H2 database?",
        options: [
            "@DisableEmbeddedDb",
            "@UseRealDatabase",
            "@SqlMode(live = true)",
            "@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)"
        ],
        ans: 3,
        exp: "Setting replace = Replace.NONE instructs @DataJpaTest to run against the real configured DataSource (e.g., MySQL or a Testcontainer)."
    },
    {
        id: "j10_04",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Service Layer",
        difficulty: "Easy",
        q: "In a pure JUnit 5 + Mockito unit test for a Service class, which pair of annotations creates a mock Repository and injects it into the Service under test?",
        options: [
            "@Mock and @InjectMocks",
            "@Autowired and @Bean",
            "@Service and @Repository",
            "@Test and @BeforeAll"
        ],
        ans: 0,
        exp: "@Mock creates a fake dependency (e.g., UserRepository), and @InjectMocks instantiates the Service injecting those mocks without starting Spring."
    },
    {
        id: "j10_05",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Service Layer",
        difficulty: "Easy",
        q: "Which Mockito annotation activates mock initialization in a JUnit 5 test class?",
        options: [
            "@RunWith(SpringRunner.class)",
            "@ExtendWith(MockitoExtension.class)",
            "@EnableMocking",
            "@SpringBootTest"
        ],
        ans: 1,
        exp: "In JUnit 5, @ExtendWith(MockitoExtension.class) initializes @Mock and @InjectMocks fields cleanly before each test without loading a Spring context."
    },
    {
        id: "j10_06",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Service Layer",
        difficulty: "Medium",
        q: "Which Mockito stubbing and verification syntax checks that userRepo.save(user) was called exactly once during a service test?",
        options: [
            "assertSaved(userRepo, 1)",
            "Mockito.calledOnce(userRepo.save)",
            "when(userRepo.save(user)).once()",
            "verify(userRepo, times(1)).save(user)"
        ],
        ans: 3,
        exp: "verify(mock, times(n)).method(...) asserts how many times a collaborator method was invoked with matching arguments."
    },
    {
        id: "j10_07",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Integration Testing of Spring REST API",
        difficulty: "Medium",
        q: "Which annotation starts the full Spring Boot application context for end-to-end integration testing?",
        options: [
            "@SpringBootTest",
            "@DataJpaTest",
            "@JsonTest",
            "@WebMvcTest"
        ],
        ans: 0,
        exp: "@SpringBootTest bootstraps the complete ApplicationContext (and optionally an embedded server using WebEnvironment.RANDOM_PORT)."
    },
    {
        id: "j10_08",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Integration Testing of Spring REST API",
        difficulty: "Hard",
        q: "When running @SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT), which HTTP client helper bean is auto-configured for executing real HTTP requests against the running embedded server?",
        options: [
            "HttpServletResponse",
            "TestRestTemplate (or WebTestClient)",
            "EntityManager",
            "JdbcTemplate"
        ],
        ans: 1,
        exp: "TestRestTemplate sends real HTTP requests over TCP to the randomly assigned server port and deserializes responses cleanly."
    },
    {
        id: "j10_09",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Integration Testing of Spring REST API",
        difficulty: "Hard",
        q: "Why is WebEnvironment.RANDOM_PORT preferred over DEFINED_PORT in CI/CD integration test suites?",
        options: [
            "DEFINED_PORT disables JSON serialization",
            "RANDOM_PORT skips database initialization",
            "RANDOM_PORT avoids port-already-in-use conflicts when multiple builds or tests run concurrently on the same machine",
            "DEFINED_PORT only supports HTTP DELETE"
        ],
        ans: 2,
        exp: "Binding to an ephemeral random port eliminates port collisions in parallel CI pipelines and local dev environments."
    },
    {
        id: "j10_10",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring MVC Controllers",
        difficulty: "Easy",
        q: "Which MockMvc assertion verifies that a REST endpoint returned HTTP 200 OK?",
        options: [
            ".andExpect(status().isOk())",
            ".andVerify(code == 200)",
            ".assertStatus(200)",
            ".checkHttp(\"OK\")"
        ],
        ans: 0,
        exp: "MockMvcResultMatchers.status().isOk() checks for HTTP 200; similarly isCreated() checks 201 and isNotFound() checks 404."
    },
    {
        id: "j10_11",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring MVC Controllers",
        difficulty: "Medium",
        q: "When testing a Controller slice with @WebMvcTest, why do you commonly annotate its injected Service dependency with @MockBean (or @MockitoBean in Spring Boot 3.4+)?",
        options: [
            "Because @WebMvcTest automatically starts MySQL",
            "Because @WebMvcTest disables Mockito completely",
            "Because MockMvc requires services to be static",
            "Because @WebMvcTest does NOT scan @Service or @Repository beans, so the controller's dependency must be provided as a mock bean in the test context"
        ],
        ans: 3,
        exp: "Since @WebMvcTest loads only web-layer components, mocking the Service layer satisfies controller injection and keeps tests isolated."
    },

    // ---------- SESSION j11: Spring Security & JWT (12 MCQs) ----------
    {
        id: "j29",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "JWT (JSON Web Token) Authorization",
        difficulty: "Easy",
        q: "Which three Base64URL-encoded sections make up a standard JSON Web Token (JWT)?",
        options: ["Header.Payload.Signature", "User.Password.Token", "Key.Value.Hash", "Issuer.Audience.Secret"],
        ans: 0,
        exp: "A JWT consists of Header (algorithm/type), Payload (claims), and Signature separated by dots (.)."
    },
    {
        id: "j30",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "JWT (JSON Web Token) Authorization",
        difficulty: "Hard",
        q: "In Spring Security 6, how do you configure stateless REST APIs using JWT so the server does not create HttpSessions?",
        options: ["SessionCreationPolicy.ALWAYS", "SessionCreationPolicy.IF_REQUIRED", "SessionCreationPolicy.STATELESS", "SessionCreationPolicy.NEVER"],
        ans: 2,
        exp: "SessionCreationPolicy.STATELESS instructs Spring Security never to create or use an HttpSession to obtain the SecurityContext."
    },
    {
        id: "j11_01",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Spring Security with Spring Boot",
        difficulty: "Easy",
        q: "In Spring Security 6 / Spring Boot 3, which bean replaces the deprecated WebSecurityConfigurerAdapter to define HTTP authorization rules?",
        options: [
            "SecurityFilterChain (@Bean)",
            "HttpAuthAdapter",
            "FilterConfigManager",
            "SecurityWebXml"
        ],
        ans: 0,
        exp: "Component-based security configuration defines a @Bean SecurityFilterChain method using HttpSecurity lambda DSL."
    },
    {
        id: "j11_02",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Spring Security with Spring Boot",
        difficulty: "Medium",
        q: "What is the conceptual difference between Authentication and Authorization in Spring Security?",
        options: [
            "They are identical terms for password hashing",
            "Authentication verifies WHO the user is; Authorization checks WHAT resources or actions the authenticated user is permitted to access",
            "Authorization happens before Authentication on every request",
            "Authentication applies only to SQL databases"
        ],
        ans: 1,
        exp: "Authentication confirms identity (login credentials/token), while Authorization enforces roles, authorities, and access policies."
    },
    {
        id: "j11_03",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Spring Security with Spring Boot",
        difficulty: "Medium",
        q: "Which PasswordEncoder implementation is recommended in Spring Security for securely hashing passwords with a random per-user salt?",
        options: [
            "NoOpPasswordEncoder",
            "Base64PasswordEncoder",
            "BCryptPasswordEncoder",
            "PlainTextEncoder"
        ],
        ans: 2,
        exp: "BCrypt is an adaptive, salted hashing algorithm resistant to brute-force and rainbow-table attacks; plain text and unsalted hashes are insecure."
    },
    {
        id: "j11_04",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Basic Authentication",
        difficulty: "Easy",
        q: "How are credentials transmitted in the HTTP Authorization header during HTTP Basic Authentication?",
        options: [
            "As a SHA-512 encrypted cookie",
            "Inside the URL query string ?pass=",
            "As a JSON body on every GET request",
            "As Authorization: Basic <Base64(username:password)>"
        ],
        ans: 3,
        exp: "HTTP Basic encodes username:password in Base64 (NOT encryption!), so it must always be paired with HTTPS/TLS."
    },
    {
        id: "j11_05",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Basic Authentication",
        difficulty: "Medium",
        q: "Why should HTTP Basic Authentication never be used over plain HTTP without TLS/HTTPS?",
        options: [
            "Because Base64 is trivially reversible encoding, allowing attackers on the network to read plaintext credentials",
            "Because Tomcat blocks Authorization headers on port 80",
            "Because Base64 only works for uppercase usernames",
            "Because browsers automatically delete Basic headers on HTTP"
        ],
        ans: 0,
        exp: "Base64 encoding provides zero confidentiality; anyone intercepting unencrypted HTTP traffic can decode username:password immediately."
    },
    {
        id: "j11_06",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Basic Authentication",
        difficulty: "Easy",
        q: "Which HTTP status code does Spring Security return when an unauthenticated client accesses a protected REST endpoint with Basic Auth or JWT missing?",
        options: [
            "200 OK",
            "401 Unauthorized",
            "404 Not Found",
            "500 Internal Server Error"
        ],
        ans: 1,
        exp: "401 Unauthorized indicates missing or invalid authentication; 403 Forbidden indicates the user IS authenticated but lacks required permission."
    },
    {
        id: "j11_07",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Database Authentication & Authorization",
        difficulty: "Medium",
        q: "Which Spring Security interface must a custom service implement to load user credentials and authorities from a JPA database during authentication?",
        options: [
            "AuthTableRepository",
            "SecurityEntityLoader",
            "UserDetailsService (returning a UserDetails object)",
            "PasswordDbAdapter"
        ],
        ans: 2,
        exp: "DaoAuthenticationProvider delegates to UserDetailsService.loadUserByUsername(username) to fetch the stored hash, account flags, and granted authorities."
    },
    {
        id: "j11_08",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Database Authentication & Authorization",
        difficulty: "Medium",
        q: "When using .hasRole(\"ADMIN\") in Spring Security, what authority string does Spring Security automatically check for inside UserDetails.getAuthorities()?",
        options: [
            "ADMIN_ONLY",
            "GROUP_ADMIN",
            "AUTH_ADMIN",
            "ROLE_ADMIN"
        ],
        ans: 3,
        exp: "hasRole(\"ADMIN\") automatically prepends the ROLE_ prefix and matches ROLE_ADMIN, whereas hasAuthority(\"ADMIN\") matches the exact string."
    },
    {
        id: "j11_09",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Database Authentication & Authorization",
        difficulty: "Hard",
        q: "Which annotation enables method-level authorization such as @PreAuthorize(\"hasRole('ADMIN')\") in Spring Security 6?",
        options: [
            "@EnableMethodAccess",
            "@AllowPreAuth",
            "@EnableRoleFilter",
            "@EnableMethodSecurity"
        ],
        ans: 3,
        exp: "@EnableMethodSecurity replaces the older @EnableGlobalMethodSecurity and activates @PreAuthorize, @PostAuthorize, and related annotations."
    },
    {
        id: "j11_10",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "JWT (JSON Web Token) Authorization",
        difficulty: "Hard",
        q: "Which base class should a custom JWT validation filter extend so it executes exactly once per HTTP request before UsernamePasswordAuthenticationFilter?",
        options: [
            "HttpServlet",
            "OncePerRequestFilter",
            "AuthenticationFailureHandler",
            "RequestContextListener"
        ],
        ans: 1,
        exp: "Extending OncePerRequestFilter ensures the Bearer token is parsed, validated, and stored in SecurityContextHolder once per request dispatch."
    },

    // ---------- SESSION j12: Microservices (12 MCQs) ----------
    {
        id: "j31",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Synchronous Communication: RestTemplate & OpenFeign",
        difficulty: "Medium",
        q: "Which Spring Cloud component allows microservices to communicate declaratively using annotated Java interfaces instead of boilerplate RestTemplate code?",
        options: ["Eureka Server", "Spring Cloud Gateway", "OpenFeign", "Spring Config"],
        ans: 2,
        exp: "OpenFeign generates HTTP client implementations automatically from declarative Java interfaces."
    },
    {
        id: "j32",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "API Gateway & Deployment Patterns",
        difficulty: "Hard",
        q: "What is the primary role of an API Gateway in a Microservices architecture?",
        options: ["Storing relational database backups", "Single entry point handling routing, authentication, rate limiting, and load balancing", "Compiling Java code across services", "Running unit tests"],
        ans: 1,
        exp: "An API Gateway provides a unified entry point for clients, offloading cross-cutting concerns like routing, auth, TLS termination, and throttling."
    },
    {
        id: "j12_01",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Monolithic vs Microservices Architecture",
        difficulty: "Easy",
        q: "What is a major advantage of Microservices architecture over a large Monolithic application?",
        options: [
            "Independent deployment, independent scaling of high-load services, and fault isolation",
            "Zero network latency between modules",
            "No need for automated testing or monitoring",
            "All services must use the exact same programming language and database"
        ],
        ans: 0,
        exp: "Microservices allow teams to build, deploy, scale, and evolve bounded services independently while containing failures."
    },
    {
        id: "j12_02",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Monolithic vs Microservices Architecture",
        difficulty: "Medium",
        q: "Which tradeoff becomes noticeably more complex when migrating from a Monolith to Microservices?",
        options: [
            "Writing a simple POJO class",
            "Distributed tracing, network latency, eventual consistency, and operational deployment complexity",
            "Running javac on a single file",
            "Using HTML forms"
        ],
        ans: 1,
        exp: "Splitting in-process calls into network calls introduces partial failures, distributed logging/tracing, and eventual data consistency challenges."
    },
    {
        id: "j12_03",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Monolithic vs Microservices Architecture",
        difficulty: "Easy",
        q: "What design principle guides splitting a large enterprise system into well-scoped microservices?",
        options: [
            "One microservice per Java class",
            "One microservice per database column",
            "Domain-Driven Design (DDD) Bounded Contexts aligned to business capabilities",
            "Grouping code alphabetically by developer name"
        ],
        ans: 2,
        exp: "Organizing services around business capabilities and DDD bounded contexts minimizes tight coupling and chatty inter-service calls."
    },
    {
        id: "j12_04",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Database Management for Microservices",
        difficulty: "Easy",
        q: "What is the recommended \"Database per Service\" rule in Microservices?",
        options: [
            "Each microservice owns its private database schema and exposes data only through its API, preventing tight table-level coupling",
            "All microservices share a single monolithic table with no foreign keys",
            "Every microservice stores data exclusively in browser cookies",
            "Only the API Gateway is allowed to access databases"
        ],
        ans: 0,
        exp: "Isolating each service's data store lets services choose suitable databases and evolve schemas independently without breaking other services."
    },
    {
        id: "j12_05",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Database Management for Microservices",
        difficulty: "Hard",
        q: "Because traditional ACID two-phase commits across separate service databases scale poorly, which pattern maintains data consistency across microservices using local transactions and compensating actions?",
        options: [
            "Singleton Pattern",
            "Saga Pattern",
            "Factory Method Pattern",
            "Flyweight Pattern"
        ],
        ans: 1,
        exp: "The Saga pattern breaks a distributed workflow into a sequence of local transactions coordinated by events (choreography) or an orchestrator, running compensating rollbacks on failure."
    },
    {
        id: "j12_06",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Synchronous Communication: RestTemplate & OpenFeign",
        difficulty: "Medium",
        q: "Which resilience pattern (commonly implemented with Resilience4j) prevents cascading failures when a downstream microservice called synchronously becomes slow or unresponsive?",
        options: [
            "Circuit Breaker",
            "Observer Pattern",
            "Decorator Pattern",
            "Adapter Pattern"
        ],
        ans: 0,
        exp: "A Circuit Breaker detects repeated failures/timeouts, opens to fail fast (optionally returning a fallback), and probes recovery periodically."
    },
    {
        id: "j12_07",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Service Registry & Discovery (Eureka)",
        difficulty: "Easy",
        q: "Which annotation turns a Spring Boot application into a Netflix Eureka Service Discovery Server?",
        options: [
            "@EnableEurekaServer",
            "@EnableDiscoveryHost",
            "@SpringServiceRegistry",
            "@EnableLoadBalancer"
        ],
        ans: 0,
        exp: "@EnableEurekaServer activates the Eureka Server registry where client microservices register themselves and look up peers dynamically."
    },
    {
        id: "j12_08",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Service Registry & Discovery (Eureka)",
        difficulty: "Medium",
        q: "Why do microservices look up each other by logical service name (e.g., lb://ORDER-SERVICE) via Eureka instead of hardcoding IP addresses and ports?",
        options: [
            "Because HTTP forbids numeric IP addresses",
            "Because Eureka encrypts all JSON payloads",
            "Because cloud/container instances scale dynamically with ephemeral IPs and ports",
            "Because OpenFeign only works on port 80"
        ],
        ans: 2,
        exp: "In containerized and auto-scaled environments, instance IPs change frequently; Service Discovery maintains a live registry of healthy endpoints."
    },
    {
        id: "j12_09",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Service Registry & Discovery (Eureka)",
        difficulty: "Medium",
        q: "On a standalone Eureka Server application, why are eureka.client.register-with-eureka and eureka.client.fetch-registry typically set to false?",
        options: [
            "To disable REST APIs on the server",
            "To stop Hibernate from dropping tables",
            "To prevent OpenFeign from compiling",
            "So the registry server does not waste resources attempting to register with and fetch the registry from itself"
        ],
        ans: 3,
        exp: "By default Eureka includes client behavior; disabling self-registration and registry fetching is standard for a standalone single-node Eureka server."
    },
    {
        id: "j12_10",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "API Gateway & Deployment Patterns",
        difficulty: "Hard",
        q: "In Spring Cloud Gateway, what is the role of Predicates and Filters on a defined route?",
        options: [
            "Predicates compile Dockerfiles; Filters run JUnit tests",
            "Predicates insert SQL rows; Filters delete expired rows",
            "Predicates serialize JavaBeans; Filters replace Tomcat",
            "Predicates match incoming requests (e.g., path/headers/method), and Filters modify requests or responses (e.g., adding headers, auth checks, rate limiting)"
        ],
        ans: 3,
        exp: "Each Gateway route combines Predicates (matching criteria) with Pre/Post Filters (cross-cutting transformations) before forwarding to the target URI."
    }
]);
