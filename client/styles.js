export const PAPER_TRAIL_CSS = `
.pt-scroll {
  height: 100%;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
}
.pt-page {
  box-sizing: border-box;
  width: 100%;
  max-width: 1008px;
  margin: 0 auto;
  padding: 28px 24px 48px;
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
  font-size: 14px;
  line-height: 1.55;
  text-align: left;
}
.pt-page *,
.pt-page *::before,
.pt-page *::after { box-sizing: border-box; }

.pt-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 24px;
}
.pt-title {
  margin: 0;
  font-size: 20px;
  line-height: 28px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.pt-tagline {
  margin: 2px 0 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  letter-spacing: 0.02em;
}
.pt-meta {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding-top: 5px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
}
.pt-meta-dot {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
}
.pt-meta-dot.is-busy {
  background: var(--dsw-alias-state-warn-primary);
  animation: pt-pulse 1.1s ease-in-out infinite;
}
@keyframes pt-pulse { 50% { opacity: 0.3; } }

.pt-tabs {
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  margin-top: 18px;
  padding: 4px;
  border-radius: var(--dsw-radius-lg, 16px);
  background: var(--dsw-alias-bg-module-platform);
}
.pt-tab {
  appearance: none;
  height: 32px;
  margin: 0;
  padding: 0 16px;
  border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-md, 12px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  transition: color 160ms ease, background-color 160ms ease, border-color 160ms ease;
}
@media (hover: hover) {
  .pt-tab:hover { color: var(--dsw-alias-label-primary); }
}
.pt-tab[aria-current='page'] {
  border-color: var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}
.pt-tab:focus-visible,
.pt-btn:focus-visible,
.pt-input:focus-visible,
.pt-select:focus-visible,
.pt-textarea:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}

.pt-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 16px;
}
.pt-card {
  min-width: 0;
  padding: 20px 22px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg, 16px);
  background: var(--dsw-alias-bg-layer-1);
}
.pt-topic { padding: 16px 20px; }
.pt-section-head {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 14px;
}
.pt-topic .pt-section-head { margin-bottom: 10px; }
.pt-section-title {
  margin: 0;
  font-size: 15px;
  line-height: 22px;
  font-weight: 600;
  letter-spacing: 0.01em;
}
.pt-section-desc {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}

.pt-row {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}
.pt-row > .pt-field { flex: 1 1 260px; min-width: 0; }
.pt-row > .pt-btn { flex: none; }
.pt-topic-row { align-items: center; }
.pt-topic-row > .pt-input { flex: 1 1 280px; min-width: 0; }
.pt-topic-row > .pt-btn { flex: none; }

.pt-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}
.pt-field-label {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
}
.pt-hint {
  margin: 6px 0 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.pt-input,
.pt-select,
.pt-textarea {
  width: 100%;
  min-width: 0;
  margin: 0;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md, 12px);
  outline: none;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  transition: border-color 160ms ease, box-shadow 160ms ease;
}
.pt-input,
.pt-select {
  height: 32px;
  padding: 0 10px;
}
.pt-textarea {
  min-height: 84px;
  padding: 8px 10px;
  resize: vertical;
}
.pt-input::placeholder,
.pt-textarea::placeholder {
  color: var(--dsw-alias-label-tertiary);
  opacity: 1;
}
.pt-input:focus-visible,
.pt-select:focus-visible,
.pt-textarea:focus-visible {
  border-color: var(--dsw-alias-state-business-primary);
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);
}
.pt-select { width: auto; min-width: 150px; padding-right: 6px; }
.pt-select option {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}

.pt-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  margin: 0;
  padding: 0 12px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md, 12px);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease, opacity 160ms ease;
}
@media (hover: hover) {
  .pt-btn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
}
.pt-btn:active:not(:disabled) { background: var(--dsw-alias-interactive-bg-active); }
.pt-btn:disabled { cursor: not-allowed; opacity: 0.45; }
.pt-btn-primary {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}
@media (hover: hover) {
  .pt-btn-primary:hover:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
}
.pt-btn-primary:active:not(:disabled) { background: var(--dsw-alias-button-primary-hover); }
.pt-btn-sm {
  height: 28px;
  padding: 0 10px;
  border-radius: var(--dsw-radius-sm, 8px);
  font-size: 12px;
  line-height: 18px;
}
.pt-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.pt-actions-tight { margin-top: 10px; }
.pt-actions-spaced { margin-top: 14px; }

.pt-ratio {
  margin-top: 16px;
  padding: 14px 16px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-layer-2);
}
.pt-ratio-head {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-bottom: 9px;
}
.pt-ratio-order {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.pt-ratio-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 16px;
}
.pt-ratio-legend {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 14px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.pt-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
.pt-legend-dot {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary);
}
.pt-legend-dot-1 { background: var(--dsw-alias-state-warn-primary); }
.pt-legend-dot-2 { background: var(--dsw-alias-state-success-primary); }
.pt-weights {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
}
.pt-weight {
  display: flex;
  flex: 1 1 110px;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.pt-weight .pt-input { height: 30px; padding: 0 8px; font-size: 13px; }

.pt-divider {
  height: 0;
  margin: 16px 0;
  border: 0;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.pt-status-block { margin-top: 16px; }
.pt-status-block > .pt-field-label { display: block; margin-bottom: 7px; }

.pt-notice {
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}
.pt-notice.is-error {
  border-color: var(--dsw-alias-state-error-primary);
  background: var(--dsw-alias-interactive-bg-hover-danger);
  color: var(--dsw-alias-state-error-primary);
}
.pt-foot {
  margin: 18px 2px 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}

.pt-column {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}
.pt-empty {
  padding: 18px 16px;
  border: 0.5px dashed var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md, 12px);
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  text-align: center;
}

.pt-topic-picker {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 12px;
  padding: 12px 14px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-layer-2);
}
.pt-topic-picker-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 12px;
}
.pt-topic-picker-head .pt-hint { margin: 0; }
.pt-topic-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 8px;
}
.pt-topic-option {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  min-width: 0;
  padding: 9px 12px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease;
}
@media (hover: hover) {
  .pt-topic-option:hover { background: var(--dsw-alias-interactive-bg-hover); }
}
.pt-topic-option:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}
.pt-topic-option.is-selected {
  border-color: var(--dsw-alias-border-selected);
  background: var(--dsw-alias-bg-layer-3);
}
.pt-topic-option-name {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  line-height: 19px;
  font-weight: 500;
}
.pt-topic-option-desc {
  display: -webkit-box;
  max-width: 100%;
  overflow: hidden;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.pt-topic-option-meta {
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
}

.pt-results { min-width: 0; scroll-margin-top: 16px; }
.pt-result-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 14px;
  min-width: 0;
}
.pt-result-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 12px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
}
.pt-result-group-title {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  font-weight: 600;
}
.pt-count {
  flex: none;
  padding: 1px 8px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
.pt-paper {
  min-width: 0;
  padding: 13px 14px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--dsw-alias-bg-layer-2);
}
.pt-paper-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 12px;
}
.pt-paper-title,
.pt-library-title {
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 21px;
  font-weight: 600;
  text-decoration: none;
  overflow-wrap: anywhere;
}
.pt-library-title { font-size: 13px; line-height: 20px; font-weight: 500; }
.pt-paper-title:hover,
.pt-library-title:hover { text-decoration: underline; }
.pt-paper-meta {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
}
.pt-paper-authors {
  margin: 3px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.pt-paper-reason,
.pt-paper-diff {
  margin: 8px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}
.pt-paper-diff { margin-top: 4px; }
.pt-paper-label {
  display: inline-block;
  margin-right: 6px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.pt-paper-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.pt-paper-action-label {
  margin-right: 2px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
}
.pt-btn.is-current {
  border-color: var(--dsw-alias-border-selected);
  background: var(--dsw-alias-bg-layer-3);
  font-weight: 600;
}
.pt-paper-open {
  margin-left: auto;
  color: var(--dsw-alias-link);
  font-size: 12px;
  line-height: 18px;
  text-decoration: none;
  white-space: nowrap;
}
.pt-paper-open:hover { text-decoration: underline; }

.pt-library-list {
  display: flex;
  flex-direction: column;
  gap: 0;
  min-width: 0;
}
.pt-library-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 0;
  min-width: 0;
}
.pt-library-row + .pt-library-row { border-top: 0.5px solid var(--dsw-alias-border-l1); }
.pt-library-main { flex: 1; min-width: 0; }
.pt-library-meta {
  margin: 3px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.pt-library-tags {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 7px;
}
.pt-tag {
  padding: 1px 6px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 17px;
}
.pt-library-notes {
  margin-left: 3px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 17px;
}
.pt-library-side {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}
.pt-chip {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 17px;
  white-space: nowrap;
}
.pt-recall-note {
  margin: 7px 0 0;
  padding: 7px 9px;
  border-radius: var(--dsw-radius-sm, 8px);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 20px;
}
.pt-recall-quote {
  margin: 6px 0 0;
  padding-left: 9px;
  border-left: 2px solid var(--dsw-alias-border-l3);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.pt-question-list,
.pt-question { min-width: 0; }
.pt-question {
  padding: 11px 0;
}
.pt-question + .pt-question { border-top: 0.5px solid var(--dsw-alias-border-l1); }
.pt-question-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.pt-question-title {
  margin: 0;
  font-size: 14px;
  line-height: 21px;
  font-weight: 600;
}
.pt-question-detail {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  white-space: pre-wrap;
}
.pt-question-links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin-top: 7px;
  font-size: 12px;
  line-height: 18px;
}
.pt-question-links a { color: var(--dsw-alias-link); text-decoration: none; }
.pt-question-links a:hover { text-decoration: underline; }
.pt-map-papers { margin-top: 16px; }
.pt-map-papers-head { margin-bottom: 8px; }
.pt-map-paper {
  padding: 11px 0;
  min-width: 0;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.pt-map-paper-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.pt-note-list {
  margin: 8px 0 0;
  padding-left: 18px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 19px;
}
.pt-note-list li + li { margin-top: 4px; }
.pt-note-kind {
  display: inline-block;
  margin-right: 6px;
  padding: 0 5px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
}
.pt-export {
  margin-top: 10px;
  font-family: var(--dsh-font-family-code-default, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 12px;
  line-height: 18px;
}

.pt-history-list {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.pt-history-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 0;
  min-width: 0;
}
.pt-history-row + .pt-history-row { border-top: 0.5px solid var(--dsw-alias-border-l1); }
.pt-history-main { flex: 1; min-width: 0; }
.pt-history-start {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.pt-history-time {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 20px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.pt-history-summary {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.pt-history-row .pt-hint { margin-top: 2px; }

.pt-title-button {
  display: inline;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  line-height: inherit;
  text-align: left;
  cursor: pointer;
}
.pt-title-button:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 3px;
  border-radius: 4px;
}

.pt-reader-topbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.pt-reader-kicker {
  margin: 0 0 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
  letter-spacing: 0.04em;
}
.pt-reader-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 22px;
  line-height: 30px;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.pt-reader-meta {
  margin: 6px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
}
.pt-reader-tools {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 12px;
}
.pt-reader-tools .pt-paper-open { margin-left: 0; }
.pt-reader-section {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
}
.pt-reader-section > .pt-section-title { margin-bottom: 8px; }
.pt-reader-intro {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 15px;
  line-height: 25px;
}
.pt-reader-abstract {
  margin-top: 8px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 19px;
}
.pt-reader-abstract summary { cursor: pointer; color: var(--dsw-alias-link); }
.pt-reader-abstract p { margin: 8px 0 0; }
.pt-reader-notes { margin-top: 14px; }
.pt-reader-note { padding: 10px 0; }
.pt-reader-note + .pt-reader-note { border-top: 0.5px solid var(--dsw-alias-border-l1); }
.pt-reader-note-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.pt-reader-note-head .pt-hint { margin: 0; }
.pt-reader-note-body {
  margin: 5px 0 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
  white-space: pre-wrap;
}
.pt-reader-relations { display: flex; flex-direction: column; margin: 8px 0 12px; }
.pt-reader-relation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  padding: 8px 0;
}
.pt-reader-relation + .pt-reader-relation { border-top: 0.5px solid var(--dsw-alias-border-l1); }
.pt-reader-relation-text {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.pt-relation-tag {
  display: inline-flex;
  align-items: center;
  flex: none;
  padding: 1px 7px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 17px;
  white-space: nowrap;
}

.pt-relation-tree-block { margin-top: 16px; }
.pt-tree-root,
.pt-tree-children {
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
}
.pt-tree-children {
  margin-left: 10px;
  padding-left: 18px;
  border-left: 1px solid var(--dsw-alias-border-l3);
}
.pt-tree-node { padding: 3px 0; min-width: 0; }
.pt-tree-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}
.pt-tree-row .pt-hint { margin: 0; }
.pt-tree-title {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
}
.pt-tree-title:hover { text-decoration: underline; }

.pt-seed-evidence {
  margin-top: 9px;
  padding: 10px 12px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-left: 3px solid #8cae44;
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2);
}
.pt-seed-evidence-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}
.pt-seed-evidence p { margin: 5px 0 0; }
.pt-seed-terms { color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 1.65; }
.pt-seed-authors { color: #586b2e; font-size: 12px; line-height: 1.65; }
.pt-seed-relations {
  margin: 16px 0 20px;
  padding: 14px 16px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2);
}
.pt-seed-relation { padding: 10px 0 0; }
.pt-seed-relation + .pt-seed-relation { margin-top: 11px; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.pt-seed-relation-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 12px; font-weight: 600; line-height: 1.6; }
.pt-seed-relation-line { margin: 4px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.65; }
.pt-seed-relation .pt-hint { margin-top: 4px; }

.pt-network-block { margin-top: 16px; }
.pt-network-view { margin-top: 10px; overflow-x: auto; }
.pt-network-svg {
  display: block;
  width: 100%;
  height: auto;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1);
}
.pt-net-edge { pointer-events: none; }
.pt-net-edge-relation { stroke: #5f7c23; stroke-width: 2; opacity: 0.78; }
.pt-net-edge-question { stroke: #657db5; stroke-width: 1.5; stroke-dasharray: 3 4; opacity: 0.68; }
.pt-net-edge-similarity { stroke: #8b9c9a; stroke-width: 1; stroke-dasharray: 4 5; opacity: 0.38; }
.pt-net-node { cursor: pointer; outline: none; }
.pt-net-halo { opacity: 0; transition: opacity 0.18s ease; }
.pt-net-node:hover .pt-net-halo,
.pt-net-node:focus-visible .pt-net-halo { opacity: 0.2; }
.pt-net-dot { stroke: #ffffff; stroke-width: 2; filter: drop-shadow(0 3px 5px rgba(23, 38, 24, 0.14)); transition: stroke-width 0.18s ease; }
.pt-net-node:hover .pt-net-dot,
.pt-net-node:focus-visible .pt-net-dot { stroke-width: 3.5; }
.pt-net-label {
  fill: var(--dsw-alias-label-primary);
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 10px;
  font-weight: 500;
  line-height: 1.2;
  paint-order: stroke;
  stroke: rgba(252, 250, 245, 0.93);
  stroke-width: 3;
  stroke-linejoin: round;
  pointer-events: none;
}
.pt-net-legend {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px 13px;
  margin-top: 10px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.6;
}
.pt-net-legend-caption { color: var(--dsw-alias-label-tertiary); }
.pt-net-legend-lines { margin-left: 7px; }
.pt-net-legend-item { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
.pt-net-legend-item > i { display: inline-block; width: 8px; height: 8px; flex: none; border-radius: 50%; }
.pt-net-legend-line { width: 18px !important; height: 0 !important; border-radius: 0 !important; border-top: 1.5px solid #5f7c23; background: transparent !important; }
.pt-net-legend-line.is-question { border-color: #657db5; border-top-style: dashed; }
.pt-net-legend-line.is-similarity { border-color: #8b9c9a; border-top-style: dotted; }
.pt-net-footnote { margin-top: 8px; }
.pt-tree-details { margin-top: 15px; padding-top: 11px; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.pt-tree-details > summary { cursor: pointer; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.7; }
.pt-tree-details[open] > summary { margin-bottom: 10px; }
@media (max-width: 767px) {
  .pt-network-svg { min-width: 720px; }
}

@media (max-width: 767px) {
  .pt-page { padding: 20px 16px 36px; }
  .pt-head { align-items: flex-start; flex-direction: column; gap: 4px; }
  .pt-meta { padding-top: 0; }
  .pt-tabs { width: 100%; }
  .pt-card { padding: 16px; border-radius: 14px; }
  .pt-topic { padding: 16px; }
  .pt-row { align-items: stretch; }
  .pt-row > .pt-btn { width: 100%; }
  .pt-topic-row > .pt-btn { width: 100%; }
  .pt-topic-row > .pt-input { flex-basis: 100%; }
  .pt-ratio-controls { align-items: flex-start; flex-direction: column; }
  .pt-ratio-legend { gap: 4px 12px; }
  .pt-topic-options { grid-template-columns: 1fr; }
  .pt-library-row { flex-wrap: wrap; }
  .pt-library-side {
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
  }
  .pt-paper-actions { align-items: flex-start; }
  .pt-paper-open { margin-left: 0; }
  .pt-history-row { align-items: flex-start; flex-wrap: wrap; }
}

@media (prefers-reduced-motion: reduce) {
  .pt-meta-dot.is-busy { animation: none; }
  .pt-tab,
  .pt-btn,
  .pt-input,
  .pt-select,
  .pt-textarea { transition: none; }
}
`
