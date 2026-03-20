const fs = require('fs');
const file = 'c:/Git_project/SocialOrbit/public/css/createpost.css';
const content = fs.readFileSync(file);
const idx1 = content.indexOf('display: none !important;');
const idx2 = content.indexOf('}', idx1) + 1;
const clean = content.slice(0, idx2).toString('utf8').replace(/\0/g, '');

const correctCss = `
/* Options Row */
.options-row {
  display: flex;
  gap: 20px;
  width: 100%;
}
.options-row > * {
  flex: 1;
}

/* Media Upload Component */
.media-upload-card {
  margin-top: 20px;
}

.media-upload-card h3 {
  margin-top: 0;
  font-size: 14px;
}

.media-upload-empty {
  width: 100%;
  border: 2px dashed #2d2a27;
  border-radius: 12px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: #a09b97;
  cursor: pointer;
  transition: all 0.2s ease;
}

.media-upload-empty:hover {
  border-color: rgba(255, 159, 100, 0.4);
  color: rgba(255, 159, 100, 0.7);
}

.media-upload-icon {
  margin-bottom: 4px;
}

.media-upload-title {
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
}

.media-upload-subtitle {
  font-size: 12px;
}

.media-upload-preview-container {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #2d2a27;
  background: #121212;
}

.media-preview-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.media-preview-media {
  width: 100%;
  max-width: 100%;
  max-height: 192px;
  object-fit: contain;
  display: block;
  margin: 0 auto;
}

.media-remove-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 6px;
  border-radius: 50%;
  background: rgba(18, 18, 18, 0.8);
  border: none;
  color: #ffffff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease;
}

.media-remove-btn:hover {
  background: #000000;
}

.media-info-badge {
  position: absolute;
  bottom: 8px;
  left: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(18, 18, 18, 0.8);
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 12px;
  color: #a09b97;
}

.media-file-name {
  max-width: 150px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
`;

fs.writeFileSync(file, clean + '\n' + correctCss, 'utf8');
console.log('Fixed CSS encoding and updated sizes');
