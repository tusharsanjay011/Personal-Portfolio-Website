
    const body        = document.body;
    const themeToggle = document.getElementById("themeToggle");
    const menuToggle  = document.getElementById("menuToggle");
    const mobileMenu  = document.getElementById("mobileMenu");
    const toTop       = document.getElementById("toTop");
    const allNavLinks = document.querySelectorAll(".nav-links a, .mobile-menu a, .brand, [data-target]");
    const sections    = document.querySelectorAll("main section[id]");

    /* ── Theme ── */
    function setThemeLabel() {
      const dark = body.classList.contains("dark");
      themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      // Sun/moon icons swap via CSS classes — no text needed
    }
    if (localStorage.getItem("theme") === "dark") body.classList.add("dark");
    setThemeLabel();
    themeToggle.addEventListener("click", () => {
      body.classList.toggle("dark");
      localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
      setThemeLabel();
    });

    /* ── Mobile menu toggle ── */
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = mobileMenu.classList.toggle("open");
      menuToggle.classList.toggle("active", open);
    });

    /* ── Nav link clicks: smooth scroll + close mobile menu ── */
    document.querySelectorAll("[data-target]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("data-target");
        const target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior: "smooth" });
        mobileMenu.classList.remove("open");
        menuToggle.classList.remove("active");
      });
    });

    /* ── Close mobile menu on outside click ── */
    document.addEventListener("click", (e) => {
      if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        mobileMenu.classList.remove("open");
        menuToggle.classList.remove("active");
      }
    });

    /* ── Active nav highlight + back-to-top ── */
    function updateNav() {
      let current = "home";
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 130) current = s.id;
      });
      allNavLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("data-target") === current);
      });
      toTop.classList.toggle("show", window.scrollY > 420);
    }
    window.addEventListener("scroll", updateNav, { passive: true });
    updateNav();
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    /* ── Scroll Reveal ── */
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    /* ── Skill bars ── */
    const bars = document.querySelectorAll(".bar span");
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          bars.forEach((bar) => { bar.style.width = bar.dataset.width + "%"; });
          skillObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });
    skillObserver.observe(document.getElementById("skills"));

    /* ── Toast ── */
    const toast     = document.getElementById("toast");
    const toastSub  = document.getElementById("toastSub");
    let toastTimer;

    function showToast(name) {
      toastSub.textContent = "Thanks " + name + "! Your email app will open shortly.";
      clearTimeout(toastTimer);
      toast.classList.remove("shrink");
      void toast.offsetWidth; // force reflow so transition restarts
      toast.classList.add("show");
      requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add("shrink")));
      toastTimer = setTimeout(hideToast, 4500);
    }
    function hideToast() {
      toast.classList.remove("show", "shrink");
      clearTimeout(toastTimer);
    }
    document.getElementById("toastClose").addEventListener("click", hideToast);

    /* ── Contact form ── */
    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name    = document.getElementById("name").value.trim();
      const email   = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      if (!name || !email || !message) {
        document.getElementById("formNote").textContent = "Please fill all fields before sending.";
        return;
      }
      const subject  = encodeURIComponent("Portfolio contact from " + name);
      const bodyText = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message);
      window.location.href = "mailto:tusharsjaiganesh@gmail.com?subject=" + subject + "&body=" + bodyText;
      showToast(name);
      document.getElementById("contactForm").reset();
      document.getElementById("formNote").textContent = "This opens your email app with the message ready to send.";
    });
    const ALL_CERTS=[{"org":"Microsoft","topic":"Secure Storage for Azure Files & Blob","thumb":"images/img002.jpg","full":"images/img003.jpg"},{"org":"Microsoft","topic":"Canvas Apps with Power Apps","thumb":"images/img004.jpg","full":"images/img005.jpg"},{"org":"TCS iON","topic":"Communication Skills","thumb":"images/img006.jpg","full":"images/img007.jpg"},{"org":"Scaler Topics","topic":"Python for Beginners","thumb":"images/img008.jpg","full":"images/img009.jpg"},{"org":"freeCodeCamp","topic":"Responsive Web Design","thumb":"images/img010.jpg","full":"images/img011.jpg"},{"org":"freeCodeCamp","topic":"Legacy Responsive Web Design V8","thumb":"images/img012.jpg","full":"images/img013.jpg"},{"org":"Scaler Topics","topic":"OOP in Java","thumb":"images/img014.jpg","full":"images/img015.jpg"},{"org":"Anthropic","topic":"Claude Code in Action","thumb":"images/img016.jpg","full":"images/img017.jpg"},{"org":"Anthropic","topic":"Claude 101","thumb":"images/img018.jpg","full":"images/img019.jpg"},{"org":"Anthropic","topic":"AI Fluency: Framework & Foundations","thumb":"images/img020.jpg","full":"images/img021.jpg"},{"org":"Anthropic","topic":"Claude with the Anthropic API","thumb":"images/img022.jpg","full":"images/img023.jpg"},{"org":"Anthropic","topic":"Intro to Model Context Protocol","thumb":"images/img024.jpg","full":"images/img025.jpg"},{"org":"Anthropic","topic":"AI Fluency for Educators","thumb":"images/img026.jpg","full":"images/img027.jpg"},{"org":"Anthropic","topic":"AI Fluency for Students","thumb":"images/img028.jpg","full":"images/img029.jpg"},{"org":"Anthropic","topic":"MCP: Advanced Topics","thumb":"images/img030.jpg","full":"images/img031.jpg"},{"org":"Anthropic","topic":"Claude with Amazon Bedrock","thumb":"images/img032.jpg","full":"images/img033.jpg"},{"org":"Anthropic","topic":"Claude with Google Vertex AI","thumb":"images/img034.jpg","full":"images/img035.jpg"},{"org":"Anthropic","topic":"Teaching the AI Fluency Framework","thumb":"images/img036.jpg","full":"images/img037.jpg"},{"org":"Anthropic","topic":"AI Fluency for Nonprofits","thumb":"images/img038.jpg","full":"images/img039.jpg"},{"org":"Anthropic","topic":"Intro to Agent Skills","thumb":"images/img040.jpg","full":"images/img041.jpg"},{"org":"Infosys Springboard","topic":"Python Fundamentals","thumb":"images/img042.jpg","full":"images/img043.jpg"},{"org":"Infosys Springboard","topic":"Java Programming Fundamentals","thumb":"images/img044.jpg","full":"images/img045.jpg"},{"org":"Anthropic","topic":"Intro to Claude Cowork","thumb":"images/img046.jpg","full":"images/img047.jpg"},{"org":"Anthropic","topic":"Introduction to Subagents","thumb":"images/img048.jpg","full":"images/img049.jpg"}];

    /* ─── Certificate Gallery ─── */
    (function(){
      function buildCard(cert){
        var d=document.createElement('div');
        d.className='cert-card';
        d.innerHTML='<img src="'+cert.thumb+'" alt="'+cert.org+' '+cert.topic+'" loading="lazy"><div class="cert-label"><strong>'+cert.org+'</strong><span>'+cert.topic+'</span></div>';
        d.onclick=function(){openLB(cert.full);};
        return d;
      }
      // populate preview: first 3 in row1, next 2 in row2
      var p=document.getElementById('certsPreview');
      var r=document.getElementById('certsRow2');
      var ag=document.getElementById('certsAllGrid');
      ALL_CERTS.slice(0,3).forEach(function(c){p.appendChild(buildCard(c));});
      ALL_CERTS.slice(3,5).forEach(function(c){r.appendChild(buildCard(c));});
      ALL_CERTS.forEach(function(c){ag.appendChild(buildCard(c));});

      // More button
      document.getElementById('certsMoreBtn').onclick=function(){
        document.getElementById('certsOverlay').classList.add('open');
        document.body.style.overflow='hidden';
      };
      // Close modal
      document.getElementById('certsModalClose').onclick=closeModal;
      document.getElementById('certsOverlay').onclick=function(e){if(e.target===this)closeModal();};
      function closeModal(){
        document.getElementById('certsOverlay').classList.remove('open');
        document.body.style.overflow='';
      }
      // Lightbox
      function openLB(src){
        document.getElementById('lbImg').src=src;
        document.getElementById('certLightbox').classList.add('open');
        document.body.style.overflow='hidden';
      }
      document.getElementById('lbClose').onclick=closeLB;
      document.getElementById('certLightbox').onclick=function(e){if(e.target===this)closeLB();};
      function closeLB(){
        document.getElementById('certLightbox').classList.remove('open');
        document.body.style.overflow='';
      }
    })();

  