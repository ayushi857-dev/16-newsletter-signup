    const form = document.getElementById("form");
    const email = document.getElementById("email");
    const hint = document.getElementById("hint");
    const btn = document.getElementById("submit");

    function burst() {
      const colors = ["#f97316","#ec4899","#a78bfa","#34d399","#facc15"];
      for (let i = 0; i < 40; i++) {
        const c = document.createElement("span");
        c.className = "confetti";
        c.style.left = (Math.random() * 100) + "vw";
        c.style.background = colors[i % colors.length];
        c.style.animationDelay = (Math.random() * .3) + "s";
        c.style.transform = `rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 2200);
      }
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      const v = email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        hint.textContent = "Please enter a valid email address.";
        hint.classList.add("err");
        form.classList.remove("bad"); void form.offsetWidth; form.classList.add("bad");
        email.focus();
        return;
      }
      hint.classList.remove("err");
      hint.textContent = "";
      btn.disabled = true;
      btn.textContent = "Subscribing...";
      setTimeout(() => {
        document.getElementById("signup").classList.add("hidden");
        document.getElementById("done").classList.add("show");
        burst();
      }, 900);
    });

    email.addEventListener("input", () => { hint.textContent = ""; hint.classList.remove("err"); });
  
