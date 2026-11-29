"use strict";

(() => {
  const keys = {
    phishVisits: "demo_phish_visits",
    decoyVisits: "demo_decoy_visits",
    phishSubmits: "demo_phish_submits"
  };

  function showStorageWarning() {
    document.querySelectorAll("[data-storage-warning]").forEach((node) => {
      node.hidden = false;
    });
  }

  function readCount(key) {
    try {
      const value = Number(localStorage.getItem(key));
      return Number.isSafeInteger(value) && value >= 0 ? value : 0;
    } catch {
      showStorageWarning();
      return 0;
    }
  }

  function increment(key) {
    try {
      localStorage.setItem(key, String(Math.min(readCount(key) + 1, Number.MAX_SAFE_INTEGER)));
    } catch {
      showStorageWarning();
    }
  }

  const page = document.body.dataset.page;

  if (page === "phish") {
    increment(keys.phishVisits);
    const form = document.getElementById("coupon-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      document.getElementById("coupon-submit").disabled = true;
      // Valorile câmpurilor nu sunt citite, păstrate sau transmise.
      increment(keys.phishSubmits);
      form.reset();
      window.location.href = "success.html";
    });
    document.getElementById("coupon-submit").disabled = false;
    // La revenirea din memoria cache a istoricului, ștergem valorile rămase în câmpuri.
    window.addEventListener("pageshow", () => {
      form.reset();
      document.getElementById("coupon-submit").disabled = false;
    });
  }

  if (page === "decoy") {
    increment(keys.decoyVisits);
  }

  if (page === "admin") {
    const metrics = [
      ["phish-visits", keys.phishVisits],
      ["decoy-visits", keys.decoyVisits],
      ["phish-submits", keys.phishSubmits]
    ];
    const status = document.getElementById("reset-status");

    function renderStats() {
      metrics.forEach(([id, key]) => {
        document.getElementById(id).textContent = readCount(key).toLocaleString("ro-MD");
      });
    }

    document.getElementById("reset-stats").addEventListener("click", () => {
      let resetSucceeded = true;
      Object.values(keys).forEach((key) => {
        try {
          localStorage.removeItem(key);
        } catch {
          resetSucceeded = false;
          showStorageWarning();
        }
      });
      renderStats();
      status.textContent = resetSucceeded ? "Statisticile au fost resetate." : "Nu s-au putut reseta toate statisticile.";
    });

    window.addEventListener("storage", (event) => {
      if (event.key === null || Object.values(keys).includes(event.key)) {
        status.textContent = "";
        renderStats();
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) renderStats();
    });
    renderStats();
  }
})();
