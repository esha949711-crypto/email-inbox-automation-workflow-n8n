
document.addEventListener("DOMContentLoaded", () => {

  // Theme switcher
  const themeToggle = document.getElementById("themeToggle");

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "☀" : "☾";

    localStorage.setItem("mailmind-theme", isDark ? "dark" : "light");
  });

  // Restore selected theme
  const savedTheme = localStorage.getItem("mailmind-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀";
  }

  // Active navigation
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  function updateNavigation() {
    let current = "home";

    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 180) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current
      );
    });
  }

  window.addEventListener("scroll", updateNavigation);
  updateNavigation();

  // Back to top
  const backTop = document.getElementById("backTop");

  window.addEventListener("scroll", () => {
    backTop.classList.toggle("show", window.scrollY > 450);
  });

  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Interactive sample email summary
  const generateBtn = document.getElementById("generateBtn");
  const summaryContent = document.getElementById("summaryContent");
  const demoStatus = document.getElementById("demoStatus");

  generateBtn.addEventListener("click", () => {

    generateBtn.disabled = true;
    generateBtn.innerHTML = "Preparing Preview... <span>✧</span>";
    demoStatus.textContent = "Preparing illustrative sample...";

    summaryContent.innerHTML = `
      <div class="summary-placeholder">
        <div class="placeholder-icon">◌</div>
        <h3>Preparing your report</h3>
        <p>Loading the example inbox summary...</p>
      </div>
    `;

    setTimeout(() => {

      summaryContent.innerHTML = `
        <h3 class="report-title">Good Morning! Here's Your Inbox Digest</h3>

        <p class="report-date">
          Illustrative daily report · Previous 24 hours
        </p>

        <div class="report-block">
          <h4>✦ Inbox Overview</h4>
          <p>
            Your inbox contains a mixture of work updates,
            meeting notifications and general messages.
            Here is an example of how AI can organize them.
          </p>
        </div>

        <div class="report-block">
          <h4>● Important Messages</h4>
          <ul>
            <li>Review pending work-related communications.</li>
            <li>Check messages requiring a response.</li>
            <li>Review upcoming meeting notifications.</li>
          </ul>
        </div>

        <div class="report-block">
          <h4>✧ AI Insights</h4>
          <p>
            Prioritize messages that require action.
            Group similar updates together and review
            non-urgent notifications when convenient.
          </p>
        </div>

        <div class="report-block">
          <h4>✓ Suggested Next Steps</h4>
          <ul>
            <li>Respond to important messages.</li>
            <li>Review pending tasks.</li>
            <li>Organize remaining emails.</li>
          </ul>
        </div>
      `;

      demoStatus.textContent = "Sample preview generated successfully.";
      generateBtn.innerHTML = "Generate Again <span>↻</span>";
      generateBtn.disabled = false;

    }, 900);

  });

});
