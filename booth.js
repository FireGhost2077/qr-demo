"use strict";

(() => {
  const variants = [
    { id: "a", page: "phish.html", filename: "qr-varianta-a.png" },
    { id: "b", page: "decoy.html", filename: "qr-varianta-b.png" }
  ];

  variants.forEach((variant) => {
    const container = document.getElementById(`qr-${variant.id}`);
    const button = document.getElementById(`download-${variant.id}`);
    const error = document.getElementById(`error-${variant.id}`);

    function showError(message) {
      error.textContent = message;
      error.hidden = false;
    }

    if (typeof QRCode === "undefined") {
      showError("Generatorul de coduri QR nu s-a încărcat. Verifică conexiunea la internet și reîncarcă pagina. Poți deschide varianta din linkul de mai sus.");
      return;
    }

    try {
      // Adresa URL păstrează directorul proiectului atât pentru file://, cât și pe GitHub Pages.
      new QRCode(container, {
        text: new URL(variant.page, location.href).href,
        width: 280,
        height: 280,
        colorDark: "#15121f",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
      });

      const canvas = container.querySelector("canvas");
      if (!canvas) throw new Error("Canvasul codului QR este indisponibil");

      button.addEventListener("click", () => {
        try {
          // Marginile albe din jurul codului QR ajută la scanarea versiunii tipărite.
          const exportCanvas = document.createElement("canvas");
          exportCanvas.width = 328;
          exportCanvas.height = 328;
          const context = exportCanvas.getContext("2d");
          if (!context) throw new Error("Canvas indisponibil");
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, 328, 328);
          context.drawImage(canvas, 24, 24);
          const link = document.createElement("a");
          link.href = exportCanvas.toDataURL("image/png");
          link.download = variant.filename;
          document.body.appendChild(link);
          link.click();
          link.remove();
          error.hidden = true;
        } catch {
          showError("Fișierul PNG nu s-a putut descărca. Permite descărcările în browser și încearcă din nou.");
        }
      });
      button.disabled = false;
    } catch {
      showError("Codul QR nu s-a putut genera. Deschide proiectul la o adresă mai scurtă sau folosește linkul de mai sus.");
    }
  });
})();
