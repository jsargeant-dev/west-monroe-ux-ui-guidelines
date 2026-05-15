const copyButtons = document.querySelectorAll("[data-copy-target]");

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    if (!target) return;

    const text = target.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      const original = button.textContent;
      button.textContent = "Copied";
      window.setTimeout(() => {
        button.textContent = original;
      }, 1400);
    } catch {
      button.textContent = "Copy unavailable";
    }
  });
});

const focusGroups = document.querySelectorAll(".js-focus-group");

focusGroups.forEach((group) => {
  const buttons = Array.from(group.querySelectorAll("button"));

  const resetGroup = () => {
    buttons.forEach((button) => {
      button.classList.remove("is-demo-focused", "is-demo-disabled");
      button.disabled = false;
      button.setAttribute("aria-pressed", "false");
    });
  };

  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
      const isActive = button.classList.contains("is-demo-focused");

      if (isActive) {
        resetGroup();
        return;
      }

      buttons.forEach((peer) => {
        const isSelected = peer === button;
        peer.classList.toggle("is-demo-focused", isSelected);
        peer.classList.toggle("is-demo-disabled", !isSelected);
        peer.disabled = !isSelected;
        peer.setAttribute("aria-pressed", isSelected ? "true" : "false");
      });
    });
  });

  group.addEventListener("mouseleave", () => {
    if (!group.querySelector(".is-demo-focused")) {
      resetGroup();
    }
  });
});

const fieldDemo = document.querySelector(".js-field-demo");

if (fieldDemo) {
  const shell = fieldDemo.querySelector(".field-shell");
  const input = fieldDemo.querySelector("input");
  const dropdown = fieldDemo.querySelector(".dropdown-list");
  const firstItem = fieldDemo.querySelector(".dropdown-list a:first-child");

  const openFieldDemo = () => {
    fieldDemo.classList.add("is-active");
    if (input) input.value = "AI..";
    if (dropdown) dropdown.setAttribute("aria-hidden", "false");
  };

  const closeFieldDemo = () => {
    fieldDemo.classList.remove("is-active", "is-hovering");
    if (input) input.value = "Search for....";
    if (dropdown) dropdown.setAttribute("aria-hidden", "true");
  };

  if (shell) {
    shell.addEventListener("click", () => {
      if (fieldDemo.classList.contains("is-active")) {
        closeFieldDemo();
      } else {
        openFieldDemo();
      }
    });
  }

  if (firstItem) {
    firstItem.addEventListener("mouseenter", () => {
      fieldDemo.classList.add("is-hovering");
    });

    firstItem.addEventListener("mouseleave", () => {
      fieldDemo.classList.remove("is-hovering");
    });
  }
}
