window.CCEE_QUESTIONS = (window.CCEE_QUESTIONS || []).concat([
    // ---------- SESSION j1: Introduction to JavaEE (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j1_em01",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE Overview",
        difficulty: "Easy",
        q: "After Oracle transferred stewardship of Java EE to open source, which organization manages the Jakarta EE specifications?",
        options: [
            "Eclipse Foundation",
            "Linux Kernel Organization",
            "Mozilla Foundation",
            "Free Software Foundation"
        ],
        ans: 0,
        exp: "Oracle donated Java EE to the Eclipse Foundation, where it continues to evolve under the brand Jakarta EE."
    },
    {
        id: "j1_em02",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE Overview",
        difficulty: "Medium",
        q: "How does Jakarta EE (Java EE) relate to Java SE?",
        options: [
            "Jakarta EE replaces the JVM with a browser engine",
            "Jakarta EE builds on top of Java SE, adding enterprise APIs such as Servlet, JPA, CDI, and Bean Validation",
            "Jakarta EE runs only on older Java 6 runtimes and drops Java SE classes",
            "Java SE is a subset of Jakarta EE dedicated strictly to HTML templates"
        ],
        ans: 1,
        exp: "Jakarta EE extends Java SE with standardized enterprise specifications for web, persistence, security, and messaging applications."
    },
    {
        id: "j1_em03",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE Container",
        difficulty: "Easy",
        q: "What is the default HTTP port on which Apache Tomcat listens for incoming web requests?",
        options: [
            "3306",
            "8761",
            "8080",
            "21"
        ],
        ans: 2,
        exp: "Tomcat defaults to port 8080 for HTTP traffic (3306 is MySQL, 8761 is Eureka, and 21 is FTP)."
    },
    {
        id: "j1_em04",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE Container",
        difficulty: "Medium",
        q: "What is the role of JNDI (Java Naming and Directory Interface) inside a Java EE container?",
        options: [
            "Compiling JSP pages into Java bytecode",
            "Encrypting HTTP cookies with RSA keys",
            "Formatting SQL query outputs as JSON arrays",
            "Allowing applications to look up server-managed resources (such as DataSources) by logical name rather than hardcoding connection details"
        ],
        ans: 3,
        exp: "JNDI decouples application code from environment-specific configuration by binding resources like JDBC connection pools to logical names."
    },
    {
        id: "j1_em05",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Packaging Web applications",
        difficulty: "Easy",
        q: "Which optional XML file located inside WEB-INF serves as the Deployment Descriptor for a Java EE web application?",
        options: [
            "web.xml",
            "pom.xml",
            "persistence.xml",
            "server.properties"
        ],
        ans: 0,
        exp: "WEB-INF/web.xml configures servlets, filters, listeners, session timeouts, error pages, and welcome files when annotations are not used."
    },
    {
        id: "j1_em06",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Packaging Web applications",
        difficulty: "Medium",
        q: "Inside a standard WAR archive, where must your application's compiled .class files be located so the web application classloader finds them?",
        options: [
            "META-INF/classes/",
            "WEB-INF/classes/",
            "WEB-INF/lib/",
            "resources/bin/"
        ],
        ans: 1,
        exp: "Application bytecode (.class files following package directories) goes in WEB-INF/classes/, whereas third-party JARs go in WEB-INF/lib/."
    },
    {
        id: "j1_em07",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Web Servers and Application Servers",
        difficulty: "Easy",
        q: "Which of the following is classified as a lightweight Servlet/JSP container rather than a full Jakarta EE application server?",
        options: [
            "GlassFish Full Profile",
            "WildFly Full",
            "Apache Tomcat",
            "IBM WebSphere Traditional"
        ],
        ans: 2,
        exp: "Apache Tomcat (and Eclipse Jetty) implements the Web/Servlet specifications without bundling full EJB/JTA/JMS application-server services."
    },
    {
        id: "j1_em08",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "JavaEE compliant web application",
        difficulty: "Medium",
        q: "In web.xml, what does the <welcome-file-list> element configure?",
        options: [
            "A list of IP addresses blocked by the container firewall",
            "A list of JDBC drivers loaded on server startup",
            "A list of exception classes suppressed during logging",
            "Default landing files (e.g., index.html, index.jsp) served when a user requests the application root or a directory URL"
        ],
        ans: 3,
        exp: "When a request ends with a directory path (such as /myapp/), the container checks <welcome-file-list> in order and serves the first matching file."
    },
    {
        id: "j1_em09",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Deployment tools",
        difficulty: "Easy",
        q: "Which standard JDK command-line tool can package, extract, or list the contents of a .war or .jar archive?",
        options: [
            "jar",
            "javadoc",
            "jshell",
            "jps"
        ],
        ans: 0,
        exp: "The JDK's jar utility (e.g., jar -cvf app.war . or jar -tf app.war) handles JAR, WAR, and EAR archives using ZIP format."
    },
    {
        id: "j1_em10",
        module: "java",
        sessionId: "j1",
        topic: "Introduction to JavaEE",
        subtopic: "Web application life cycle",
        difficulty: "Medium",
        q: "Which Servlet API listener interface runs startup and cleanup code when the entire web application is deployed or undeployed?",
        options: [
            "HttpSessionAttributeListener",
            "ServletContextListener",
            "ServletRequestListener",
            "ActionListener"
        ],
        ans: 1,
        exp: "ServletContextListener provides contextInitialized() (called at app startup) and contextDestroyed() (called on shutdown/undeploy)."
    },

    // ---------- SESSION j2: Servlets & Session Management (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j2_em01",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Dynamic Content Generation & Servlet Life Cycle",
        difficulty: "Easy",
        q: "Which sequence shows the exact invocation order of Servlet lifecycle methods by the container?",
        options: [
            "service() -> init() -> destroy()",
            "destroy() -> init() -> service()",
            "init() -> service() -> destroy()",
            "doGet() -> init() -> finalize()"
        ],
        ans: 2,
        exp: "The container loads the Servlet and calls init() once, routes every client request through service(), and calls destroy() once before unloading."
    },
    {
        id: "j2_em02",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Dynamic Content Generation & Servlet Life Cycle",
        difficulty: "Medium",
        q: "When you extend jakarta.servlet.http.HttpServlet, how does its default service() method route an incoming HTTP POST request?",
        options: [
            "It always invokes doGet()",
            "It forwards the request directly to index.jsp",
            "It terminates the Servlet instance with destroy()",
            "It inspects the HTTP method and dispatches the request to doPost(HttpServletRequest, HttpServletResponse)"
        ],
        ans: 3,
        exp: "HttpServlet.service() inspects req.getMethod() and dispatches to the matching doGet(), doPost(), doPut(), doDelete(), etc."
    },
    {
        id: "j2_em03",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "HttpServlet, HttpServletRequest, HttpServletResponse",
        difficulty: "Easy",
        q: "Which HttpServletResponse method sets the MIME type (such as \"text/html\" or \"application/json\") before writing the response body?",
        options: [
            "setContentType()",
            "setHeaderType()",
            "setMimeOutput()",
            "setParameterType()"
        ],
        ans: 0,
        exp: "Calling response.setContentType(\"text/html; charset=UTF-8\") sets the Content-Type header so browsers parse the response correctly."
    },
    {
        id: "j2_em04",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "HttpServlet, HttpServletRequest, HttpServletResponse",
        difficulty: "Medium",
        q: "What is the key difference between request.getParameter(\"user\") and request.getAttribute(\"user\")?",
        options: [
            "getParameter() returns an Object; getAttribute() returns a String[]",
            "getParameter() reads String data sent by the client (query/form); getAttribute() reads server-side Java Objects attached during request forwarding",
            "getAttribute() reads browser cookies directly from disk",
            "They are aliases returning the exact same value"
        ],
        ans: 1,
        exp: "Client form/URL values come in as Strings via getParameter(), while server components share arbitrary Java Objects via setAttribute()/getAttribute()."
    },
    {
        id: "j2_em05",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Session Tracking: Cookies, HttpSession, Request Dispatcher",
        difficulty: "Easy",
        q: "What is the default cookie name used by Servlet containers like Apache Tomcat to track a client's HttpSession ID?",
        options: [
            "TOMCAT_USER",
            "SESSION_TOKEN_KEY",
            "JSESSIONID",
            "HTTP_STATE"
        ],
        ans: 2,
        exp: "Per the Servlet specification, containers store the active session identifier in a cookie named JSESSIONID by default."
    },
    {
        id: "j2_em06",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Session Tracking: Cookies, HttpSession, Request Dispatcher",
        difficulty: "Medium",
        q: "Which HttpSession method should a Logout Servlet call to immediately destroy the current user's session and unbind all its attributes?",
        options: [
            "session.close()",
            "session.destroyNow()",
            "session.resetAttributes()",
            "session.invalidate()"
        ],
        ans: 3,
        exp: "Calling session.invalidate() terminates the session immediately on the server so subsequent requests cannot reuse that session state."
    },
    {
        id: "j2_em07",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Page Navigation, Listeners & Filters",
        difficulty: "Medium",
        q: "How does RequestDispatcher.include(req, res) differ from RequestDispatcher.forward(req, res)?",
        options: [
            "include() embeds the target resource's output into the current response and returns control to the caller; forward() transfers control completely",
            "include() performs a client-side HTTP 302 redirect",
            "forward() can only target static CSS files",
            "include() clears all attributes from HttpServletRequest"
        ],
        ans: 0,
        exp: "include() is ideal for reusable fragments like headers/footers because control returns to the calling Servlet/JSP afterward, unlike forward()."
    },
    {
        id: "j2_em08",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Jakarta EE Overview",
        difficulty: "Easy",
        q: "Starting with which major version did Apache Tomcat adopt Jakarta EE 9 and require jakarta.servlet.* imports instead of javax.servlet.*?",
        options: [
            "Tomcat 7",
            "Tomcat 10",
            "Tomcat 8.5",
            "Tomcat 9"
        ],
        ans: 1,
        exp: "Tomcat 9 supports javax.servlet.* (Java EE 8), whereas Tomcat 10+ implements Jakarta Servlet 5/6 under the jakarta.servlet.* namespace."
    },
    {
        id: "j2_em09",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Servlet API, Deployment & Annotations",
        difficulty: "Easy",
        q: "Which annotation declares a Servlet class and maps it to a URL pattern (such as \"/login\") without configuring <servlet> tags in web.xml?",
        options: [
            "@ServletMap",
            "@WebListener",
            "@WebServlet",
            "@RestController"
        ],
        ans: 2,
        exp: "@WebServlet(\"/login\") registers the HttpServlet directly with the Servlet container using annotation metadata."
    },
    {
        id: "j2_em10",
        module: "java",
        sessionId: "j2",
        topic: "Servlets & Session Management",
        subtopic: "Exception Handling & Servlet/DAO/POJO DB Layers",
        difficulty: "Medium",
        q: "Which web.xml element maps an HTTP status code (such as 404) or Java exception class to a custom error JSP or Servlet?",
        options: [
            "<catch-block>",
            "<exception-handler>",
            "<fallback-route>",
            "<error-page>"
        ],
        ans: 3,
        exp: "<error-page> pairs either <error-code> or <exception-type> with a <location> path inside the web application."
    },

    // ---------- SESSION j3: MVC Architecture & JSP (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j3_em01",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "MVC Architecture",
        difficulty: "Easy",
        q: "In a Servlet-JSP MVC Model 2 application, which component represents the View responsible for rendering HTML markup?",
        options: [
            "DAO class",
            "JSP page",
            "JDBC Driver",
            "web.xml"
        ],
        ans: 1,
        exp: "In MVC Model 2, JSPs render the View, Servlets act as Controllers, and JavaBeans/POJOs with DAOs represent the Model."
    },
    {
        id: "j3_em02",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "MVC Architecture",
        difficulty: "Medium",
        q: "Why do Java web developers commonly store JSP view files inside WEB-INF/views/ instead of the public web root?",
        options: [
            "Tomcat compiles JSPs only when placed in WEB-INF",
            "EL expressions fail outside WEB-INF",
            "To block direct browser access so users must reach views through a Controller Servlet that prepares model data",
            "To convert JSP files automatically into JSON"
        ],
        ans: 2,
        exp: "Direct HTTP requests to WEB-INF are blocked by the container, enforcing the MVC flow via RequestDispatcher.forward() from the Controller."
    },
    {
        id: "j3_em03",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "JSP: Separating UI from Content generation",
        difficulty: "Easy",
        q: "Which comment syntax is a server-side JSP comment that is stripped during translation and NEVER sent in the HTML sent to the browser?",
        options: [
            "<!-- comment -->",
            "// comment",
            "/* comment */",
            "<%-- comment --%>"
        ],
        ans: 3,
        exp: "HTML comments (<!-- -->) appear in the browser's View Source, whereas JSP comments (<%-- --%>) are removed during JSP translation."
    },
    {
        id: "j3_em04",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Directives, Implicit/Explicit Objects, Scriptlets, Expressions, EL",
        difficulty: "Easy",
        q: "Which of the following is NOT a built-in JSP implicit object?",
        options: [
            "connection",
            "request",
            "session",
            "out"
        ],
        ans: 0,
        exp: "JSP provides 9 implicit objects (request, response, out, session, application, config, pageContext, page, and exception on error pages); database connections are never implicit."
    },
    {
        id: "j3_em05",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Directives, Implicit/Explicit Objects, Scriptlets, Expressions, EL",
        difficulty: "Medium",
        q: "How does the include directive (<%@ include file=\"header.jsp\" %>) differ from the include action (<jsp:include page=\"header.jsp\" />)?",
        options: [
            "They behave identically at runtime",
            "The directive merges source code statically at translation time, whereas <jsp:include> includes output dynamically at request time",
            "<jsp:include> cannot include JSP files",
            "The directive runs only inside the browser"
        ],
        ans: 1,
        exp: "<%@ include %> performs a static copy before compilation; <jsp:include> executes the target resource per request and includes its dynamic output."
    },
    {
        id: "j3_em06",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Life cycle of a JSP page",
        difficulty: "Medium",
        q: "Which JSP lifecycle method is invoked once by the container just before removing a compiled JSP Servlet instance from memory?",
        options: [
            "jspFinalize()",
            "_jspClose()",
            "jspDestroy()",
            "destroyPage()"
        ],
        ans: 2,
        exp: "jspDestroy() is the cleanup counterpart to jspInit() and can be overridden inside a <%! %> declaration block to release resources."
    },
    {
        id: "j3_em07",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Scope & JSP Error Page handling",
        difficulty: "Easy",
        q: "Which attribute of the <%@ page ... %> directive names the JSP that should handle uncaught runtime exceptions thrown by the current page?",
        options: [
            "catchPage=\"error.jsp\"",
            "fallback=\"error.jsp\"",
            "onError=\"error.jsp\"",
            "errorPage=\"error.jsp\""
        ],
        ans: 3,
        exp: "Setting errorPage=\"error.jsp\" forwards uncaught exceptions to error.jsp, which itself declares isErrorPage=\"true\"."
    },
    {
        id: "j3_em08",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "Scope & JSP Error Page handling",
        difficulty: "Medium",
        q: "Which of the four standard JSP scopes has the NARROWEST lifetime, expiring as soon as the current JSP finishes executing?",
        options: [
            "page scope",
            "request scope",
            "session scope",
            "application scope"
        ],
        ans: 0,
        exp: "Attributes stored in page scope are visible only within that single JSP page; even forwarded targets cannot see them."
    },
    {
        id: "j3_em09",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "JSTL & Custom tag libraries",
        difficulty: "Easy",
        q: "Which JSTL core tag prints an expression value while escaping XML/HTML special characters by default to help prevent XSS?",
        options: [
            "<c:print>",
            "<c:out>",
            "<c:echo>",
            "<c:write>"
        ],
        ans: 1,
        exp: "<c:out value=\"${userInput}\" /> escapes characters like <, >, and & by default (escapeXml=\"true\"), making output safer than raw EL."
    },
    {
        id: "j3_em10",
        module: "java",
        sessionId: "j3",
        topic: "MVC Architecture & JSP",
        subtopic: "JSTL & Custom tag libraries",
        difficulty: "Medium",
        q: "Which group of JSTL core tags implements multi-branch conditional logic equivalent to if / else-if / else?",
        options: [
            "<c:switch>, <c:case>, <c:default>",
            "<c:if>, <c:elseif>, <c:else>",
            "<c:choose>, <c:when>, <c:otherwise>",
            "<c:branch>, <c:match>, <c:fallback>"
        ],
        ans: 2,
        exp: "Because <c:if> has no else branch in JSTL, multi-way conditionals use <c:choose> containing one or more <c:when> tags and an optional <c:otherwise>."
    },

    // ---------- SESSION j4: Maven & Hibernate Framework (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j4_em01",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Basic Introduction to Maven & Build Life Cycle",
        difficulty: "Easy",
        q: "According to Maven's standard directory layout, where should main application Java source files (.java) be placed?",
        options: [
            "src/app/code",
            "web/src/java",
            "target/classes",
            "src/main/java"
        ],
        ans: 3,
        exp: "Maven enforces convention over configuration: main sources live in src/main/java, resources in src/main/resources, and tests in src/test/java."
    },
    {
        id: "j4_em02",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Basic Introduction to Maven & Build Life Cycle",
        difficulty: "Medium",
        q: "What happens when you execute the command mvn clean install on a Maven project?",
        options: [
            "Deletes the target/ build folder, then compiles, tests, packages the artifact, and installs it into the local ~/.m2/repository",
            "Publishes the project directly to Maven Central on the internet",
            "Deletes ~/.m2/repository and reinstalls the JDK",
            "Runs only unit tests without compiling or packaging"
        ],
        ans: 0,
        exp: "clean removes previous build outputs in target/, and install runs the default lifecycle up to copying the packaged JAR/WAR to the local Maven repo."
    },
    {
        id: "j4_em03",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Hibernate Framework Architecture",
        difficulty: "Easy",
        q: "What does ORM stand for in the context of Hibernate?",
        options: [
            "Object Request Manager",
            "Object-Relational Mapping",
            "Operational Resource Module",
            "Open Runtime Model"
        ],
        ans: 1,
        exp: "ORM (Object-Relational Mapping) bridges the impedance mismatch between Java objects and relational database tables automatically."
    },
    {
        id: "j4_em04",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Hibernate with Annotations",
        difficulty: "Easy",
        q: "Which annotation delegates primary key generation to the database's auto-increment column (e.g., MySQL AUTO_INCREMENT)?",
        options: [
            "@Id(auto = true)",
            "@AutoIncrement",
            "@GeneratedValue(strategy = GenerationType.IDENTITY)",
            "@PrimaryKey(type = \"SERIAL\")"
        ],
        ans: 2,
        exp: "GenerationType.IDENTITY relies on the underlying database's identity/auto-increment column to assign the primary key upon INSERT."
    },
    {
        id: "j4_em05",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Hibernate with Annotations",
        difficulty: "Medium",
        q: "Which @Column attribute combination generates a NOT NULL and UNIQUE constraint on an entity's email column?",
        options: [
            "@Column(required = true, distinct = true)",
            "@Column(notNull = true, pk = true)",
            "@Column(mandatory = true, single = true)",
            "@Column(nullable = false, unique = true)"
        ],
        ans: 3,
        exp: "jakarta.persistence.Column uses nullable = false for NOT NULL and unique = true for UNIQUE constraints in generated DDL."
    },
    {
        id: "j4_em06",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Lifecycle of Hibernate Entities (Transient, Persistent, Detached, Removed)",
        difficulty: "Easy",
        q: "When you instantiate a new entity using Student s = new Student(); before passing it to Hibernate's persist() or save(), what lifecycle state is it in?",
        options: [
            "Transient",
            "Persistent",
            "Detached",
            "Removed"
        ],
        ans: 0,
        exp: "A newly instantiated object not yet associated with a Hibernate Session and having no database representation is in the Transient state."
    },
    {
        id: "j4_em07",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Lifecycle of Hibernate Entities (Transient, Persistent, Detached, Removed)",
        difficulty: "Medium",
        q: "After a Hibernate Session is closed, what state does a previously managed entity enter, and which standard JPA method re-attaches its changes in a new Session?",
        options: [
            "Transient; re-attach with detach()",
            "Detached; synchronize changes with merge()",
            "Removed; synchronize changes with refresh()",
            "Archived; synchronize changes with evict()"
        ],
        ans: 1,
        exp: "Closing the Session detaches entities (dirty checking stops). Calling merge() in a new Session copies state onto a managed instance."
    },
    {
        id: "j4_em08",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Mappings & Relationships (OneToOne, OneToMany, ManyToMany)",
        difficulty: "Medium",
        q: "In JPA / Hibernate, what is the DEFAULT FetchType for single-valued associations (@ManyToOne and @OneToOne)?",
        options: [
            "FetchType.LAZY",
            "FetchType.NONE",
            "FetchType.EAGER",
            "FetchType.BATCH"
        ],
        ans: 2,
        exp: "By JPA specification, @ManyToOne and @OneToOne default to FetchType.EAGER, whereas @OneToMany and @ManyToMany default to FetchType.LAZY."
    },
    {
        id: "j4_em09",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "Collection & Component Mapping",
        difficulty: "Medium",
        q: "If an Order entity embeds the same Address @Embeddable class twice (billingAddress and shippingAddress), which annotation avoids duplicate column name clashes?",
        options: [
            "@DuplicateColumns",
            "@RenameEmbed",
            "@ColumnAlias",
            "@AttributeOverrides (with @AttributeOverride)"
        ],
        ans: 3,
        exp: "@AttributeOverrides lets you remap embedded field names to distinct database columns such as billing_city and shipping_city."
    },
    {
        id: "j4_em10",
        module: "java",
        sessionId: "j4",
        topic: "Maven & Hibernate Framework",
        subtopic: "HQL & JPQL",
        difficulty: "Easy",
        q: "In the JPQL query \"SELECT e FROM Employee e WHERE e.department = :dept\", what is :dept called?",
        options: [
            "Named parameter",
            "Positional parameter",
            "Native SQL macro",
            "Table alias"
        ],
        ans: 0,
        exp: "A token prefixed with a colon (:dept) is a named parameter whose value is bound safely via query.setParameter(\"dept\", value)."
    },

    // ---------- SESSION j5: Spring Framework (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j5_em01",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring Architecture & Modules Overview",
        difficulty: "Easy",
        q: "What does IoC stand for in the Spring Framework?",
        options: [
            "Input Output Caching",
            "Integration of Components",
            "Inversion of Control",
            "Interface Object Casting"
        ],
        ans: 2,
        exp: "Inversion of Control shifts responsibility for creating, configuring, and wiring objects from application code to the Spring container."
    },
    {
        id: "j5_em02",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring Architecture & Modules Overview",
        difficulty: "Medium",
        q: "Which Spring helper class inside the spring-jdbc module eliminates boilerplate Connection, Statement, and ResultSet resource-closing code?",
        options: [
            "HibernateTemplate",
            "RestTemplate",
            "SqlSessionFactory",
            "JdbcTemplate"
        ],
        ans: 3,
        exp: "JdbcTemplate manages opening/closing JDBC resources and translates SQLExceptions into Spring's unchecked DataAccessException hierarchy."
    },
    {
        id: "j5_em03",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring Annotations & IoC Container",
        difficulty: "Easy",
        q: "Which annotation marks a Java class as a source of @Bean factory methods for Java-based Spring configuration?",
        options: [
            "@Configuration",
            "@BeanSource",
            "@FactoryClass",
            "@ComponentScanOnly"
        ],
        ans: 0,
        exp: "@Configuration indicates that a class declares one or more @Bean methods processed by the Spring container to register bean definitions."
    },
    {
        id: "j5_em04",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring Annotations & IoC Container",
        difficulty: "Medium",
        q: "Which pair of Jakarta annotations marks bean lifecycle methods executed after dependency injection completes and just before the container destroys the bean?",
        options: [
            "@OnStart and @OnStop",
            "@PostConstruct and @PreDestroy",
            "@InitBean and @CloseBean",
            "@AfterWire and @BeforeGC"
        ],
        ans: 1,
        exp: "@PostConstruct runs once after dependencies are injected, and @PreDestroy runs on graceful container shutdown for singleton beans."
    },
    {
        id: "j5_em05",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Dependency Injection, Spring Beans, Autowiring & Bean Scopes",
        difficulty: "Easy",
        q: "Which Spring bean scope creates a brand-new instance every time the bean is requested from the IoC container?",
        options: [
            "singleton",
            "application",
            "prototype",
            "global"
        ],
        ans: 2,
        exp: "Unlike singleton (one shared instance per container), prototype scope instantiates a fresh bean object on each lookup or injection."
    },
    {
        id: "j5_em06",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Dependency Injection, Spring Beans, Autowiring & Bean Scopes",
        difficulty: "Medium",
        q: "Which annotation injects an externalized property value (such as @Value(\"${app.title}\")) directly into a Spring bean field?",
        options: [
            "@PropertyInject",
            "@EnvVar",
            "@ConfigField",
            "@Value"
        ],
        ans: 3,
        exp: "@Value resolves property placeholders (${...}) and SpEL expressions (#{...}) directly into bean fields or constructor parameters."
    },
    {
        id: "j5_em07",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Front Controller Pattern (DispatcherServlet)",
        difficulty: "Easy",
        q: "Which enterprise web design pattern does Spring MVC's DispatcherServlet implement by routing all incoming requests through a single entry point?",
        options: [
            "Front Controller Pattern",
            "Flyweight Pattern",
            "Observer Pattern",
            "Bridge Pattern"
        ],
        ans: 0,
        exp: "The Front Controller centralizes request dispatching, mapping, validation, localization, and exception handling before delegating to controllers."
    },
    {
        id: "j5_em08",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring MVC: Model, ModelAndView, HandlerMapping, ViewResolver",
        difficulty: "Easy",
        q: "Which Spring MVC class bundles BOTH the model data attributes and the logical view name into a single return object from a controller method?",
        options: [
            "ViewDataMap",
            "ModelAndView",
            "RequestModel",
            "ResponseView"
        ],
        ans: 1,
        exp: "ModelAndView lets a handler method add attributes via addObject() and set the logical view via setViewName() in one return value."
    },
    {
        id: "j5_em09",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "Spring MVC: Model, ModelAndView, HandlerMapping, ViewResolver",
        difficulty: "Medium",
        q: "In Spring MVC, how does @ModelAttribute differ from @RequestParam when handling an HTML form submission?",
        options: [
            "@ModelAttribute works only for HTTP DELETE",
            "@RequestParam binds entire nested object graphs automatically",
            "@RequestParam binds a single request parameter, whereas @ModelAttribute binds multiple form fields into a command POJO/object",
            "They are identical annotations"
        ],
        ans: 2,
        exp: "@ModelAttribute maps all matching form parameter names onto a JavaBean's properties and optionally exposes it to the view model."
    },
    {
        id: "j5_em10",
        module: "java",
        sessionId: "j5",
        topic: "Spring Framework",
        subtopic: "JSP/Thymeleaf views, Spring Validations, i18n & Localization",
        difficulty: "Medium",
        q: "Which Jakarta Bean Validation constraint ensures a String field is NOT null, NOT empty (\"\"), and contains at least one non-whitespace character?",
        options: [
            "@NotNull",
            "@NotEmpty",
            "@NonWhitespace",
            "@NotBlank"
        ],
        ans: 3,
        exp: "@NotNull allows \"\" and \"   \"; @NotEmpty allows \"   \"; @NotBlank rejects null, empty strings, and whitespace-only strings."
    },

    // ---------- SESSION j6: Spring Boot (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j6_em01",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Essentials & Need of Spring Boot",
        difficulty: "Easy",
        q: "Which official web generator at start.spring.io lets developers scaffold a ready-to-run Spring Boot Maven or Gradle project?",
        options: [
            "Spring Cloud Hub",
            "Spring Initializr",
            "Spring Studio",
            "Spring Composer"
        ],
        ans: 1,
        exp: "Spring Initializr generates the project skeleton, pom.xml/build.gradle, Java version settings, and chosen Spring Boot starters."
    },
    {
        id: "j6_em02",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Essentials & Need of Spring Boot",
        difficulty: "Easy",
        q: "If no server.port property is configured, which port does a Spring Boot web application bind to by default?",
        options: [
            "3000",
            "9090",
            "8000",
            "8080"
        ],
        ans: 3,
        exp: "Spring Boot's embedded web server (Tomcat by default) listens on port 8080 unless overridden by server.port."
    },
    {
        id: "j6_em03",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Essentials & Need of Spring Boot",
        difficulty: "Medium",
        q: "Which static method inside main() bootstraps the Spring ApplicationContext and starts the embedded server in a Spring Boot app?",
        options: [
            "SpringApplication.run(MyApp.class, args)",
            "SpringBoot.startServer(args)",
            "ApplicationContext.boot(MyApp.class)",
            "TomcatLauncher.init(MyApp.class)"
        ],
        ans: 0,
        exp: "SpringApplication.run() creates the ApplicationContext, triggers auto-configuration, scans components, and launches the embedded server."
    },
    {
        id: "j6_em04",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Auto-Configuration & Starters",
        difficulty: "Easy",
        q: "Which optional Spring Boot dependency triggers automatic fast application restarts whenever classpath files change during development?",
        options: [
            "spring-boot-starter-actuator",
            "spring-boot-starter-test",
            "spring-boot-devtools",
            "spring-boot-starter-batch"
        ],
        ans: 2,
        exp: "spring-boot-devtools improves developer productivity with automatic restarts, LiveReload support, and sensible dev-time defaults."
    },
    {
        id: "j6_em05",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Auto-Configuration & Starters",
        difficulty: "Medium",
        q: "How do you disable a specific auto-configuration class (such as DataSourceAutoConfiguration) in a Spring Boot application?",
        options: [
            "@DisableAutoConfig(\"DataSource\")",
            "@SpringBootApplication(exclude = {DataSourceAutoConfiguration.class})",
            "@IgnoreBean(DataSourceAutoConfiguration.class)",
            "@ExcludeStarter(\"jdbc\")"
        ],
        ans: 1,
        exp: "Passing classes to the exclude attribute of @SpringBootApplication (or @EnableAutoConfiguration) turns off those auto-configurations."
    },
    {
        id: "j6_em06",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Spring Boot Auto-Configuration & Starters",
        difficulty: "Medium",
        q: "Which Spring Boot starter bundles Spring MVC, Jackson JSON serialization, validation, and embedded Apache Tomcat?",
        options: [
            "spring-boot-starter-core",
            "spring-boot-starter-jpa",
            "spring-boot-starter-jdbc",
            "spring-boot-starter-web"
        ],
        ans: 3,
        exp: "spring-boot-starter-web provides everything needed to build servlet-based REST APIs and Spring MVC web applications."
    },
    {
        id: "j6_em07",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Building Spring Web Application with Boot",
        difficulty: "Easy",
        q: "Which property in application.properties adds a base context path prefix (e.g., /api) to every endpoint in a Spring Boot web app?",
        options: [
            "server.servlet.context-path=/api",
            "spring.base.url=/api",
            "tomcat.prefix=/api",
            "server.root.route=/api"
        ],
        ans: 0,
        exp: "server.servlet.context-path sets the base path prefix under which DispatcherServlet serves endpoints (e.g., /api/users)."
    },
    {
        id: "j6_em08",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "Building Spring Web Application with Boot",
        difficulty: "Medium",
        q: "Which annotation binds hierarchical properties sharing a prefix (like app.mail.host and app.mail.port) into a strongly typed Java class?",
        options: [
            "@PropertyGroup(\"app.mail\")",
            "@BindConfig(root = \"app.mail\")",
            "@ConfigurationProperties(prefix = \"app.mail\")",
            "@YamlEntity(\"app.mail\")"
        ],
        ans: 2,
        exp: "@ConfigurationProperties maps structured property groups from application.properties or YAML onto type-safe POJOs or records."
    },
    {
        id: "j6_em09",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "CRUD with Spring Boot",
        difficulty: "Easy",
        q: "Which property logs Hibernate-generated SQL queries to the console while debugging Spring Boot CRUD operations?",
        options: [
            "hibernate.print.queries=on",
            "spring.jpa.show-sql=true",
            "spring.sql.console=enabled",
            "jpa.debug.sql=true"
        ],
        ans: 1,
        exp: "spring.jpa.show-sql=true prints SQL statements to stdout (often paired with spring.jpa.properties.hibernate.format_sql=true)."
    },
    {
        id: "j6_em10",
        module: "java",
        sessionId: "j6",
        topic: "Spring Boot",
        subtopic: "CRUD with Spring Boot",
        difficulty: "Medium",
        q: "Which Maven plugin repackages a Spring Boot project into an executable \"fat JAR\" containing all dependencies and the embedded server?",
        options: [
            "maven-war-plugin",
            "maven-javadoc-plugin",
            "maven-clean-plugin",
            "spring-boot-maven-plugin"
        ],
        ans: 3,
        exp: "spring-boot-maven-plugin runs the repackage goal to bundle dependencies and a launcher so the app runs with java -jar app.jar."
    },

    // ---------- SESSION j7: Spring Data JPA (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j7_em01",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Repository support for JPA",
        difficulty: "Easy",
        q: "Which marker interface sits at the root of Spring Data's repository hierarchy above CrudRepository and JpaRepository?",
        options: [
            "DaoBase<T, ID>",
            "EntityStore<T, ID>",
            "Repository<T, ID>",
            "PersistenceRoot<T, ID>"
        ],
        ans: 2,
        exp: "org.springframework.data.repository.Repository<T, ID> is the central marker interface that tells Spring Data to create a repository proxy."
    },
    {
        id: "j7_em02",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Repository support for JPA",
        difficulty: "Medium",
        q: "Why is placing @Repository on an interface that extends JpaRepository<T, ID> optional in Spring Data JPA?",
        options: [
            "Spring Data automatically scans interfaces extending Repository, registers them as Spring beans, and applies exception translation",
            "@Repository disables derived query methods",
            "@Repository is only valid on @Entity classes",
            "JpaRepository interfaces are never managed as Spring beans"
        ],
        ans: 0,
        exp: "Spring Data JPA's repository bootstrap automatically detects sub-interfaces of Repository and backs them with SimpleJpaRepository proxies."
    },
    {
        id: "j7_em03",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "CrudRepository & JpaRepository",
        difficulty: "Easy",
        q: "Which built-in CrudRepository method returns the total number of entities currently stored in the table as a long?",
        options: [
            "size()",
            "length()",
            "totalRows()",
            "count()"
        ],
        ans: 3,
        exp: "repository.count() executes a SELECT COUNT(*) query and returns the total entity count."
    },
    {
        id: "j7_em04",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "CrudRepository & JpaRepository",
        difficulty: "Easy",
        q: "Which built-in method removes a row from the database when you only have its primary key value?",
        options: [
            "removeRow(ID id)",
            "deleteById(ID id)",
            "dropEntity(ID id)",
            "eraseKey(ID id)"
        ],
        ans: 1,
        exp: "CrudRepository defines deleteById(ID id) to remove an entity using its primary key."
    },
    {
        id: "j7_em05",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "CrudRepository & JpaRepository",
        difficulty: "Medium",
        q: "How does JpaRepository.getReferenceById(id) differ from findById(id)?",
        options: [
            "getReferenceById() always executes an eager SELECT immediately",
            "findById() returns null instead of Optional",
            "findById() queries the database immediately returning Optional<T>, while getReferenceById() returns a lazy proxy that hits the DB only when a non-ID field is accessed",
            "getReferenceById() deletes the row after returning it"
        ],
        ans: 2,
        exp: "getReferenceById() replaces the deprecated getOne() and avoids an unnecessary SELECT when you only need a foreign-key reference."
    },
    {
        id: "j7_em06",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Derived Query Methods",
        difficulty: "Easy",
        q: "Which derived query method searches products whose name contains a substring regardless of uppercase/lowercase?",
        options: [
            "findByNameContainingIgnoreCase(String text)",
            "searchNameLikeNoCase(String text)",
            "getNameSubstring(String text)",
            "findByNameHasText(String text)"
        ],
        ans: 0,
        exp: "Spring Data parses Containing as LIKE %?% and IgnoreCase to apply case-insensitive matching (e.g., LOWER())."
    },
    {
        id: "j7_em07",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Derived Query Methods",
        difficulty: "Medium",
        q: "Which derived query method signature retrieves the 5 most expensive products ordered from highest to lowest price?",
        options: [
            "findFiveByPriceMax()",
            "getLimit5ProductsByPrice()",
            "selectTop5PriceOrderDesc()",
            "findTop5ByOrderByPriceDesc()"
        ],
        ans: 3,
        exp: "Combining Top5 with OrderByPriceDesc limits the result set to 5 rows sorted descending by the price field."
    },
    {
        id: "j7_em08",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Derived Query Methods",
        difficulty: "Medium",
        q: "Which derived query method fetches orders whose totalAmount falls inclusively within a min-to-max range?",
        options: [
            "findByTotalAmountInside(double min, double max)",
            "findByTotalAmountBetween(double min, double max)",
            "findByTotalAmountRange(double min, double max)",
            "findByTotalAmountSpan(double min, double max)"
        ],
        ans: 1,
        exp: "The Between keyword translates directly into SQL WHERE total_amount BETWEEN ? AND ?."
    },
    {
        id: "j7_em09",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Custom Queries with @Query",
        difficulty: "Easy",
        q: "Inside a @Query JPQL string, what placeholder refers to the FIRST positional method parameter without requiring @Param?",
        options: [
            "$0",
            "%1",
            "?1",
            "#0"
        ],
        ans: 2,
        exp: "JPQL positional parameters are 1-indexed (?1, ?2, ...), matching the order of parameters declared on the repository method."
    },
    {
        id: "j7_em10",
        module: "java",
        sessionId: "j7",
        topic: "Spring Data JPA",
        subtopic: "Custom Queries with @Query",
        difficulty: "Medium",
        q: "Which attribute on @Modifying ensures Hibernate's first-level persistence context is cleared after a bulk UPDATE/DELETE @Query so subsequent reads see fresh DB values?",
        options: [
            "clearAutomatically = true",
            "evictAll = true",
            "resetSession = true",
            "autoCommit = true"
        ],
        ans: 0,
        exp: "Bulk JPQL updates bypass the persistence context; clearAutomatically = true avoids returning stale cached entities afterward."
    },

    // ---------- SESSION j8: Spring AOP (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j8_em01",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "AOP Overview & Terminology",
        difficulty: "Easy",
        q: "In AOP terminology, what is \"Weaving\"?",
        options: [
            "Converting XML files into Java classes",
            "Writing unit tests for controllers",
            "Compressing JAR files before deployment",
            "Linking aspects with target objects or types to produce advised (proxied) objects"
        ],
        ans: 3,
        exp: "Weaving combines aspect advice with target beans; Spring AOP performs weaving at runtime using dynamic proxies."
    },
    {
        id: "j8_em02",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "AOP Overview & Terminology",
        difficulty: "Easy",
        q: "Which Spring Boot starter dependency enables @Aspect, @Pointcut, and Spring AOP auto-proxying?",
        options: [
            "spring-boot-starter-proxy",
            "spring-boot-starter-aop",
            "spring-boot-starter-weaving",
            "spring-boot-starter-interceptor"
        ],
        ans: 1,
        exp: "spring-boot-starter-aop pulls in spring-aop and aspectjweaver so @Aspect beans are automatically detected and applied."
    },
    {
        id: "j8_em03",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Join Points, Pointcuts & Aspects",
        difficulty: "Easy",
        q: "Which annotation defines a reusable named pointcut signature on an empty method so multiple advice methods can reference it?",
        options: [
            "@Pointcut",
            "@JoinPoint",
            "@MatchRule",
            "@TargetExpr"
        ],
        ans: 0,
        exp: "@Pointcut(\"execution(...)\") on an empty method lets @Before, @After, and @Around reuse the expression without duplicating strings."
    },
    {
        id: "j8_em04",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Join Points, Pointcuts & Aspects",
        difficulty: "Medium",
        q: "What does the pointcut expression within(com.app.service..*) match?",
        options: [
            "Only static constants in com.app.service",
            "Only void methods returning nothing",
            "All method executions inside classes located in com.app.service and any of its sub-packages",
            "Only classes annotated with @Entity"
        ],
        ans: 2,
        exp: "within(...) limits matching to join points inside the specified package or type, and the .. wildcard includes all sub-packages."
    },
    {
        id: "j8_em05",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Join Points, Pointcuts & Aspects",
        difficulty: "Medium",
        q: "In AspectJ pointcut syntax, what is the difference between com.app.service.*.*(..) and com.app.service..*.*(..)?",
        options: [
            "The first matches constructors only; the second matches fields only",
            "The double dot .. matches private methods while single dot matches public methods",
            "There is no difference; they are identical",
            "The single dot matches classes directly in com.app.service; the double dot .. also includes all sub-packages"
        ],
        ans: 3,
        exp: "Using .. after a package name recursively matches classes in that package as well as any nested sub-packages."
    },
    {
        id: "j8_em06",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Advice (Before, After, Around, AfterReturning, AfterThrowing)",
        difficulty: "Easy",
        q: "Which AOP advice executes strictly prior to a matched method call and cannot alter the return value (or skip execution unless it throws an exception)?",
        options: [
            "@Around",
            "@Before",
            "@AfterReturning",
            "@After"
        ],
        ans: 1,
        exp: "@Before runs before method execution begins; once @Before finishes normally, Spring proceeds to invoke the target method."
    },
    {
        id: "j8_em07",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Advice (Before, After, Around, AfterReturning, AfterThrowing)",
        difficulty: "Medium",
        q: "Which attribute on @AfterReturning binds the target method's return value to an advice method parameter for inspection?",
        options: [
            "returning = \"result\"",
            "output = \"result\"",
            "valueBack = \"result\"",
            "capture = \"result\""
        ],
        ans: 0,
        exp: "@AfterReturning(pointcut = \"...\", returning = \"result\") passes the method's returned object into the advice parameter named result."
    },
    {
        id: "j8_em08",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Advice (Before, After, Around, AfterReturning, AfterThrowing)",
        difficulty: "Medium",
        q: "If an @Around advice wraps a non-void target method and forgets to return the value produced by pjp.proceed(), what happens to the caller?",
        options: [
            "Spring automatically restores the original return value",
            "The application fails to start with a BeanCreationException",
            "The caller receives null (or a NullPointerException when unboxing a primitive return type)",
            "The target method executes twice"
        ],
        ans: 2,
        exp: "@Around replaces the call frame completely, so you must capture and return the result of pjp.proceed() for non-void methods."
    },
    {
        id: "j8_em09",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Request Logging using AOP",
        difficulty: "Easy",
        q: "When multiple @Aspect classes match the same controller method, which Spring annotation controls which aspect executes first (lower number = higher precedence)?",
        options: [
            "@FirstAspect",
            "@Sequence",
            "@AspectLevel",
            "@Order"
        ],
        ans: 3,
        exp: "Annotating aspects with @Order(1), @Order(2), etc. defines their precedence chain around matched join points."
    },
    {
        id: "j8_em10",
        module: "java",
        sessionId: "j8",
        topic: "Spring AOP",
        subtopic: "Request Logging using AOP",
        difficulty: "Medium",
        q: "Which pointcut designator matches any Spring bean method marked with a custom annotation such as @LogExecution?",
        options: [
            "marker(com.app.LogExecution)",
            "@annotation(com.app.LogExecution)",
            "withTag(com.app.LogExecution)",
            "annotatedBy(com.app.LogExecution)"
        ],
        ans: 1,
        exp: "@annotation(...) selectively intercepts only methods annotated with the given annotation type — ideal for opt-in request logging."
    },

    // ---------- SESSION j9: REST Services with Spring (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j9_em01",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "RESTful Web Services Introduction",
        difficulty: "Easy",
        q: "Which HTTP method is both safe (does not modify server state) and idempotent, used strictly to retrieve a resource representation?",
        options: [
            "GET",
            "POST",
            "PATCH",
            "DELETE"
        ],
        ans: 0,
        exp: "GET reads a resource without side effects on server state, making it both safe and idempotent."
    },
    {
        id: "j9_em02",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "RESTful Web Services Introduction",
        difficulty: "Medium",
        q: "Which HTTP status code should a REST API return when the client sends malformed JSON or fails request payload validation?",
        options: [
            "204 No Content",
            "301 Moved Permanently",
            "503 Service Unavailable",
            "400 Bad Request"
        ],
        ans: 3,
        exp: "400 Bad Request signals a client-side syntax or validation error, distinguishing it from 404 (not found) or 500 (server error)."
    },
    {
        id: "j9_em03",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "Building REST APIs with Spring Boot & JSON",
        difficulty: "Easy",
        q: "Which composed Spring MVC annotation is shorthand for @RequestMapping(method = RequestMethod.GET)?",
        options: [
            "@FetchMapping",
            "@GetMapping",
            "@ReadMapping",
            "@HttpGet"
        ],
        ans: 1,
        exp: "Spring provides HTTP-verb-specific shortcuts: @GetMapping, @PostMapping, @PutMapping, @PatchMapping, and @DeleteMapping."
    },
    {
        id: "j9_em04",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "Building REST APIs with Spring Boot & JSON",
        difficulty: "Medium",
        q: "Which return type lets a Spring REST controller explicitly customize the HTTP status code, custom headers, AND JSON response body together?",
        options: [
            "HttpPayload<T>",
            "JsonResult<T>",
            "ResponseEntity<T>",
            "StatusBody<T>"
        ],
        ans: 2,
        exp: "ResponseEntity<T> wraps the body object along with HttpStatus and HttpHeaders (e.g., ResponseEntity.status(HttpStatus.CREATED).body(dto))."
    },
    {
        id: "j9_em05",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "REST CRUD Operations & Postman testing",
        difficulty: "Easy",
        q: "Which HTTP status code is conventionally returned by a DELETE endpoint when the resource is deleted successfully with an empty response body?",
        options: [
            "204 No Content",
            "201 Created",
            "302 Found",
            "409 Conflict"
        ],
        ans: 0,
        exp: "204 No Content tells the client the deletion succeeded and there is intentionally no payload body to parse."
    },
    {
        id: "j9_em06",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "REST CRUD Operations & Postman testing",
        difficulty: "Medium",
        q: "Which annotation binds URL query parameters such as ?page=0&size=20 to REST controller method arguments (and supports defaultValue)?",
        options: [
            "@PathVariable",
            "@RequestBody",
            "@RequestHeader",
            "@RequestParam"
        ],
        ans: 3,
        exp: "@RequestParam extracts query string values and supports required = false and defaultValue = \"0\"."
    },
    {
        id: "j9_em07",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "Java Mail API Integration",
        difficulty: "Easy",
        q: "Which Spring Mail class represents a basic plain-text email (to, from, subject, text) sent via JavaMailSender?",
        options: [
            "PlainTextMail",
            "SimpleMailMessage",
            "BasicSmtpPacket",
            "MailEnvelope"
        ],
        ans: 1,
        exp: "SimpleMailMessage handles straightforward text-only emails; use MimeMessage + MimeMessageHelper when sending HTML or attachments."
    },
    {
        id: "j9_em08",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "Java Mail API Integration",
        difficulty: "Medium",
        q: "Which property in application.properties enables SMTP authentication when connecting to providers like Gmail SMTP in Spring Boot?",
        options: [
            "spring.mail.login=required",
            "mail.auth.enable=true",
            "spring.mail.properties.mail.smtp.auth=true",
            "smtp.verify.user=true"
        ],
        ans: 2,
        exp: "Additional JavaMail SMTP flags are nested under spring.mail.properties.*, such as mail.smtp.auth=true and mail.smtp.starttls.enable=true."
    },
    {
        id: "j9_em09",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "OpenAPI / Swagger Documentation",
        difficulty: "Easy",
        q: "By default, which endpoint exposed by springdoc-openapi returns the machine-readable OpenAPI 3 specification in JSON format?",
        options: [
            "/v3/api-docs",
            "/swagger/raw",
            "/openapi/spec.xml",
            "/actuator/docs"
        ],
        ans: 0,
        exp: "springdoc serves the JSON specification at /v3/api-docs and renders the interactive browser UI at /swagger-ui/index.html."
    },
    {
        id: "j9_em10",
        module: "java",
        sessionId: "j9",
        topic: "REST Services with Spring",
        subtopic: "OpenAPI / Swagger Documentation",
        difficulty: "Medium",
        q: "Which OpenAPI 3 annotation placed on a @RestController class groups its endpoints under a named section in Swagger UI?",
        options: [
            "@ApiSection",
            "@SwaggerGroup",
            "@DocCategory",
            "@Tag(name = \"...\", description = \"...\")"
        ],
        ans: 3,
        exp: "@Tag organizes controllers into collapsible groups inside Swagger UI, while @Operation documents individual endpoint methods."
    },

    // ---------- SESSION j10: Testing in Spring (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j10_em01",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Data Layer",
        difficulty: "Easy",
        q: "Which lightweight in-memory relational database is most commonly placed on the test classpath for fast @DataJpaTest repository tests?",
        options: [
            "MongoDB",
            "H2 Database",
            "Redis",
            "Cassandra"
        ],
        ans: 1,
        exp: "Spring Boot automatically configures an embedded H2 database when present on the classpath for isolated @DataJpaTest slices."
    },
    {
        id: "j10_em02",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Data Layer",
        difficulty: "Medium",
        q: "Which Spring Boot test utility can be injected in @DataJpaTest to persist, flush, and clear entities directly without calling the repository under test?",
        options: [
            "TestEntityManager",
            "MockRepositoryHelper",
            "JpaStubContext",
            "DbFixtureBean"
        ],
        ans: 0,
        exp: "TestEntityManager provides test-friendly wrappers around JPA EntityManager (persistFlushFind, flush, clear) for clean repository test setup."
    },
    {
        id: "j10_em03",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Service Layer",
        difficulty: "Easy",
        q: "Which JUnit 5 (Jupiter) annotation marks a method as an executable unit test case?",
        options: [
            "@UnitTest",
            "@Spec",
            "@Test",
            "@Case"
        ],
        ans: 2,
        exp: "org.junit.jupiter.api.Test designates a test method in JUnit 5 (note: test methods do not need to be public in JUnit 5)."
    },
    {
        id: "j10_em04",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Service Layer",
        difficulty: "Easy",
        q: "Which JUnit 5 lifecycle annotation executes a setup method BEFORE EVERY individual @Test method in the class?",
        options: [
            "@BeforeAll",
            "@InitOnce",
            "@PreSuite",
            "@BeforeEach"
        ],
        ans: 3,
        exp: "@BeforeEach runs prior to each test method to reset mutable fixtures; @BeforeAll runs only once per test class."
    },
    {
        id: "j10_em05",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring Service Layer",
        difficulty: "Medium",
        q: "Which Mockito syntax stubs userRepo.findById(1L) to return an Optional containing a sample user during a service unit test?",
        options: [
            "stub(userRepo.findById(1L)).returns(user)",
            "when(userRepo.findById(1L)).thenReturn(Optional.of(user))",
            "mock(userRepo.findById(1L)).give(Optional.of(user))",
            "expect(userRepo.findById(1L)).equal(user)"
        ],
        ans: 1,
        exp: "Mockito's standard stubbing idiom is when(mock.method(args)).thenReturn(value)."
    },
    {
        id: "j10_em06",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring MVC Controllers",
        difficulty: "Easy",
        q: "Which MockMvcRequestBuilders helper simulates an HTTP GET request to /api/products inside a MockMvc test?",
        options: [
            "get(\"/api/products\")",
            "fetch(\"/api/products\")",
            "sendGet(\"/api/products\")",
            "requestGet(\"/api/products\")"
        ],
        ans: 0,
        exp: "mockMvc.perform(get(\"/api/products\")) executes a simulated GET request through DispatcherServlet without opening a TCP port."
    },
    {
        id: "j10_em07",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring MVC Controllers",
        difficulty: "Medium",
        q: "Which MockMvcResultMatchers expression verifies that the top-level JSON field \"name\" in the HTTP response equals \"Amit\"?",
        options: [
            ".andExpect(body().has(\"name\", \"Amit\"))",
            ".andExpect(json().field(\"name\", \"Amit\"))",
            ".andExpect(jsonPath(\"$.name\").value(\"Amit\"))",
            ".andExpect(response().text(\"Amit\"))"
        ],
        ans: 2,
        exp: "jsonPath(\"$.name\").value(\"Amit\") evaluates a JsonPath expression against the JSON response body."
    },
    {
        id: "j10_em08",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Unit Testing Spring MVC Controllers",
        difficulty: "Medium",
        q: "Inside a test class annotated with @WebMvcTest(UserController.class), which annotation injects the auto-configured MockMvc instance?",
        options: [
            "@InjectMocks",
            "@Mock",
            "@Bean",
            "@Autowired"
        ],
        ans: 3,
        exp: "@WebMvcTest auto-configures a MockMvc bean in the Spring test slice context, so tests inject it using @Autowired."
    },
    {
        id: "j10_em09",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Integration Testing of Spring REST API",
        difficulty: "Easy",
        q: "Which Maven command compiles source/test classes and executes all unit tests via the Surefire plugin?",
        options: [
            "mvn compile",
            "mvn test",
            "mvn validate",
            "mvn clean"
        ],
        ans: 1,
        exp: "mvn test runs the test lifecycle phase using maven-surefire-plugin and reports pass/fail summaries."
    },
    {
        id: "j10_em10",
        module: "java",
        sessionId: "j10",
        topic: "Testing in Spring",
        subtopic: "Integration Testing of Spring REST API",
        difficulty: "Medium",
        q: "Which annotation placed on a @SpringBootTest class activates application-test.properties instead of default production settings?",
        options: [
            "@ActiveProfiles(\"test\")",
            "@UseEnv(\"test\")",
            "@ProfileSelect(\"test\")",
            "@TestConfigFile(\"test\")"
        ],
        ans: 0,
        exp: "@ActiveProfiles(\"test\") tells Spring TestContext to load profile-specific properties and @Profile(\"test\") beans."
    },

    // ---------- SESSION j11: Spring Security & JWT (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j11_em01",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Spring Security with Spring Boot",
        difficulty: "Easy",
        q: "Which HTTP status code does Spring Security return when a user IS authenticated but lacks the required role or authority for an endpoint?",
        options: [
            "401 Unauthorized",
            "404 Not Found",
            "403 Forbidden",
            "400 Bad Request"
        ],
        ans: 2,
        exp: "401 signals missing/invalid authentication, whereas 403 Forbidden signals authenticated access denied due to insufficient permissions."
    },
    {
        id: "j11_em02",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Spring Security with Spring Boot",
        difficulty: "Medium",
        q: "Why is CSRF protection typically disabled (.csrf(csrf -> csrf.disable())) for stateless REST APIs secured with JWT Bearer tokens?",
        options: [
            "Because JWT tokens automatically encrypt the database",
            "Because stateless APIs do not rely on browser-managed session cookies, which CSRF attacks exploit",
            "Because CSRF prevents JSON parsing in Jackson",
            "Because Spring Security 6 throws a compile error if CSRF is enabled"
        ],
        ans: 1,
        exp: "CSRF attacks trick browsers into auto-sending ambient session cookies; Authorization: Bearer headers are not sent automatically by browsers."
    },
    {
        id: "j11_em03",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Spring Security with Spring Boot",
        difficulty: "Easy",
        q: "Which annotation placed alongside @Configuration enables Spring Security web customization in a Spring Boot app?",
        options: [
            "@EnableAuthFilter",
            "@SecureApp",
            "@EnableHttpSecurity",
            "@EnableWebSecurity"
        ],
        ans: 3,
        exp: "@EnableWebSecurity marks the security configuration class where your @Bean SecurityFilterChain is defined."
    },
    {
        id: "j11_em04",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Basic Authentication",
        difficulty: "Easy",
        q: "In Spring Security 6's lambda DSL inside SecurityFilterChain, which method turns on HTTP Basic authentication with default settings?",
        options: [
            ".httpBasic(Customizer.withDefaults())",
            ".basicLogin(true)",
            ".enableBasicAuth()",
            ".authMode(Auth.BASIC)"
        ],
        ans: 0,
        exp: "Spring Security 6 replaced chained .httpBasic().and() with lambda DSL: .httpBasic(Customizer.withDefaults())."
    },
    {
        id: "j11_em05",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Basic Authentication",
        difficulty: "Medium",
        q: "Which Spring Security UserDetailsService implementation is handy for quick demos or tests by keeping user accounts in memory without a database?",
        options: [
            "StaticUserRepository",
            "MemoryAuthProvider",
            "InMemoryUserDetailsManager",
            "LocalAccountStore"
        ],
        ans: 2,
        exp: "InMemoryUserDetailsManager stores UserDetails instances in RAM and is ideal for prototypes and unit/integration tests."
    },
    {
        id: "j11_em06",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Database Authentication & Authorization",
        difficulty: "Easy",
        q: "In Spring Security 6 authorizeHttpRequests, which rule grants unauthenticated public access to /auth/login and /swagger-ui/**?",
        options: [
            ".allowAll(\"/auth/login\", \"/swagger-ui/**\")",
            ".requestMatchers(\"/auth/login\", \"/swagger-ui/**\").permitAll()",
            ".publicPaths(\"/auth/login\", \"/swagger-ui/**\")",
            ".openMatchers(\"/auth/login\", \"/swagger-ui/**\").anonymous()"
        ],
        ans: 1,
        exp: "Spring Security 6 uses requestMatchers(...).permitAll() (replacing the older antMatchers(...))."
    },
    {
        id: "j11_em07",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "Database Authentication & Authorization",
        difficulty: "Medium",
        q: "Which class holds the SecurityContext containing the authenticated user's Authentication object for the current request thread?",
        options: [
            "PrincipalRegistry",
            "SessionAuthCache",
            "AuthTokenManager",
            "SecurityContextHolder"
        ],
        ans: 3,
        exp: "SecurityContextHolder.getContext().getAuthentication() gives controllers, services, and filters access to the logged-in user and authorities."
    },
    {
        id: "j11_em08",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "JWT (JSON Web Token) Authorization",
        difficulty: "Easy",
        q: "Which HTTP Authorization header format is standard when sending a JWT access token on a REST API call?",
        options: [
            "Authorization: Bearer <jwt>",
            "Authorization: Basic <jwt>",
            "Authorization: TokenKey=<jwt>",
            "X-Auth-Pass: <jwt>"
        ],
        ans: 0,
        exp: "OAuth 2.0 / JWT REST APIs transmit tokens using the Bearer scheme: Authorization: Bearer <token>."
    },
    {
        id: "j11_em09",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "JWT (JSON Web Token) Authorization",
        difficulty: "Medium",
        q: "Which standard registered JWT claim stores the token's expiration timestamp?",
        options: [
            "iat",
            "sub",
            "exp",
            "iss"
        ],
        ans: 2,
        exp: "exp (Expiration Time) sets when a JWT expires; sub is subject, iat is issued-at, and iss is issuer."
    },
    {
        id: "j11_em10",
        module: "java",
        sessionId: "j11",
        topic: "Spring Security & JWT",
        subtopic: "JWT (JSON Web Token) Authorization",
        difficulty: "Medium",
        q: "Why should sensitive secrets such as plaintext passwords or credit card numbers NEVER be stored inside a JWT payload?",
        options: [
            "Because JWT payloads are limited strictly to 16 bytes",
            "Because a standard JWS payload is only Base64URL-encoded (signed for integrity, NOT encrypted), so anyone holding the token can decode and read it",
            "Because Tomcat removes all string claims automatically",
            "Because Base64URL deletes numeric characters"
        ],
        ans: 1,
        exp: "JWT signatures protect integrity against tampering, not confidentiality; claims in standard signed JWTs are publicly readable after decoding."
    },

    // ---------- SESSION j12: Microservices (10 new MCQs: 5 Easy, 5 Medium) ----------
    {
        id: "j12_em01",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Monolithic vs Microservices Architecture",
        difficulty: "Easy",
        q: "Which statement best describes a Monolithic application architecture?",
        options: [
            "Every feature runs as a separate Docker container with its own database",
            "Services communicate exclusively through Kafka topics",
            "Only frontend JavaScript files are compiled into the server",
            "UI, business logic, and data access are built, packaged, and deployed together as a single unit"
        ],
        ans: 3,
        exp: "A monolith bundles all functional modules into one deployable artifact (such as a single WAR or fat JAR)."
    },
    {
        id: "j12_em02",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Monolithic vs Microservices Architecture",
        difficulty: "Medium",
        q: "What does \"polyglot persistence\" mean in a Microservices architecture?",
        options: [
            "Translating error logs into multiple human languages",
            "Writing SQL queries in both uppercase and lowercase",
            "Allowing different microservices to pick the database technology best suited to their needs (e.g., PostgreSQL, MongoDB, Redis)",
            "Storing every table twice inside the same MySQL instance"
        ],
        ans: 2,
        exp: "Because each microservice owns its own data store, teams can choose relational, document, or graph databases independently per service."
    },
    {
        id: "j12_em03",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Database Management for Microservices",
        difficulty: "Easy",
        q: "Why should Order Service avoid running direct SQL JOIN queries against User Service's private database tables?",
        options: [
            "It breaks service encapsulation and creates tight schema coupling; services should interact through APIs or events instead",
            "SQL JOIN syntax does not work over localhost",
            "Eureka blocks JDBC connections automatically",
            "Microservices cannot use relational databases"
        ],
        ans: 0,
        exp: "Reaching into another service's database causes fragile coupling so schema changes in User Service silently break Order Service."
    },
    {
        id: "j12_em04",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Database Management for Microservices",
        difficulty: "Medium",
        q: "Which pattern splits data modification (commands) and query reads (projections) into separate models so read-heavy microservice endpoints scale independently?",
        options: [
            "Singleton Pattern",
            "CQRS (Command Query Responsibility Segregation)",
            "Template Method Pattern",
            "Proxy Pattern"
        ],
        ans: 1,
        exp: "CQRS separates write operations from read models, often optimizing read databases for fast denormalized queries across service boundaries."
    },
    {
        id: "j12_em05",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Synchronous Communication: RestTemplate & OpenFeign",
        difficulty: "Easy",
        q: "Which annotation placed on a Spring Boot application class enables scanning and proxy generation for @FeignClient interfaces?",
        options: [
            "@EnableRestClients",
            "@EnableHttpProxy",
            "@EnableOpenApi",
            "@EnableFeignClients"
        ],
        ans: 3,
        exp: "@EnableFeignClients detects interfaces annotated with @FeignClient and registers declarative HTTP client beans."
    },
    {
        id: "j12_em06",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Synchronous Communication: RestTemplate & OpenFeign",
        difficulty: "Medium",
        q: "Which annotation on a RestTemplate @Bean enables client-side load balancing so URLs like http://ORDER-SERVICE/orders resolve via Eureka?",
        options: [
            "@AutoRouted",
            "@Discoverable",
            "@LoadBalanced",
            "@EurekaClientBean"
        ],
        ans: 2,
        exp: "@LoadBalanced intercepts logical service-name URLs and resolves them to live instances via Spring Cloud LoadBalancer and Eureka."
    },
    {
        id: "j12_em07",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Service Registry & Discovery (Eureka)",
        difficulty: "Easy",
        q: "What is the conventional default HTTP port for a Netflix Eureka Service Registry server dashboard?",
        options: [
            "8761",
            "8080",
            "3306",
            "5432"
        ],
        ans: 0,
        exp: "Eureka Server listens on port 8761 by convention (http://localhost:8761 shows the registered service instances)."
    },
    {
        id: "j12_em08",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "Service Registry & Discovery (Eureka)",
        difficulty: "Medium",
        q: "Which Spring Boot property defines the logical service ID under which a microservice registers itself inside Eureka?",
        options: [
            "eureka.service.title",
            "spring.application.name",
            "server.app.id",
            "cloud.registry.alias"
        ],
        ans: 1,
        exp: "Eureka clients register using spring.application.name (e.g., ORDER-SERVICE), which OpenFeign and Gateway routes then reference."
    },
    {
        id: "j12_em09",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "API Gateway & Deployment Patterns",
        difficulty: "Easy",
        q: "Which technology is most widely used to package each microservice with its JVM runtime and dependencies into a lightweight, portable deployment unit?",
        options: [
            "Microsoft Access",
            "FTP scripts",
            "Servlet TLD files",
            "Docker containers"
        ],
        ans: 3,
        exp: "Docker containers ensure each microservice runs identically across development, testing, and production environments."
    },
    {
        id: "j12_em10",
        module: "java",
        sessionId: "j12",
        topic: "Microservices",
        subtopic: "API Gateway & Deployment Patterns",
        difficulty: "Medium",
        q: "Which Spring Cloud component centralizes externalized configuration files (like application.properties) for multiple microservices, commonly backed by a Git repository?",
        options: [
            "Spring Cloud Gateway",
            "Spring Boot Actuator",
            "Spring Cloud Config Server",
            "Spring Data REST"
        ],
        ans: 2,
        exp: "Spring Cloud Config Server serves environment-specific properties to all registered microservices from one version-controlled source."
    }
]);
