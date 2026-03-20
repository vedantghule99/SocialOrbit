(function () {
  const textarea        = document.getElementById("postContent");
  if (!textarea) return;

  const charCount       = document.getElementById("charCount");
  const hashtagsDiv     = document.getElementById("hashtags");
  const emojiToggle     = document.getElementById("emoji-toggle");
  const emojiPicker     = document.getElementById("emojiPicker");
  const errorMsg        = document.getElementById("platformError");
  const modeButtons     = document.querySelectorAll(".schedule-mode");
  const schedulerInputs = document.getElementById("schedulerInputs");
  const scheduleDate    = document.getElementById("scheduleDate");
  const scheduleTime    = document.getElementById("scheduleTime");
  const saveDraftBtn    = document.getElementById("saveDraftBtn");
  const publishBtn      = document.getElementById("publishBtn");
  const scheduleBtn     = document.getElementById("scheduleBtn");

  const CHAR_LIMITS = {
    twitter:  280,
    linkedin: 3000,
  };

  let selectedPlatforms = [];
  let scheduleMode      = "now";

  const postData = {
    content:     "",
    platforms:   [],
    scheduledAt: null,
  };

  // ─── Helpers ────────────────────────────────────────────────────────────────

  function getActiveLimit() {
    return selectedPlatforms.reduce((min, p) => {
      const limit = CHAR_LIMITS[p];
      return limit ? (min === null ? limit : Math.min(min, limit)) : min;
    }, null);
  }

  function renderCharCount() {
    if (!charCount) return;
    const count       = textarea.value.length;
    const activeLimit = getActiveLimit();

    charCount.textContent = activeLimit ? `${count} / ${activeLimit}` : count;

    if (activeLimit && count > activeLimit) {
      charCount.style.color = "red";
    } else if (activeLimit && count > activeLimit * 0.9) {
      charCount.style.color = "orange";
    } else {
      charCount.style.color = "#a09b97";
    }
  }

  function updateActionButtons() {
    const canAct =
      postData.content.trim() !== "" &&
      postData.platforms.length > 0;

    // publish button — visible only when no schedule is set
    if (publishBtn) {
      publishBtn.disabled = !canAct;
      publishBtn.classList.toggle("hidden", postData.scheduledAt !== null);
    }

    // schedule button — visible only when a valid future date is set
    if (scheduleBtn) {
      scheduleBtn.disabled = !(canAct && postData.scheduledAt instanceof Date);
      scheduleBtn.classList.toggle("hidden", postData.scheduledAt === null);
    }
  }

  // ─── Emoji picker ───────────────────────────────────────────────────────────

  if (emojiToggle && emojiPicker) {
    emojiToggle.addEventListener("click", () => {
      emojiPicker.classList.toggle("hidden");
      emojiToggle.classList.toggle("active");
    });
  }

  document.querySelectorAll(".emoji-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      textarea.value += btn.innerText;
      textarea.dispatchEvent(new Event("input"));
    });
  });

  // ─── Textarea input ─────────────────────────────────────────────────────────

  textarea.addEventListener("input", () => {
    postData.content = textarea.value;
    renderCharCount();
    updateActionButtons();

    if (hashtagsDiv) {
      const hashtags = textarea.value.match(/#\w+/g) || [];
      hashtagsDiv.innerHTML = hashtags
        .map((tag) => `<span class="hashtag-tag">${tag}</span>`)
        .join("");
    }
  });

  // ─── Platform selector ──────────────────────────────────────────────────────

  document.querySelectorAll(".platform-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const platform = btn.dataset.platform;

      if (selectedPlatforms.includes(platform)) {
        selectedPlatforms = selectedPlatforms.filter((p) => p !== platform);
        btn.classList.remove("active");
      } else {
        selectedPlatforms.push(platform);
        btn.classList.add("active");
      }

      postData.platforms = selectedPlatforms;

      if (errorMsg) {
        errorMsg.classList.toggle("hidden", selectedPlatforms.length > 0);
      }

      renderCharCount();
      updateActionButtons();
    });
  });

  // ─── Scheduler mode toggle ──────────────────────────────────────────────────

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      scheduleMode = btn.dataset.mode;

      modeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      if (scheduleMode === "schedule") {
        schedulerInputs?.classList.remove("hidden");
      } else {
        schedulerInputs?.classList.add("hidden");
        if (scheduleDate) scheduleDate.value = "";
        if (scheduleTime) scheduleTime.value = "";
        postData.scheduledAt = null;
      }

      updateActionButtons();
    });
  });

  // ─── Date + time ────────────────────────────────────────────────────────────

  function updateSchedule() {
    if (!scheduleDate || !scheduleTime) return;
    if (scheduleMode !== "schedule") return;

    const date = scheduleDate.value;
    const time = scheduleTime.value;

    // FIX: don't just return — always sync buttons so they
    // reflect the cleared/partial state correctly
    if (!date || !time) {
      postData.scheduledAt = null;
      updateActionButtons();
      return;
    }

    const dt = new Date(`${date}T${time}`);

    if (dt > new Date()) {
      postData.scheduledAt = dt;
    } else {
      // past datetime — clear and optionally surface an error
      postData.scheduledAt = null;
      document.getElementById("dateError")?.classList.remove("hidden");
    }

    updateActionButtons();
  }

  if (scheduleDate) scheduleDate.addEventListener("change", updateSchedule);
  if (scheduleTime) scheduleTime.addEventListener("change", updateSchedule);

  // ─── Action buttons ─────────────────────────────────────────────────────────

  async function submitPost() {
    const mediaInput = document.getElementById("mediaInput");
    const formData = new FormData();
    formData.append("content", postData.content);
    // Send platforms as JSON string or multiple fields
    formData.append("platforms", JSON.stringify(postData.platforms));
    
    if (postData.scheduledAt) {
      formData.append("scheduledAt", postData.scheduledAt.toISOString());
    }

    if (mediaInput && mediaInput.files.length > 0) {
      formData.append("media", mediaInput.files[0]);
    }

    try {
      const response = await fetch("/create", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (data.status === "success") {
        alert(data.message);
        // Optionally reset form here
      } else {
        alert("Failed to publish post.");
      }
    } catch (error) {
      console.error("Error publishing post:", error);
      alert("An error occurred while publishing.");
    }
  }

  saveDraftBtn?.addEventListener("click", () => {
    console.log("Draft saved", postData);
    alert("Draft saved!");
  });

  publishBtn?.addEventListener("click", () => {
    if (!publishBtn.disabled) {
      publishBtn.disabled = true; // prevent double submission
      publishBtn.innerText = "Publishing...";
      submitPost().finally(() => {
        publishBtn.disabled = false;
        publishBtn.innerText = "Publish";
      });
    }
  });

  scheduleBtn?.addEventListener("click", () => {
    if (!scheduleBtn.disabled) {
      scheduleBtn.disabled = true;
      scheduleBtn.innerText = "Scheduling...";
      submitPost().finally(() => {
        scheduleBtn.disabled = false;
        scheduleBtn.innerText = "Schedule";
      });
    }
  });

  // ─── Init ───────────────────────────────────────────────────────────────────

  updateActionButtons();

})();