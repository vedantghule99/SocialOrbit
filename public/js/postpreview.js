document.addEventListener("DOMContentLoaded", () => {
  const textarea = document.getElementById("postContent");
  const platformButtons = document.querySelectorAll(".platform-btn");
  const previewCardsContainer = document.getElementById("previewCards");
  const emptyPreview = document.getElementById("emptyPreview");

  // SVG Icons
  const icons = {
    twitter: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>`,
    linkedin: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
    instagram: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
    facebook: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    Heart: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    MessageCircle: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`,
    Repeat2: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
    Share: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/></svg>`,
    ThumbsUp: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2A3.13 3.13 0 0 1 15 5.88Z"/></svg>`,
    Send: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>`,
  };

  const platformMeta = {
    twitter: { icon: icons.twitter, label: "Twitter / X", colorClass: "platform-twitter" },
    linkedin: { icon: icons.linkedin, label: "LinkedIn", colorClass: "platform-linkedin" },
    instagram: { icon: icons.instagram, label: "Instagram", colorClass: "platform-instagram" },
    facebook: { icon: icons.facebook, label: "Facebook", colorClass: "platform-facebook" },
  };

  // State
  let activePlatforms = [];
  let content = "";

  function renderContent(text) {
    if (!text) return `<span class="placeholder">Your post preview will appear here...</span>`;

    // Replace hashtags with blue text
    const parts = text.split(/(#\w+)/g);
    return parts.map(part => {
      if (part.startsWith("#")) {
        return `<span class="hashtag">${part}</span>`;
      }
      // Escape HTML to prevent XSS
      const div = document.createElement('div');
      div.innerText = part;
      return div.innerHTML;
    }).join('');
  }

  function getActionIcons(platform) {
    if (platform === "twitter") {
      return `${icons.Heart} ${icons.MessageCircle} ${icons.Repeat2} ${icons.Share}`;
    } else if (platform === "linkedin") {
      return `${icons.ThumbsUp} ${icons.MessageCircle} ${icons.Repeat2} ${icons.Send}`;
    } else {
      return `${icons.Heart} ${icons.MessageCircle} ${icons.Send}`;
    }
  }

  function renderPreviews() {
    // Preserve empty preview
    emptyPreview.style.display = activePlatforms.length === 0 ? "flex" : "none";

    // Remove all existing cards
    const existingCards = previewCardsContainer.querySelectorAll(".preview-card");
    existingCards.forEach(card => card.remove());

    if (activePlatforms.length === 0) return;

    activePlatforms.forEach(platform => {
      const meta = platformMeta[platform];
      const card = document.createElement("div");
      card.className = `preview-card ${meta.colorClass}`;

      card.innerHTML = `
        <!-- Platform header -->
        <div class="preview-card__header">
          ${meta.icon}
          <span>${meta.label}</span>
        </div>

        <!-- User row -->
        <div class="preview-card__user">
          <div class="preview-card__avatar">JD</div>
          <div class="preview-card__user-info">
            <p class="preview-card__user-name">John Doe</p>
            <p class="preview-card__user-time">Just now</p>
          </div>
        </div>

        <!-- Content -->
        <div class="preview-card__content">
          <p class="preview-card__text">${renderContent(content)}</p>
        </div>

        <!-- Engagement row -->
        <div class="preview-card__actions">
          ${getActionIcons(platform)}
        </div>
      `;

      previewCardsContainer.appendChild(card);
    });
  }

  // Listeners
  if (textarea) {
    textarea.addEventListener("input", (e) => {
      content = e.target.value;
      renderPreviews();
    });
  }

  platformButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const platform = btn.dataset.platform;


      setTimeout(() => {
        if (btn.classList.contains("active")) {
          if (!activePlatforms.includes(platform)) activePlatforms.push(platform);
        } else {
          activePlatforms = activePlatforms.filter(p => p !== platform);
        }
        renderPreviews();
      }, 10);
    });
  });

  // Media Upload Logic
  const mediaUploadEmpty = document.getElementById("mediaUploadEmpty");
  const mediaInput = document.getElementById("mediaInput");
  const mediaUploadPreviewContainer = document.getElementById("mediaUploadPreviewContainer");
  const mediaPreviewImage = document.getElementById("mediaPreviewImage");
  const mediaPreviewVideo = document.getElementById("mediaPreviewVideo");
  const mediaRemoveBtn = document.getElementById("mediaRemoveBtn");
  const mediaTypeIcon = document.getElementById("mediaTypeIcon");
  const mediaFileName = document.getElementById("mediaFileName");

  let currentMediaUrl = null;

  const imageIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`;
  const videoIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M17 3v18"/><path d="M3 15h18"/><path d="M3 9h18"/></svg>`;

  if (mediaUploadEmpty && mediaInput) {
    mediaUploadEmpty.addEventListener("click", () => {
      mediaInput.click();
    });

    mediaInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (currentMediaUrl) URL.revokeObjectURL(currentMediaUrl);

      currentMediaUrl = URL.createObjectURL(file);
      const isVideo = file.type.startsWith("video/");

      mediaFileName.textContent = file.name;
      mediaTypeIcon.innerHTML = isVideo ? videoIconSVG : imageIconSVG;

      if (isVideo) {
        mediaPreviewImage.classList.add("hidden");
        mediaPreviewVideo.classList.remove("hidden");
        mediaPreviewVideo.src = currentMediaUrl;
      } else {
        mediaPreviewVideo.classList.add("hidden");
        mediaPreviewImage.classList.remove("hidden");
        mediaPreviewImage.src = currentMediaUrl;
      }

      mediaUploadEmpty.classList.add("hidden");
      mediaUploadPreviewContainer.classList.remove("hidden");
    });
  }

  if (mediaRemoveBtn) {
    mediaRemoveBtn.addEventListener("click", () => {
      mediaInput.value = "";
      if (currentMediaUrl) {
        URL.revokeObjectURL(currentMediaUrl);
        currentMediaUrl = null;
      }
      mediaUploadPreviewContainer.classList.add("hidden");
      mediaUploadEmpty.classList.remove("hidden");
      mediaPreviewImage.src = "";
      mediaPreviewVideo.src = "";
    });
  }

});
