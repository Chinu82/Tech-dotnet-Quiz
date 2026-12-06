var quizData = [
    {
        question: "What is the correct way to register a service with a scoped lifetime in ASP.NET Core's built-in DI container?",
        options: [
            "services.AddSingleton<IMyService, MyService>();",
            "services.AddTransient<IMyService, MyService>();",
            "services.AddScoped<IMyService, MyService>();",
            "services.AddInstance<IMyService>(new MyService());"
        ],
        correctIndex: 2,
        justification: "AddScoped registers a service where a new instance is created once per client request (connection). It is commonly used for database contexts (DbContext).",
        demoCode: `// In Program.cs or Startup.cs\n\n// Scoped: One instance per HTTP request.\nservices.AddScoped<IMyRepository, MyRepository>();\n\n// Transient: A new instance every time it is requested.\nservices.AddTransient<IEmailSender, EmailSender>();\n\n// Singleton: One instance for the entire application lifetime.\nservices.AddSingleton<ICacheService, CacheService>();`
    }
];