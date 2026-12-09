// Shared by the landing page, demo and privacy page: analytics loader + waitlist form.
// Both features stay off until assets/config.js is filled in.
(() => {
  const config = window.WEARLY_CONFIG || {};
  const trim = (value) => String(value || "").trim();
  const supabaseUrl = trim(config.supabaseUrl).replace(/\/+$/, "");
  const anonKey = trim(config.supabaseAnonKey);
  const contactEmail = trim(config.contactEmail);
  const analyticsToken = trim(config.cloudflareAnalyticsToken);
  const waitlistOn = Boolean(supabaseUrl && anonKey && contactEmail);
  const instagramOn = Boolean(config.instagramWaitlist && contactEmail);

  // ---- Analytics: Cloudflare Web Analytics (no cookies) ----
  if (analyticsToken) {
    const beacon = document.createElement("script");
    beacon.defer = true;
    beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
    beacon.setAttribute("data-cf-beacon", JSON.stringify({ token: analyticsToken }));
    document.head.appendChild(beacon);
  }

  // ---- Campaign tags: remember utm_* from the landing URL for this visit ----
  const utmKeys = ["utm_source", "utm_medium", "utm_campaign"];
  const utm = {};
  try {
    const params = new URLSearchParams(location.search);
    const stored = JSON.parse(sessionStorage.getItem("wearly-utm") || "{}");
    utmKeys.forEach((key) => {
      const value = (params.get(key) || stored[key] || "").slice(0, 100);
      if (value) utm[key] = value;
    });
    sessionStorage.setItem("wearly-utm", JSON.stringify(utm));
  } catch {
    // Storage blocked: campaign tags are optional.
  }

  // ---- Show the right copy for what is switched on ----
  document.querySelectorAll("[data-analytics]").forEach((el) => {
    el.hidden = el.dataset.analytics !== (analyticsToken ? "on" : "off");
  });
  document.querySelectorAll("[data-waitlist]").forEach((el) => {
    el.hidden = el.dataset.waitlist !== (waitlistOn ? "on" : "off");
  });
  document.querySelectorAll("[data-instagram]").forEach((el) => {
    el.hidden = el.dataset.instagram !== (instagramOn ? "on" : "off");
  });
  // Copy that is only true when no emails are collected anywhere.
  document.querySelectorAll("[data-no-email]").forEach((el) => {
    el.hidden = waitlistOn || instagramOn;
  });
  document.querySelectorAll("[data-contact-email]").forEach((el) => {
    el.textContent = contactEmail;
    if (el.tagName === "A") el.href = "mailto:" + contactEmail;
  });
  if (!waitlistOn) return;

  // ---- Waitlist forms ----
  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  document.querySelectorAll("form.waitlist-form").forEach((form) => {
    const email = form.querySelector('input[type="email"]');
    const consent = form.querySelector('input[name="consent"]');
    const trap = form.querySelector('input[name="company"]');
    const button = form.querySelector('button[type="submit"]');
    const message = form.querySelector(".waitlist-message");
    const label = button.textContent;

    const say = (text, isError) => {
      message.textContent = text;
      message.classList.toggle("is-error", Boolean(isError));
    };
    const done = () => {
      const panel = document.createElement("div");
      panel.className = "waitlist-done";
      panel.setAttribute("role", "status");
      panel.innerHTML =
        "<strong>You’re on the list.</strong><span>We’ll email you an invitation when personal try-on is ready to test.</span>";
      form.replaceWith(panel);
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const address = email.value.trim();
      if (!emailPattern.test(address) || address.length > 254) {
        say("Please enter a valid email address.", true);
        email.focus();
        return;
      }
      if (!consent.checked) {
        say("Please tick the box so we can email you.", true);
        consent.focus();
        return;
      }
      // Bots fill the hidden field; pretend it worked and send nothing.
      if (trap && trap.value) return done();

      button.disabled = true;
      button.textContent = "Joining…";
      say("");
      try {
        const response = await fetch(supabaseUrl + "/rest/v1/waitlist", {
          method: "POST",
          headers: {
            apikey: anonKey,
            Authorization: "Bearer " + anonKey,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            email: address,
            consent: true,
            page: (form.dataset.page || "").slice(0, 40),
            ...utm,
          }),
        });
        // 409 = already on the list. Treat it as success so the form never reveals
        // whether an address is already signed up.
        if (response.ok || response.status === 409) return done();
        throw new Error("HTTP " + response.status);
      } catch {
        say("Something went wrong. Please try again in a moment.", true);
      } finally {
        button.disabled = false;
        button.textContent = label;
      }
    });
  });
})();
