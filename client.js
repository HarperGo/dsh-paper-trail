window.__ModuleLoader__.load({id:'dsh-paper-trail',factory:require=>{var module={exports:{}};var exports=module.exports;var _t=Object.defineProperty;var Qe=Object.getOwnPropertyDescriptor;var Ge=Object.getOwnPropertyNames;var Ze=Object.prototype.hasOwnProperty;var Ue=(e,a)=>{for(var r in a)_t(e,r,{get:a[r],enumerable:!0})},ta=(e,a,r,n)=>{if(a&&typeof a=="object"||typeof a=="function")for(let s of Ge(a))!Ze.call(e,s)&&s!==r&&_t(e,s,{get:()=>a[s],enumerable:!(n=Qe(a,s))||n.enumerable});return e};var ea=e=>ta(_t({},"__esModule",{value:!0}),e);var Va={};Ue(Va,{apply:()=>Ha,inject:()=>ja,name:()=>Ea});module.exports=ea(Va);var t=require("react");var ae=`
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
`;function kt(e,a){var r,n=1;e==null&&(e=0),a==null&&(a=0);function s(){var p,c=r.length,d,u=0,o=0;for(p=0;p<c;++p)d=r[p],u+=d.x,o+=d.y;for(u=(u/c-e)*n,o=(o/c-a)*n,p=0;p<c;++p)d=r[p],d.x-=u,d.y-=o}return s.initialize=function(p){r=p},s.x=function(p){return arguments.length?(e=+p,s):e},s.y=function(p){return arguments.length?(a=+p,s):a},s.strength=function(p){return arguments.length?(n=+p,s):n},s}function aa(e){let a=+this._x.call(null,e),r=+this._y.call(null,e);return re(this.cover(a,r),a,r,e)}function re(e,a,r,n){if(isNaN(a)||isNaN(r))return e;var s,p=e._root,c={data:n},d=e._x0,u=e._y0,o=e._x1,x=e._y1,k,b,m,$,h,f,y,v;if(!p)return e._root=c,e;for(;p.length;)if((h=a>=(k=(d+o)/2))?d=k:o=k,(f=r>=(b=(u+x)/2))?u=b:x=b,s=p,!(p=p[y=f<<1|h]))return s[y]=c,e;if(m=+e._x.call(null,p.data),$=+e._y.call(null,p.data),a===m&&r===$)return c.next=p,s?s[y]=c:e._root=c,e;do s=s?s[y]=new Array(4):e._root=new Array(4),(h=a>=(k=(d+o)/2))?d=k:o=k,(f=r>=(b=(u+x)/2))?u=b:x=b;while((y=f<<1|h)===(v=($>=b)<<1|m>=k));return s[v]=p,s[y]=c,e}function ia(e){Array.isArray(e)||(e=Array.from(e));let a=e.length,r=new Float64Array(a),n=new Float64Array(a),s=1/0,p=s,c=-s,d=c;for(let u=0,o,x,k;u<a;++u){if(isNaN(x=+this._x.call(null,o=e[u]))||isNaN(k=+this._y.call(null,o))){r[u]=NaN;continue}r[u]=x,n[u]=k,x<s&&(s=x),x>c&&(c=x),k<p&&(p=k),k>d&&(d=k)}if(s>c||p>d)return this;this.cover(s,p).cover(c,d);for(let u=0;u<a;++u)re(this,r[u],n[u],e[u]);return this}function ra(e,a){if(isNaN(e=+e)||isNaN(a=+a))return this;var r=this._x0,n=this._y0,s=this._x1,p=this._y1;if(isNaN(r))s=(r=Math.floor(e))+1,p=(n=Math.floor(a))+1;else{for(var c=s-r||1,d=this._root,u,o;r>e||e>=s||n>a||a>=p;)switch(o=(a<n)<<1|e<r,u=new Array(4),u[o]=d,d=u,c*=2,o){case 0:s=r+c,p=n+c;break;case 1:r=s-c,p=n+c;break;case 2:s=r+c,n=p-c;break;case 3:r=s-c,n=p-c;break}this._root&&this._root.length&&(this._root=d)}return this._x0=r,this._y0=n,this._x1=s,this._y1=p,this}function na(){var e=[];return this.visit(function(a){if(!a.length)do e.push(a.data);while(a=a.next)}),e}function sa(e){return arguments.length?this.cover(+e[0][0],+e[0][1]).cover(+e[1][0],+e[1][1]):isNaN(this._x0)?void 0:[[this._x0,this._y0],[this._x1,this._y1]]}function L(e,a,r,n,s){this.node=e,this.x0=a,this.y0=r,this.x1=n,this.y1=s}function oa(e,a,r){var n,s=this._x0,p=this._y0,c,d,u,o,x=this._x1,k=this._y1,b=[],m=this._root,$,h;for(m&&b.push(new L(m,s,p,x,k)),r==null?r=1/0:(s=e-r,p=a-r,x=e+r,k=a+r,r*=r);$=b.pop();)if(!(!(m=$.node)||(c=$.x0)>x||(d=$.y0)>k||(u=$.x1)<s||(o=$.y1)<p))if(m.length){var f=(c+u)/2,y=(d+o)/2;b.push(new L(m[3],f,y,u,o),new L(m[2],c,y,f,o),new L(m[1],f,d,u,y),new L(m[0],c,d,f,y)),(h=(a>=y)<<1|e>=f)&&($=b[b.length-1],b[b.length-1]=b[b.length-1-h],b[b.length-1-h]=$)}else{var v=e-+this._x.call(null,m.data),z=a-+this._y.call(null,m.data),N=v*v+z*z;if(N<r){var g=Math.sqrt(r=N);s=e-g,p=a-g,x=e+g,k=a+g,n=m.data}}return n}function la(e){if(isNaN(x=+this._x.call(null,e))||isNaN(k=+this._y.call(null,e)))return this;var a,r=this._root,n,s,p,c=this._x0,d=this._y0,u=this._x1,o=this._y1,x,k,b,m,$,h,f,y;if(!r)return this;if(r.length)for(;;){if(($=x>=(b=(c+u)/2))?c=b:u=b,(h=k>=(m=(d+o)/2))?d=m:o=m,a=r,!(r=r[f=h<<1|$]))return this;if(!r.length)break;(a[f+1&3]||a[f+2&3]||a[f+3&3])&&(n=a,y=f)}for(;r.data!==e;)if(s=r,!(r=r.next))return this;return(p=r.next)&&delete r.next,s?(p?s.next=p:delete s.next,this):a?(p?a[f]=p:delete a[f],(r=a[0]||a[1]||a[2]||a[3])&&r===(a[3]||a[2]||a[1]||a[0])&&!r.length&&(n?n[y]=r:this._root=r),this):(this._root=p,this)}function pa(e){for(var a=0,r=e.length;a<r;++a)this.remove(e[a]);return this}function ca(){return this._root}function da(){var e=0;return this.visit(function(a){if(!a.length)do++e;while(a=a.next)}),e}function ua(e){var a=[],r,n=this._root,s,p,c,d,u;for(n&&a.push(new L(n,this._x0,this._y0,this._x1,this._y1));r=a.pop();)if(!e(n=r.node,p=r.x0,c=r.y0,d=r.x1,u=r.y1)&&n.length){var o=(p+d)/2,x=(c+u)/2;(s=n[3])&&a.push(new L(s,o,x,d,u)),(s=n[2])&&a.push(new L(s,p,x,o,u)),(s=n[1])&&a.push(new L(s,o,c,d,x)),(s=n[0])&&a.push(new L(s,p,c,o,x))}return this}function fa(e){var a=[],r=[],n;for(this._root&&a.push(new L(this._root,this._x0,this._y0,this._x1,this._y1));n=a.pop();){var s=n.node;if(s.length){var p,c=n.x0,d=n.y0,u=n.x1,o=n.y1,x=(c+u)/2,k=(d+o)/2;(p=s[0])&&a.push(new L(p,c,d,x,k)),(p=s[1])&&a.push(new L(p,x,d,u,k)),(p=s[2])&&a.push(new L(p,c,k,x,o)),(p=s[3])&&a.push(new L(p,x,k,u,o))}r.push(n)}for(;n=r.pop();)e(n.node,n.x0,n.y0,n.x1,n.y1);return this}function ma(e){return e[0]}function ha(e){return arguments.length?(this._x=e,this):this._x}function ga(e){return e[1]}function xa(e){return arguments.length?(this._y=e,this):this._y}function it(e,a,r){var n=new $t(a??ma,r??ga,NaN,NaN,NaN,NaN);return e==null?n:n.addAll(e)}function $t(e,a,r,n,s,p){this._x=e,this._y=a,this._x0=r,this._y0=n,this._x1=s,this._y1=p,this._root=void 0}function ie(e){for(var a={data:e.data},r=a;e=e.next;)r=r.next={data:e.data};return a}var B=it.prototype=$t.prototype;B.copy=function(){var e=new $t(this._x,this._y,this._x0,this._y0,this._x1,this._y1),a=this._root,r,n;if(!a)return e;if(!a.length)return e._root=ie(a),e;for(r=[{source:a,target:e._root=new Array(4)}];a=r.pop();)for(var s=0;s<4;++s)(n=a.source[s])&&(n.length?r.push({source:n,target:a.target[s]=new Array(4)}):a.target[s]=ie(n));return e};B.add=aa;B.addAll=ia;B.cover=ra;B.data=na;B.extent=sa;B.find=oa;B.remove=la;B.removeAll=pa;B.root=ca;B.size=da;B.visit=ua;B.visitAfter=fa;B.x=ha;B.y=xa;function I(e){return function(){return e}}function V(e){return(e()-.5)*1e-6}function ya(e){return e.x+e.vx}function ba(e){return e.y+e.vy}function zt(e){var a,r,n,s=1,p=1;typeof e!="function"&&(e=I(e==null?1:+e));function c(){for(var o,x=a.length,k,b,m,$,h,f,y=0;y<p;++y)for(k=it(a,ya,ba).visitAfter(d),o=0;o<x;++o)b=a[o],h=r[b.index],f=h*h,m=b.x+b.vx,$=b.y+b.vy,k.visit(v);function v(z,N,g,T,D){var q=z.data,P=z.r,j=h+P;if(q){if(q.index>b.index){var H=m-q.x-q.vx,A=$-q.y-q.vy,O=H*H+A*A;O<j*j&&(H===0&&(H=V(n),O+=H*H),A===0&&(A=V(n),O+=A*A),O=(j-(O=Math.sqrt(O)))/O*s,b.vx+=(H*=O)*(j=(P*=P)/(f+P)),b.vy+=(A*=O)*j,q.vx-=H*(j=1-j),q.vy-=A*j)}return}return N>m+j||T<m-j||g>$+j||D<$-j}}function d(o){if(o.data)return o.r=r[o.data.index];for(var x=o.r=0;x<4;++x)o[x]&&o[x].r>o.r&&(o.r=o[x].r)}function u(){if(a){var o,x=a.length,k;for(r=new Array(x),o=0;o<x;++o)k=a[o],r[k.index]=+e(k,o,a)}}return c.initialize=function(o,x){a=o,n=x,u()},c.iterations=function(o){return arguments.length?(p=+o,c):p},c.strength=function(o){return arguments.length?(s=+o,c):s},c.radius=function(o){return arguments.length?(e=typeof o=="function"?o:I(+o),u(),c):e},c}function wa(e){return e.index}function ne(e,a){var r=e.get(a);if(!r)throw new Error("node not found: "+a);return r}function Mt(e){var a=wa,r=k,n,s=I(30),p,c,d,u,o,x=1;e==null&&(e=[]);function k(f){return 1/Math.min(d[f.source.index],d[f.target.index])}function b(f){for(var y=0,v=e.length;y<x;++y)for(var z=0,N,g,T,D,q,P,j;z<v;++z)N=e[z],g=N.source,T=N.target,D=T.x+T.vx-g.x-g.vx||V(o),q=T.y+T.vy-g.y-g.vy||V(o),P=Math.sqrt(D*D+q*q),P=(P-p[z])/P*f*n[z],D*=P,q*=P,T.vx-=D*(j=u[z]),T.vy-=q*j,g.vx+=D*(j=1-j),g.vy+=q*j}function m(){if(c){var f,y=c.length,v=e.length,z=new Map(c.map((g,T)=>[a(g,T,c),g])),N;for(f=0,d=new Array(y);f<v;++f)N=e[f],N.index=f,typeof N.source!="object"&&(N.source=ne(z,N.source)),typeof N.target!="object"&&(N.target=ne(z,N.target)),d[N.source.index]=(d[N.source.index]||0)+1,d[N.target.index]=(d[N.target.index]||0)+1;for(f=0,u=new Array(v);f<v;++f)N=e[f],u[f]=d[N.source.index]/(d[N.source.index]+d[N.target.index]);n=new Array(v),$(),p=new Array(v),h()}}function $(){if(c)for(var f=0,y=e.length;f<y;++f)n[f]=+r(e[f],f,e)}function h(){if(c)for(var f=0,y=e.length;f<y;++f)p[f]=+s(e[f],f,e)}return b.initialize=function(f,y){c=f,o=y,m()},b.links=function(f){return arguments.length?(e=f,m(),b):e},b.id=function(f){return arguments.length?(a=f,b):a},b.iterations=function(f){return arguments.length?(x=+f,b):x},b.strength=function(f){return arguments.length?(r=typeof f=="function"?f:I(+f),$(),b):r},b.distance=function(f){return arguments.length?(s=typeof f=="function"?f:I(+f),h(),b):s},b}var va={value:()=>{}};function St(){for(var e=0,a=arguments.length,r={},n;e<a;++e){if(!(n=arguments[e]+"")||n in r||/[\s.]/.test(n))throw new Error("illegal type: "+n);r[n]=[]}return new ut(r)}function ut(e){this._=e}function Na(e,a){return e.trim().split(/^|\s+/).map(function(r){var n="",s=r.indexOf(".");if(s>=0&&(n=r.slice(s+1),r=r.slice(0,s)),r&&!a.hasOwnProperty(r))throw new Error("unknown type: "+r);return{type:r,name:n}})}ut.prototype=St.prototype={constructor:ut,on:function(e,a){var r=this._,n=Na(e+"",r),s,p=-1,c=n.length;if(arguments.length<2){for(;++p<c;)if((s=(e=n[p]).type)&&(s=_a(r[s],e.name)))return s;return}if(a!=null&&typeof a!="function")throw new Error("invalid callback: "+a);for(;++p<c;)if(s=(e=n[p]).type)r[s]=se(r[s],e.name,a);else if(a==null)for(s in r)r[s]=se(r[s],e.name,null);return this},copy:function(){var e={},a=this._;for(var r in a)e[r]=a[r].slice();return new ut(e)},call:function(e,a){if((s=arguments.length-2)>0)for(var r=new Array(s),n=0,s,p;n<s;++n)r[n]=arguments[n+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(p=this._[e],n=0,s=p.length;n<s;++n)p[n].value.apply(a,r)},apply:function(e,a,r){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var n=this._[e],s=0,p=n.length;s<p;++s)n[s].value.apply(a,r)}};function _a(e,a){for(var r=0,n=e.length,s;r<n;++r)if((s=e[r]).name===a)return s.value}function se(e,a,r){for(var n=0,s=e.length;n<s;++n)if(e[n].name===a){e[n]=va,e=e.slice(0,n).concat(e.slice(n+1));break}return r!=null&&e.push({name:a,value:r}),e}var tt=0,nt=0,rt=0,le=1e3,ft,st,mt=0,G=0,ht=0,ot=typeof performance=="object"&&performance.now?performance:Date,pe=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function ce(){return G||(pe(ka),G=ot.now()+ht)}function ka(){G=0}function Tt(){this._call=this._time=this._next=null}Tt.prototype=qt.prototype={constructor:Tt,restart:function(e,a,r){if(typeof e!="function")throw new TypeError("callback is not a function");r=(r==null?ce():+r)+(a==null?0:+a),!this._next&&st!==this&&(st?st._next=this:ft=this,st=this),this._call=e,this._time=r,At()},stop:function(){this._call&&(this._call=null,this._time=1/0,At())}};function qt(e,a,r){var n=new Tt;return n.restart(e,a,r),n}function $a(){ce(),++tt;for(var e=ft,a;e;)(a=G-e._time)>=0&&e._call.call(void 0,a),e=e._next;--tt}function oe(){G=(mt=ot.now())+ht,tt=nt=0;try{$a()}finally{tt=0,Ma(),G=0}}function za(){var e=ot.now(),a=e-mt;a>le&&(ht-=a,mt=e)}function Ma(){for(var e,a=ft,r,n=1/0;a;)a._call?(n>a._time&&(n=a._time),e=a,a=a._next):(r=a._next,a._next=null,a=e?e._next=r:ft=r);st=e,At(n)}function At(e){if(!tt){nt&&(nt=clearTimeout(nt));var a=e-G;a>24?(e<1/0&&(nt=setTimeout(oe,Math.ceil(e-ot.now()-ht)+1)),rt&&(rt=clearInterval(rt))):(rt||(mt=ot.now(),rt=setInterval(za,le)),tt=1,pe(oe))}}function de(){let e=1;return()=>(e=(1664525*e+1013904223)%4294967296)/4294967296}function ue(e){return e.x}function fe(e){return e.y}var Sa=10,Ta=Math.PI*(3-Math.sqrt(5));function jt(e){var a,r=1,n=.001,s=1-Math.pow(n,1/300),p=0,c=.6,d=new Map,u=qt(k),o=St("tick","end"),x=de();e==null&&(e=[]);function k(){b(),o.call("tick",a),r<n&&(u.stop(),o.call("end",a))}function b(h){var f,y=e.length,v;h===void 0&&(h=1);for(var z=0;z<h;++z)for(r+=(p-r)*s,d.forEach(function(N){N(r)}),f=0;f<y;++f)v=e[f],v.fx==null?v.x+=v.vx*=c:(v.x=v.fx,v.vx=0),v.fy==null?v.y+=v.vy*=c:(v.y=v.fy,v.vy=0);return a}function m(){for(var h=0,f=e.length,y;h<f;++h){if(y=e[h],y.index=h,y.fx!=null&&(y.x=y.fx),y.fy!=null&&(y.y=y.fy),isNaN(y.x)||isNaN(y.y)){var v=Sa*Math.sqrt(.5+h),z=h*Ta;y.x=v*Math.cos(z),y.y=v*Math.sin(z)}(isNaN(y.vx)||isNaN(y.vy))&&(y.vx=y.vy=0)}}function $(h){return h.initialize&&h.initialize(e,x),h}return m(),a={tick:b,restart:function(){return u.restart(k),a},stop:function(){return u.stop(),a},nodes:function(h){return arguments.length?(e=h,m(),d.forEach($),a):e},alpha:function(h){return arguments.length?(r=+h,a):r},alphaMin:function(h){return arguments.length?(n=+h,a):n},alphaDecay:function(h){return arguments.length?(s=+h,a):+s},alphaTarget:function(h){return arguments.length?(p=+h,a):p},velocityDecay:function(h){return arguments.length?(c=1-h,a):1-c},randomSource:function(h){return arguments.length?(x=h,d.forEach($),a):x},force:function(h,f){return arguments.length>1?(f==null?d.delete(h):d.set(h,$(f)),a):d.get(h)},find:function(h,f,y){var v=0,z=e.length,N,g,T,D,q;for(y==null?y=1/0:y*=y,v=0;v<z;++v)D=e[v],N=h-D.x,g=f-D.y,T=N*N+g*g,T<y&&(q=D,y=T);return q},on:function(h,f){return arguments.length>1?(o.on(h,f),a):o.on(h)}}}function Et(){var e,a,r,n,s=I(-30),p,c=1,d=1/0,u=.81;function o(m){var $,h=e.length,f=it(e,ue,fe).visitAfter(k);for(n=m,$=0;$<h;++$)a=e[$],f.visit(b)}function x(){if(e){var m,$=e.length,h;for(p=new Array($),m=0;m<$;++m)h=e[m],p[h.index]=+s(h,m,e)}}function k(m){var $=0,h,f,y=0,v,z,N;if(m.length){for(v=z=N=0;N<4;++N)(h=m[N])&&(f=Math.abs(h.value))&&($+=h.value,y+=f,v+=f*h.x,z+=f*h.y);m.x=v/y,m.y=z/y}else{h=m,h.x=h.data.x,h.y=h.data.y;do $+=p[h.data.index];while(h=h.next)}m.value=$}function b(m,$,h,f){if(!m.value)return!0;var y=m.x-a.x,v=m.y-a.y,z=f-$,N=y*y+v*v;if(z*z/u<N)return N<d&&(y===0&&(y=V(r),N+=y*y),v===0&&(v=V(r),N+=v*v),N<c&&(N=Math.sqrt(c*N)),a.vx+=y*m.value*n/N,a.vy+=v*m.value*n/N),!0;if(m.length||N>=d)return;(m.data!==a||m.next)&&(y===0&&(y=V(r),N+=y*y),v===0&&(v=V(r),N+=v*v),N<c&&(N=Math.sqrt(c*N)));do m.data!==a&&(z=p[m.data.index]*n/N,a.vx+=y*z,a.vy+=v*z);while(m=m.next)}return o.initialize=function(m,$){e=m,r=$,x()},o.strength=function(m){return arguments.length?(s=typeof m=="function"?m:I(+m),x(),o):s},o.distanceMin=function(m){return arguments.length?(c=m*m,o):Math.sqrt(c)},o.distanceMax=function(m){return arguments.length?(d=m*m,o):Math.sqrt(d)},o.theta=function(m){return arguments.length?(u=m*m,o):Math.sqrt(u)},o}function Dt(e){var a=I(.1),r,n,s;typeof e!="function"&&(e=I(e==null?0:+e));function p(d){for(var u=0,o=r.length,x;u<o;++u)x=r[u],x.vx+=(s[u]-x.x)*n[u]*d}function c(){if(r){var d,u=r.length;for(n=new Array(u),s=new Array(u),d=0;d<u;++d)n[d]=isNaN(s[d]=+e(r[d],d,r))?0:+a(r[d],d,r)}}return p.initialize=function(d){r=d,c()},p.strength=function(d){return arguments.length?(a=typeof d=="function"?d:I(+d),c(),p):a},p.x=function(d){return arguments.length?(e=typeof d=="function"?d:I(+d),c(),p):e},p}function It(e){var a=I(.1),r,n,s;typeof e!="function"&&(e=I(e==null?0:+e));function p(d){for(var u=0,o=r.length,x;u<o;++u)x=r[u],x.vy+=(s[u]-x.y)*n[u]*d}function c(){if(r){var d,u=r.length;for(n=new Array(u),s=new Array(u),d=0;d<u;++d)n[d]=isNaN(s[d]=+e(r[d],d,r))?0:+a(r[d],d,r)}}return p.initialize=function(d){r=d,c()},p.strength=function(d){return arguments.length?(a=typeof d=="function"?d:I(+d),c(),p):a},p.y=function(d){return arguments.length?(e=typeof d=="function"?d:I(+d),c(),p):e},p}var Aa=900,qa=540;function me(e,a=Aa,r=qa){let n=(e?.nodes||[]).map(g=>({...g}));if(!n.length)return{nodes:[],links:[],width:a,height:r};let s=new Set(n.map(g=>g.id)),p=(e?.edges||[]).filter(g=>s.has(g.source)&&s.has(g.target)&&g.source!==g.target).map(g=>({...g})),c=new Map(n.map(g=>[g.id,0]));for(let g of p)c.set(g.source,(c.get(g.source)||0)+1),c.set(g.target,(c.get(g.target)||0)+1);let d=jt(n).force("link",Mt(p).id(g=>g.id).distance(g=>g.kind==="relation"?102:g.kind==="question"?110:84).strength(g=>g.kind==="relation"?.6:g.kind==="question"?.42:.18)).force("charge",Et().strength(-270)).force("collide",zt().radius(g=>12+Math.min(8,Math.sqrt(c.get(g.id)||0)*2.4)+34)).force("center",kt(a/2,r/2)).force("x",Dt(a/2).strength(.035)).force("y",It(r/2).strength(.055)).stop();for(let g=0;g<240;g++)d.tick();d.stop();let u=54,o=42,x=n.map(g=>g.x),k=n.map(g=>g.y),b=Math.min(...x),m=Math.max(...x),$=Math.min(...k),h=Math.max(...k),f=Math.max(1,m-b),y=Math.max(1,h-$),v=Math.min((a-u*2)/f,(r-o*2)/y),z=u+(a-u*2-f*v)/2,N=o+(r-o*2-y*v)/2;for(let g of n)g.x=z+(g.x-b)*v,g.y=N+(g.y-$)*v;return{width:a,height:r,nodes:n.map(g=>({...g,degree:c.get(g.id)||0,radius:7+Math.min(8,Math.sqrt(c.get(g.id)||0)*2.4),x:Number.isFinite(g.x)?g.x:a/2,y:Number.isFinite(g.y)?g.y:r/2})),links:p.map(g=>({...g,source:typeof g.source=="object"?g.source.id:g.source,target:typeof g.target=="object"?g.target.id:g.target}))}}function he(e,a=26){let r=String(e||"").replace(/\s+/g," ").trim().split(" ");if(r.length===1){let c=r[0];return c.length<=a?[c]:c.length<=a*2?[c.slice(0,a),c.slice(a)]:[`${c.slice(0,a-1)}\u2026`]}let n=[],s="";for(let c of r)s?`${s} ${c}`.length<=a?s=`${s} ${c}`:(n.push(s),s=c):s=c;if(s&&n.push(s),n.length<=2)return n;let p=`${n.slice(1).join(" ")}`;return[n[0],p.length>a?`${p.slice(0,a-1)}\u2026`:p]}var ja=["slots","layout","sessions","remote","remote.commands"],Ea="dsh-paper-trail",Da=["\u8BBA\u6587\u53D1\u73B0","\u6211\u7684\u6587\u732E","\u7814\u7A76\u8109\u7EDC"],ge=["\u8BFE\u9898\u76F8\u5173","\u793E\u533A\u70ED\u95E8","\u63A2\u7D22"],Z={focused:{label:"\u4E13\u6CE8",weights:[8,1,1]},balanced:{label:"\u5747\u8861",weights:[6,3,1]},explore:{label:"\u63A2\u7D22",weights:[4,3,3]}},X={suggested:"\u5F85\u9009\u62E9",reading:"\u5728\u8BFB",read:"\u5DF2\u8BFB",seed:"\u79CD\u5B50",saved:"\u5DF2\u6536\u85CF",skipped:"\u8DF3\u8FC7"},xe=["reading","read","seed","skipped"],ye={topic:"\u8BFE\u9898\u76F8\u5173",trending:"\u793E\u533A\u70ED\u95E8",explore:"\u610F\u5916\u63A2\u7D22",seed:"\u79CD\u5B50\u76F8\u8FD1"},Ia={open:"\u5F85\u89E3\u51B3",in_progress:"\u8FDB\u884C\u4E2D",resolved:"\u5DF2\u89E3\u51B3"},be={thought:"\u60F3\u6CD5",question:"\u95EE\u9898",summary:"\u603B\u7ED3",limitation:"\u5C40\u9650"},Pt={related:"\u76F8\u5173",builds_on:"\u57FA\u4E8E",extends:"\u6269\u5C55",compares:"\u5BF9\u6BD4",applies:"\u5E94\u7528",background:"\u80CC\u666F"},Ot="dsh-paper-trail.current-topic";function Pa(){try{if(typeof localStorage>"u")return null;let e=localStorage.getItem(Ot);if(!e)return null;let a=JSON.parse(e);return a&&typeof a.id=="string"&&typeof a.name=="string"?a:null}catch{return null}}function we(e){try{typeof localStorage<"u"&&localStorage.setItem(Ot,JSON.stringify({id:e.id,name:e.name}))}catch{}}function Fa(){try{typeof localStorage<"u"&&localStorage.removeItem(Ot)}catch{}}function Ca(e){let a=e;if(typeof a=="string")try{a=JSON.parse(a)}catch{}return typeof a=="string"?Z[a]?{preset:a,weights:[...Z[a].weights]}:null:!a||typeof a!="object"?null:a.preset==="custom"&&Array.isArray(a.weights)&&a.weights.length===3?{preset:"custom",weights:a.weights.map(Number)}:Z[a.preset]?{preset:a.preset,weights:Array.isArray(a.weights)?a.weights.map(Number):[...Z[a.preset].weights]}:null}function et(e){let a=(Array.isArray(e)?e:String(e||"").split(";")).map(r=>String(r).trim()).filter(Boolean);return a.length?a.length>5?`${a.slice(0,5).join("\u3001")} \u7B49`:a.join("\u3001"):"\u4F5C\u8005\u4FE1\u606F\u6682\u65E0"}function Ft(e){return e==="huggingface-daily"?"Hugging Face Daily":e==="arxiv"?"arXiv":e||"\u672A\u77E5\u6765\u6E90"}function Ct(e){let a=new Date(e);if(Number.isNaN(a.getTime()))return String(e);let r=n=>String(n).padStart(2,"0");return`${a.getFullYear()}-${r(a.getMonth()+1)}-${r(a.getDate())} ${r(a.getHours())}:${r(a.getMinutes())}`}function Oa(e){let a=String(e||"").replace(/\s+/g," ").trim();if(!a)return"";let r=a.match(/^.*?[.!?。！？](?:\s|$)/),n=(r?r[0]:a).trim();return n.length>220?`${n.slice(0,217).trimEnd()}\u2026`:n}function La(e,a){let r=new Map((e||[]).map(o=>[o.id,o])),n=new Map,s=new Set,p=new Set;for(let o of a||[])!r.has(o.from_paper_id)||!r.has(o.to_paper_id)||(p.add(o.from_paper_id),p.add(o.to_paper_id),s.add(o.to_paper_id),n.has(o.from_paper_id)||n.set(o.from_paper_id,[]),n.get(o.from_paper_id).push({id:o.to_paper_id,relation:o.relation}));let c=new Set,d=(o,x,k)=>{c.add(o);let b=r.get(o)?.title||o;if(k.has(o))return{id:o,title:b,relation:x,children:[],loop:!0};let m=new Set(k);return m.add(o),{id:o,title:b,relation:x,children:(n.get(o)||[]).map($=>d($.id,$.relation,m))}},u=[];for(let o of p)s.has(o)||u.push(d(o,null,new Set));for(let o of p)c.has(o)||u.push(d(o,null,new Set));return u}var ve={suggested:"#94a39a",reading:"#d69a3d",read:"#6c8e25",seed:"#8e75c8",saved:"#4a8e9c",skipped:"#8e827b"};function Ba({network:e,papers:a,onOpen:r}){let n=me(e);if(!n.nodes.length)return(0,t.createElement)("p",{className:"pt-hint"},"\u5F53\u524D\u8BFE\u9898\u8FD8\u6CA1\u6709\u53EF\u4EE5\u753B\u8FDB\u5173\u7CFB\u7F51\u7684\u8BBA\u6587\u3002");let s=new Map(n.nodes.map(o=>[o.id,o])),p=new Map((a||[]).map(o=>[o.id,o])),c=n.links.map((o,x)=>{let k=s.get(o.source),b=s.get(o.target);return!k||!b?null:(0,t.createElement)("line",{key:`net-link-${x}`,className:`pt-net-edge pt-net-edge-${o.kind}`,x1:k.x,y1:k.y,x2:b.x,y2:b.y})}),d=[...new Set(n.nodes.map(o=>o.status).filter(Boolean))],u=new Set(n.links.map(o=>o.kind));return(0,t.createElement)("div",{className:"pt-network-view"},(0,t.createElement)("svg",{className:"pt-network-svg",viewBox:`0 0 ${n.width} ${n.height}`,role:"img","aria-label":"\u8BBA\u6587\u5173\u7CFB\u7F51\u7EDC\uFF1A\u5706\u70B9\u4EE3\u8868\u8BBA\u6587\uFF0C\u7EBF\u4EE3\u8868\u4EBA\u5DE5\u5173\u7CFB\u3001\u5171\u540C\u7814\u7A76\u95EE\u9898\u6216\u6587\u672C\u76F8\u8FD1\u7EBF\u7D22\u3002\u70B9\u51FB\u8282\u70B9\u53EF\u4EE5\u6253\u5F00\u8BBA\u6587\u9605\u8BFB\u9875\u3002"},(0,t.createElement)("defs",null,(0,t.createElement)("pattern",{id:"ptNetDots",width:22,height:22,patternUnits:"userSpaceOnUse"},(0,t.createElement)("circle",{cx:1,cy:1,r:1,fill:"rgba(31, 49, 27, 0.13)"}))),(0,t.createElement)("rect",{width:n.width,height:n.height,fill:"url(#ptNetDots)"}),(0,t.createElement)("g",{className:"pt-net-links"},...c),(0,t.createElement)("g",{className:"pt-net-nodes"},...n.nodes.map(o=>{let x=p.get(o.id)||{id:o.id,title:o.title},k=he(o.title),b=ve[o.status]||"#94a39a";return(0,t.createElement)("g",{key:`net-node-${o.id}`,className:"pt-net-node",transform:`translate(${o.x} ${o.y})`,role:"button",tabIndex:0,"aria-label":`${o.title}\uFF08${X[o.status]||o.status||"\u8BBA\u6587"}\uFF09`,onClick:()=>r(x),onKeyDown:m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),r(x))}},(0,t.createElement)("title",null,`${o.title} \xB7 ${X[o.status]||o.status||"\u8BBA\u6587"} \xB7 ${o.degree} \u6761\u8FDE\u63A5`),(0,t.createElement)("circle",{className:"pt-net-halo",r:o.radius+5,fill:b}),(0,t.createElement)("circle",{className:"pt-net-dot",r:o.radius,fill:b}),(0,t.createElement)("text",{className:"pt-net-label",textAnchor:"middle",y:o.radius+15},...k.map((m,$)=>(0,t.createElement)("tspan",{key:$,x:0,dy:$?11:0},m))))}))),(0,t.createElement)("div",{className:"pt-net-legend"},(0,t.createElement)("span",{className:"pt-net-legend-caption"},"\u8282\u70B9\u989C\u8272 = \u9605\u8BFB\u72B6\u6001"),...d.map(o=>(0,t.createElement)("span",{key:o,className:"pt-net-legend-item"},(0,t.createElement)("i",{style:{background:ve[o]||"#94a39a"}}),X[o]||o)),(0,t.createElement)("span",{className:"pt-net-legend-caption pt-net-legend-lines"},"\u7EBF\u6761"),u.has("relation")?(0,t.createElement)("span",{className:"pt-net-legend-item"},(0,t.createElement)("i",{className:"pt-net-legend-line is-relation"}),"\u4F60\u786E\u8BA4\u7684\u5173\u7CFB"):null,u.has("question")?(0,t.createElement)("span",{className:"pt-net-legend-item"},(0,t.createElement)("i",{className:"pt-net-legend-line is-question"}),"\u5171\u540C\u7814\u7A76\u95EE\u9898"):null,u.has("similarity")?(0,t.createElement)("span",{className:"pt-net-legend-item"},(0,t.createElement)("i",{className:"pt-net-legend-line is-similarity"}),"\u6587\u672C\u76F8\u8FD1\u7EBF\u7D22"):null),(0,t.createElement)("p",{className:"pt-hint pt-net-footnote"},"\u8FDE\u7EBF\u6709\u4E24\u79CD\uFF1A\u4F60\u786E\u8BA4\u7684\u8BBA\u6587\u5173\u7CFB\u548C\u5171\u540C\u7814\u7A76\u95EE\u9898\uFF1B\u6D45\u8272\u865A\u7EBF\u662F\u6309\u6807\u9898 / \u6458\u8981\u8BCD\u9762\u627E\u51FA\u7684\u76F8\u8FD1\u7EBF\u7D22\uFF0C\u53EA\u7528\u4E8E\u63A2\u7D22\uFF0C\u4E0D\u662F\u5B66\u672F\u7ED3\u8BBA\u3002\u70B9\u51FB\u8282\u70B9\u53EF\u8FDB\u5165\u9605\u8BFB\u9875\u3002"))}function Ra({callUi:e}){let a=Pa(),[r,n]=(0,t.useState)(0),[s,p]=(0,t.useState)(a?.name??""),[c,d]=(0,t.useState)(a?.id??""),[u,o]=(0,t.useState)(""),[x,k]=(0,t.useState)("balanced"),[b,m]=(0,t.useState)([6,3,1]),[$,h]=(0,t.useState)(""),[f,y]=(0,t.useState)(""),[v,z]=(0,t.useState)([]),[N,g]=(0,t.useState)(!1),[T,D]=(0,t.useState)(null),[q,P]=(0,t.useState)(null),[j,H]=(0,t.useState)(null),[A,O]=(0,t.useState)(null),[at,J]=(0,t.useState)(null),[S,W]=(0,t.useState)(null),[Lt,gt]=(0,t.useState)(""),[Bt,Ne]=(0,t.useState)([]),[xt,yt]=(0,t.useState)(""),[Rt,bt]=(0,t.useState)("related"),[_e,ke]=(0,t.useState)(0),[lt,Xt]=(0,t.useState)(""),[Q,Yt]=(0,t.useState)(!1),[$e,Ht]=(0,t.useState)(""),[Vt,R]=(0,t.useState)(""),[Kt,F]=(0,t.useState)(""),ze=x==="custom"?b:Z[x].weights;(0,t.useEffect)(()=>{if(!c)return;let i=!1;return(async()=>{try{let l=await e({op:"history.latest",topic_id:c});if(i)return;l?.run?.result&&(D(l.run.result),pt())}catch{}})(),()=>{i=!0}},[c]),(0,t.useEffect)(()=>{if(!c){J(null);return}let i=!1;return J(null),(async()=>{try{let l=await e({op:"history.list",topic_id:c});i||J(l.runs||[])}catch(l){i||(J([]),R(l?.message||String(l)))}})(),()=>{i=!0}},[c]),(0,t.useEffect)(()=>{if(r!==1||!c)return;let i=!1;return(async()=>{try{let l=await e({op:"library",topic_id:c});i||P(l)}catch(l){i||R(l?.message||String(l))}})(),()=>{i=!0}},[r,c]);async function C(i,l){if(!Q){Yt(!0),Ht(i),R(""),F("");try{await l()}catch(w){R(w?.message||String(w))}finally{Yt(!1),Ht("")}}}function Jt(){D(null),P(null),H(null),O(null),J(null),Xt("")}function Wt(i,l=!0){let w=i.id===c;if(p(i.name),d(i.id),g(!1),w||Jt(),we({id:i.id,name:i.name}),l){let M=Ca(i.interests);M&&(k(M.preset),m([...M.weights]))}}function Me(i){Wt(i),R(""),F(`\u5DF2\u9009\u62E9\u5F53\u524D\u8BFE\u9898\u300C${i.name}\u300D\u3002`)}function Se(i){p(i),d(""),Fa(),Jt()}function pt(){typeof document>"u"||typeof requestAnimationFrame>"u"||requestAnimationFrame(()=>requestAnimationFrame(()=>{let i=document.querySelector(".pt-results");i&&i.scrollIntoView({block:"start"})}))}function wt(){typeof document>"u"||typeof requestAnimationFrame>"u"||requestAnimationFrame(()=>{let i=document.querySelector(".pt-scroll");i&&(i.scrollTop=0)})}function Te(){if(!Q){if(N){g(!1);return}C("\u6B63\u5728\u8BFB\u53D6\u8BFE\u9898\u2026",async()=>{let i=await e({op:"topics.list"});z(i.topics||[]),g(!0)})}}function Ae(){let i=s.trim();if(!i){R("\u8BF7\u5148\u586B\u5199\u8BFE\u9898\u540D\u79F0\uFF0C\u518D\u70B9\u51FB\u300C\u521B\u5EFA\u8BFE\u9898\u300D\u3002");return}C("\u6B63\u5728\u521B\u5EFA\u8BFE\u9898\u2026",async()=>{let l=await e({op:"topic.create",name:i,description:u.trim()});z(w=>[...w.filter(M=>M.id!==l.id),l]),Wt(l,!1),F(`\u5DF2\u521B\u5EFA\u8BFE\u9898\u300C${l.name}\u300D\uFF0C\u73B0\u5728\u5B83\u662F\u5F53\u524D\u8BFE\u9898\u3002`)})}async function Y(){if(c)return{id:c,name:s};let i=s.trim();if(!i)throw new Error("\u8BF7\u5148\u5728\u9875\u9762\u9876\u90E8\u9009\u62E9\u6216\u586B\u5199\u5F53\u524D\u8BFE\u9898\u3002");let l=await e({op:"topics.list"}),w=(l.topics||[]).find(M=>M.name===i);if(!w)throw new Error(`\u6CA1\u6709\u540D\u4E3A\u300C${i}\u300D\u7684\u8BFE\u9898\u3002\u8BF7\u70B9\u300C\u5207\u6362\u8BFE\u9898\u300D\u9009\u62E9\uFF0C\u6216\u70B9\u300C\u521B\u5EFA\u8BFE\u9898\u300D\u3002`);return z(l.topics||[]),p(w.name),d(w.id),we({id:w.id,name:w.name}),{id:w.id,name:w.name}}function ct(i){C("\u6B63\u5728\u83B7\u53D6\u8BBA\u6587\u63A8\u8350\u2026",async()=>{let l=await Y(),w=await e({op:"discover",topic_id:l.id,mode:i,limit:10,mix:x,...x==="custom"?{weights:b}:{},...u.trim()?{query:u.trim()}:{}});D(w),n(0);let M=w.groups.reduce((_,K)=>_+(K.papers?.length||0),0);try{let _=await e({op:"history.list",topic_id:l.id});J(_.runs||[])}catch{}F(`\u5DF2\u5237\u65B0\uFF1A\u672C\u6B21\u8FD4\u56DE ${M} \u7BC7\u8BBA\u6587\u3002`),pt()})}function qe(){let i=u.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);if(!i.length){R("\u8BF7\u5148\u5728\u4E0A\u65B9\u586B\u5165 1\u20133 \u7BC7\u79CD\u5B50\u8BBA\u6587\uFF08arXiv \u94FE\u63A5\u3001ID \u6216\u5B8C\u6574\u6807\u9898\uFF09\uFF0C\u518D\u70B9\u300C\u79CD\u5B50\u76F8\u8FD1 2 \u7BC7\u300D\u3002");return}if(i.length>3){R("\u4E00\u6B21\u6700\u591A\u9009 3 \u7BC7\u79CD\u5B50\u8BBA\u6587\uFF0C\u8BF7\u5220\u6389\u591A\u4F59\u7684\u51E0\u884C\u3002");return}C("\u6B63\u5728\u4ECE\u79CD\u5B50\u8BBA\u6587\u5BFB\u627E\u76F8\u8FD1\u5DE5\u4F5C\u2026",async()=>{let l=await Y(),w=await e({op:"seed.discover",topic_id:l.id,seeds:i});D(w),n(0);try{let _=await e({op:"history.list",topic_id:l.id});J(_.runs||[])}catch{}let M=w.groups.reduce((_,K)=>_+(K.papers?.length||0),0);F(`\u5DF2\u4ECE\u79CD\u5B50\u8BBA\u6587\u627E\u5230 ${M} \u7BC7\u76F8\u8FD1\u5DE5\u4F5C\u3002`),pt()})}function vt(i,l){D(w=>w&&{...w,groups:w.groups.map(M=>({...M,papers:(M.papers||[]).map(_=>_.id===i?{..._,status:l,already_in_library:!0}:_)}))}),P(w=>w&&{...w,papers:w.papers.map(M=>M.id===i?{...M,status:l}:M)})}function je(i,l){C(`\u6B63\u5728\u6807\u8BB0\u4E3A${X[l]||l}\u2026`,async()=>{let w=await Y();await e({op:"feedback",topic_id:w.id,paper_id:i.id,status:l,reason:i.reason||""}),vt(i.id,l),F(`\u5DF2\u5C06\u300C${i.title}\u300D\u6807\u8BB0\u4E3A${X[l]||l}\u3002`)})}function U(i){!i||Q||C("\u6B63\u5728\u6253\u5F00\u8BBA\u6587\u2026",async()=>{let l=await Y(),w=await e({op:"paper.detail",topic_id:l.id,paper_id:i.id});if(!w)throw new Error("\u672A\u627E\u5230\u8FD9\u7BC7\u8BBA\u6587\u3002");let M=await e({op:"library",topic_id:l.id});W(w),gt(""),Ne(M.papers.filter(_=>_.id!==w.id)),yt(""),bt("related"),ke(r),wt()})}function Ee(){W(null),n(_e),wt()}function De(){if(!S)return;let i=Lt.trim();if(!i){R("\u8BF7\u5148\u5199\u4E0B\u4E00\u53E5\u8BDD\u6536\u83B7\u8BB0\u5F55\u3002");return}C("\u6B63\u5728\u4FDD\u5B58\u6536\u83B7\u8BB0\u5F55\u2026",async()=>{let l=await Y();await e({op:"note",topic_id:l.id,paper_id:S.id,body:i}),gt("");let w=await e({op:"paper.detail",topic_id:l.id,paper_id:S.id});W(w);let M=await e({op:"library",topic_id:l.id});P(M),vt(S.id,"read"),F("\u5DF2\u4FDD\u5B58\u5230\u300C\u6211\u7684\u6587\u732E\u300D\uFF0C\u5E76\u6807\u8BB0\u4E3A\u5DF2\u8BFB\u3002")})}function Ie(i){S&&C(`\u6B63\u5728\u6807\u8BB0\u4E3A${X[i]||i}\u2026`,async()=>{let l=await Y();await e({op:"feedback",topic_id:l.id,paper_id:S.id,status:i,reason:S.reason||""});let w=await e({op:"paper.detail",topic_id:l.id,paper_id:S.id});W(w);let M=await e({op:"library",topic_id:l.id});P(M),vt(S.id,i),F(`\u5DF2\u5C06\u300C${S.title}\u300D\u6807\u8BB0\u4E3A${X[i]||i}\u3002`)})}function Pe(){if(S){if(!xt){R("\u8BF7\u9009\u62E9\u8981\u5173\u8054\u7684\u5DF2\u6709\u6587\u732E\u3002");return}C("\u6B63\u5728\u5EFA\u7ACB\u6587\u732E\u5173\u8054\u2026",async()=>{let i=await Y();await e({op:"relation.create",topic_id:i.id,from_paper_id:xt,to_paper_id:S.id,relation:Rt});let l=await e({op:"paper.detail",topic_id:i.id,paper_id:S.id});if(W(l),yt(""),bt("related"),A){let w=await e({op:"map",topic_id:i.id});O(w)}F("\u5DF2\u52A0\u5165\u6587\u732E\u5173\u8054\u3002")})}}function Fe(i){S&&C("\u6B63\u5728\u79FB\u9664\u6587\u732E\u5173\u8054\u2026",async()=>{let l=await Y();await e({op:"relation.delete",topic_id:l.id,from_paper_id:i.from_paper_id,to_paper_id:i.to_paper_id});let w=await e({op:"paper.detail",topic_id:l.id,paper_id:S.id});if(W(w),A){let M=await e({op:"map",topic_id:l.id});O(M)}F("\u5DF2\u79FB\u9664\u6587\u732E\u5173\u8054\u3002")})}function Ka(){C("\u6B63\u5728\u8BFB\u53D6\u6587\u732E\u5E93\u2026",async()=>{let i=await Y(),l=await e({op:"library",topic_id:i.id});P(l),F(`\u5F53\u524D\u8BFE\u9898\u300C${i.name}\u300D\u6709 ${l.papers.length} \u7BC7\u6587\u732E\u3002`)})}function Ce(){let i=$.trim();if(!i){R("\u8BF7\u8F93\u5165\u4E00\u53E5\u6A21\u7CCA\u63CF\u8FF0\u6216\u5173\u952E\u8BCD\u3002");return}C("\u6B63\u5728\u68C0\u7D22\u4E2A\u4EBA\u6587\u732E\u2026",async()=>{let l=await e({op:"recall",query:i,limit:5});H(l),F(l.matches.length?`\u627E\u5230 ${l.matches.length} \u7BC7\u5019\u9009\u3002`:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u6587\u732E\uFF0C\u53EF\u4EE5\u6362\u4E00\u79CD\u8BF4\u6CD5\u518D\u8BD5\u3002")})}function Qt(){C("\u6B63\u5728\u5237\u65B0\u7814\u7A76\u8109\u7EDC\u2026",async()=>{let i=await Y(),l=await e({op:"map",topic_id:i.id});O(l),F(`\u5DF2\u5237\u65B0\u7814\u7A76\u8109\u7EDC\uFF1A${l.questions.length} \u4E2A\u95EE\u9898\uFF0C${l.papers.length} \u7BC7\u6587\u732E\u3002`)})}function Oe(){let i=f.trim();if(!i){R("\u8BF7\u5148\u5199\u4E0B\u8981\u52A0\u5165\u7684\u95EE\u9898\u3002");return}C("\u6B63\u5728\u52A0\u5165\u7814\u7A76\u95EE\u9898\u2026",async()=>{let l=await Y();await e({op:"question.create",topic_id:l.id,title:i}),y("");let w=await e({op:"map",topic_id:l.id});O(w),F(`\u5DF2\u52A0\u5165\u7814\u7A76\u95EE\u9898\u300C${i}\u300D\u3002`)})}function Le(){C("\u6B63\u5728\u751F\u6210 Markdown\u2026",async()=>{let i=await Y(),l=await e({op:"library",topic_id:i.id,export_markdown:!0});Xt(l.markdown||""),F("Markdown \u5DF2\u751F\u6210\uFF0C\u53EF\u5728\u4E0B\u65B9\u67E5\u770B\u548C\u4E0B\u8F7D\u3002")})}function Be(){if(lt)try{let i=new Blob([lt],{type:"text/markdown;charset=utf-8"}),l=URL.createObjectURL(i),w=document.createElement("a");w.href=l,w.download=`${(s.trim()||"papertrail").replace(/[\\/:*?"<>|]/g,"_")}.md`,document.body.append(w),w.click(),w.remove(),setTimeout(()=>URL.revokeObjectURL(l),2e3)}catch(i){R(i?.message||String(i))}}function Re(i){C("\u6B63\u5728\u8BFB\u53D6\u63A8\u8350\u8BE6\u60C5\u2026",async()=>{let l=await e({op:"history.get",id:i});if(!l.run)throw new Error("\u672A\u627E\u5230\u8FD9\u6761\u63A8\u8350\u8BB0\u5F55\u3002");D(l.run.result),n(0),F(`\u6B63\u5728\u67E5\u770B ${Ct(l.run.created_at)} \u7684\u63A8\u8350\u8BB0\u5F55\u3002`),pt()})}let E=(i,l,w=!1,M=!1,_="")=>(0,t.createElement)("button",{type:"button",disabled:Q,className:`pt-btn${w?" pt-btn-primary":""}${M?" pt-btn-sm":""}${_?` ${_}`:""}`,onClick:l},i),Nt=(i,l,w,M,_=!1)=>(0,t.createElement)("label",{className:"pt-field"},(0,t.createElement)("span",{className:"pt-field-label"},i),_?(0,t.createElement)("textarea",{className:"pt-textarea",value:l,onChange:K=>w(K.target.value),placeholder:M,rows:3}):(0,t.createElement)("input",{className:"pt-input",value:l,onChange:K=>w(K.target.value),placeholder:M})),Gt=i=>(0,t.createElement)("article",{className:"pt-paper"+(i.similarity?" pt-seed-paper":""),key:i.seed_id?`${i.seed_id}::${i.id}`:i.id},(0,t.createElement)("div",{className:"pt-paper-top"},(0,t.createElement)("button",{type:"button",className:"pt-paper-title pt-title-button",onClick:()=>U(i)},i.title),(0,t.createElement)("span",{className:"pt-paper-meta"},[i.year,Ft(i.source)].filter(Boolean).join(" \xB7 "))),(0,t.createElement)("p",{className:"pt-paper-authors"},et(i.authors)),(0,t.createElement)("p",{className:"pt-paper-reason"},(0,t.createElement)("span",{className:"pt-paper-label"},"\u63A8\u8350\u539F\u56E0"),i.reason||"\u76F8\u5173\u63A8\u8350"),i.similarity?(0,t.createElement)("div",{className:"pt-seed-evidence"},(0,t.createElement)("div",{className:"pt-seed-evidence-head"},(0,t.createElement)("span",{className:"pt-paper-label"},"\u76F8\u4F3C\u70B9"),(0,t.createElement)("span",{className:"pt-chip"},`\u8BCD\u9762\u7EBF\u7D22 ${i.similarity.shared_terms.length} \u4E2A`),i.similarity.shared_authors.length?(0,t.createElement)("span",{className:"pt-chip"},"\u5171\u4EAB\u4F5C\u8005"):null),i.similarity.shared_terms.length?(0,t.createElement)("p",{className:"pt-seed-terms"},i.similarity.shared_terms.slice(0,6).join(" \xB7 ")):(0,t.createElement)("p",{className:"pt-hint"},"\u6807\u9898\u4E0E\u6458\u8981\u6CA1\u6709\u660E\u663E\u5171\u540C\u5173\u952E\u8BCD\uFF0C\u672C\u6B21\u4E3B\u8981\u6309 arXiv \u68C0\u7D22\u76F8\u5173\u6027\u6392\u5E8F\u3002"),i.similarity.shared_authors.length?(0,t.createElement)("p",{className:"pt-seed-authors"},`\u5171\u4EAB\u4F5C\u8005\uFF1A${i.similarity.shared_authors.join("\u3001")}\u3002\u53EF\u80FD\u662F\u540C\u4E00\u8BFE\u9898\u7EC4\uFF0C\u6216\u4E00\u7EC4\u5DE5\u4F5C\u7684\u4E0D\u540C\u5206\u652F\u3002`):null,(0,t.createElement)("p",{className:"pt-hint"},`\u4F9D\u636E\uFF1A${i.similarity.basis}\u3002`)):null,(0,t.createElement)("p",{className:"pt-paper-diff"},(0,t.createElement)("span",{className:"pt-paper-label"},"\u4E2A\u4EBA\u8BB0\u5F55"),i.already_in_library?`\u5DF2\u5728\u5F53\u524D\u8BFE\u9898\uFF1A${X[i.status]||i.status}${i.note_count?` \xB7 ${i.note_count} \u6761\u7B14\u8BB0`:""}`:"\u5C1A\u672A\u52A0\u5165\u4E2A\u4EBA\u6587\u732E\u5E93\uFF0C\u8FD9\u662F\u65B0\u53D1\u73B0"),(0,t.createElement)("div",{className:"pt-paper-actions"},(0,t.createElement)("span",{className:"pt-paper-action-label"},"\u6807\u8BB0\u4E3A"),...xe.map(l=>(0,t.createElement)("button",{key:l,type:"button",disabled:Q,className:`pt-btn pt-btn-sm${i.status===l?" is-current":""}`,onClick:()=>je(i,l)},X[l])),E("\u9605\u8BFB\u4E0E\u7B14\u8BB0",()=>U(i),!1,!0),(0,t.createElement)("a",{className:"pt-paper-open",href:i.url||void 0,target:"_blank",rel:"noreferrer"},"\u6253\u5F00\u539F\u6587"))),Xe=T&&T.mode==="seed"?(0,t.createElement)("section",{className:"pt-card pt-results pt-seed-results"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u79CD\u5B50\u8BBA\u6587\u63A8\u8350"),(0,t.createElement)("p",{className:"pt-section-desc"},`${(T.seeds||[]).length} \u7BC7\u79CD\u5B50 \xB7 \u6BCF\u7BC7\u6700\u76F8\u8FD1 2 \u7BC7 \xB7 \u6309\u6807\u9898/\u6458\u8981\u8BCD\u9762\u91CD\u5408 + \u4F5C\u8005\u91CD\u5408\u6392\u5E8F`)),...(T.warnings||[]).map((i,l)=>(0,t.createElement)("div",{className:"pt-notice",key:`seed-warning-${l}`},i)),(T.seed_relations||[]).length?(0,t.createElement)("section",{className:"pt-seed-relations"},(0,t.createElement)("h3",{className:"pt-result-group-title"},"\u79CD\u5B50\u8BBA\u6587\u4E4B\u95F4\u53EF\u80FD\u7684\u8054\u7CFB"),(0,t.createElement)("p",{className:"pt-hint"},"\u5171\u4EAB\u4F5C\u8005\u548C\u5171\u540C\u8BCD\u53EA\u662F\u53EF\u6838\u5BF9\u7684\u7EBF\u7D22\uFF1B\u662F\u5426\u5C5E\u4E8E\u540C\u4E00\u8BFE\u9898\u7EC4\u6216\u5206\u652F\uFF0C\u8FD8\u9700\u8981\u770B\u539F\u6587\u3002"),...T.seed_relations.map((i,l)=>(0,t.createElement)("div",{className:"pt-seed-relation",key:`seed-relation-${l}`},(0,t.createElement)("p",{className:"pt-seed-relation-title"},`${i.a_title} \u2194 ${i.b_title}`),i.shared_terms?.length?(0,t.createElement)("p",{className:"pt-seed-relation-line"},`\u5171\u540C\u5173\u952E\u8BCD\uFF1A${i.shared_terms.slice(0,6).join(" \xB7 ")}`):null,i.shared_authors?.length?(0,t.createElement)("p",{className:"pt-seed-relation-line"},`\u5171\u4EAB\u4F5C\u8005\uFF1A${i.shared_authors.join("\u3001")}\u3002\u53EF\u80FD\u662F\u540C\u4E00\u8BFE\u9898\u7EC4\u7684\u4E0D\u540C\u5206\u652F\u3002`):null,(0,t.createElement)("p",{className:"pt-hint"},i.basis)))):null,...(T.seeds||[]).map(i=>{let l=(T.groups||[]).flatMap(w=>w.papers||[]).filter(w=>w.seed_id===i.id);return(0,t.createElement)("section",{className:"pt-result-group",key:`seed-group-${i.id}`},(0,t.createElement)("div",{className:"pt-result-group-head"},(0,t.createElement)("h3",{className:"pt-result-group-title"},`\u79CD\u5B50 \xB7 ${i.title}`),(0,t.createElement)("span",{className:"pt-count"},`${l.length} \u7BC7\u6700\u76F8\u8FD1`)),(0,t.createElement)("p",{className:"pt-hint"},`${i.year||"\u2014"} \xB7 ${et(i.authors)}`),...l.map(Gt))}),(0,t.createElement)("p",{className:"pt-hint"},"\u300C\u6700\u76F8\u8FD1\u300D\u662F\u5F53\u524D\u5019\u9009\u91CC\u7684\u6392\u5E8F\uFF0C\u4E0D\u662F\u5F15\u7528\u5173\u7CFB\u6216\u5B66\u672F\u7ED3\u8BBA\u3002")):null,Ye=T?(0,t.createElement)("section",{className:"pt-card pt-results"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u53D1\u73B0\u7ED3\u679C"),(0,t.createElement)("p",{className:"pt-section-desc"},`${T.topic} \xB7 ${T.groups.reduce((i,l)=>i+(l.papers?.length||0),0)} \u7BC7\u8BBA\u6587`)),...T.groups.map(i=>(0,t.createElement)("section",{className:"pt-result-group",key:i.source},(0,t.createElement)("div",{className:"pt-result-group-head"},(0,t.createElement)("h3",{className:"pt-result-group-title"},ye[i.source]||i.source),(0,t.createElement)("span",{className:"pt-count"},`${i.count} \u7BC7`)),i.error?(0,t.createElement)("div",{className:"pt-notice is-error"},i.error):null,!i.error&&!(i.papers||[]).length?(0,t.createElement)("p",{className:"pt-hint"},"\u8FD9\u4E2A\u6765\u6E90\u672C\u6B21\u6CA1\u6709\u8FD4\u56DE\u8BBA\u6587\u3002"):null,...(i.papers||[]).map(Gt))),(0,t.createElement)("p",{className:"pt-hint"},"\u300C\u63A8\u8350\u539F\u56E0\u300D\u6765\u81EA\u5F53\u524D\u6765\u6E90\u4E0E\u8BFE\u9898\u8BBE\u5B9A\uFF1B\u9605\u8BFB\u72B6\u6001\u4F1A\u76F4\u63A5\u5199\u56DE\u5F53\u524D\u8BFE\u9898\u3002")):null,He=T?T.mode==="seed"?Xe:Ye:(0,t.createElement)("div",{className:"pt-empty"},"\u70B9\u51FB\u4E0A\u65B9\u4EFB\u4E00\u53D1\u73B0\u6309\u94AE\u540E\uFF0C\u8BBA\u6587\u63A8\u8350\u4F1A\u76F4\u63A5\u663E\u793A\u5728\u8FD9\u91CC\u3002"),Ve=q?(0,t.createElement)("section",{className:"pt-card"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u5F53\u524D\u8BFE\u9898\u6587\u732E"),(0,t.createElement)("p",{className:"pt-section-desc"},`\u5171 ${q.papers.length} \u7BC7\u3002\u70B9\u51FB\u8BBA\u6587\u6807\u9898\u6216\u300C\u9605\u8BFB\u4E0E\u7B14\u8BB0\u300D\u8FDB\u5165\u9605\u8BFB\u9875\u3002`)),q.papers.length?(0,t.createElement)("div",{className:"pt-library-list"},...q.papers.map(i=>(0,t.createElement)("article",{className:"pt-library-row",key:i.id},(0,t.createElement)("div",{className:"pt-library-main"},(0,t.createElement)("button",{type:"button",className:"pt-library-title pt-title-button",onClick:()=>U(i)},i.title),(0,t.createElement)("p",{className:"pt-library-meta"},[et(i.authors),i.year||"\u2014"].join(" \xB7 ")),(0,t.createElement)("div",{className:"pt-library-tags"},...(i.tags||[]).map(l=>(0,t.createElement)("span",{className:"pt-tag",key:l},l)),(0,t.createElement)("span",{className:"pt-library-notes"},`${i.note_count||0} \u6761\u7B14\u8BB0`))),(0,t.createElement)("div",{className:"pt-library-side"},(0,t.createElement)("span",{className:"pt-chip"},X[i.status]||i.status),E("\u9605\u8BFB\u4E0E\u7B14\u8BB0",()=>U(i),!1,!0))))):(0,t.createElement)("p",{className:"pt-hint"},"\u5F53\u524D\u8BFE\u9898\u8FD8\u6CA1\u6709\u6587\u732E\u3002")):null,Zt=null;if(j){let i=j.matches.map(l=>(0,t.createElement)("article",{className:"pt-library-row",key:l.id},(0,t.createElement)("div",{className:"pt-library-main"},(0,t.createElement)("a",{className:"pt-library-title",href:l.url||void 0,target:"_blank",rel:"noreferrer"},l.title),(0,t.createElement)("p",{className:"pt-library-meta"},[et(l.authors),l.year||"\u2014",Ft(l.source)].join(" \xB7 ")),l.note?(0,t.createElement)("p",{className:"pt-recall-note"},(0,t.createElement)("span",{className:"pt-paper-label"},"\u7B14\u8BB0"),l.note):null,l.quote?(0,t.createElement)("blockquote",{className:"pt-recall-quote"},l.quote):null)));Zt=(0,t.createElement)("section",{className:"pt-card"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u627E\u56DE\u7ED3\u679C"),(0,t.createElement)("p",{className:"pt-section-desc"},"\u6309\u5173\u952E\u8BCD\u4E0E\u4E09\u5B57\u8BCD\u7247\u6BB5\u5339\u914D\uFF0C\u672A\u4F7F\u7528\u5411\u91CF\u8BED\u4E49\u68C0\u7D22\u3002")),j.matches.length?(0,t.createElement)("div",{className:"pt-library-list"},...i):(0,t.createElement)("p",{className:"pt-hint"},"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u6587\u732E\u3002"))}let Ut=A?La(A.papers,A.relations):[],te=(i,l)=>{let w=A?.papers?.find(M=>M.id===i.id)||{id:i.id,title:i.title};return(0,t.createElement)("li",{className:"pt-tree-node",key:l},(0,t.createElement)("div",{className:"pt-tree-row"},i.relation?(0,t.createElement)("span",{className:"pt-relation-tag"},Pt[i.relation]||i.relation):null,(0,t.createElement)("button",{type:"button",className:"pt-tree-title pt-title-button",onClick:()=>U(w)},i.title),i.loop?(0,t.createElement)("span",{className:"pt-hint"},"\uFF08\u5FAA\u73AF\u5173\u8054\uFF09"):null),i.children.length?(0,t.createElement)("ul",{className:"pt-tree-children"},...i.children.map((M,_)=>te(M,`${l}/${_}`))):null)},Ke=A?(0,t.createElement)("section",{className:"pt-card"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u7814\u7A76\u8109\u7EDC"),(0,t.createElement)("p",{className:"pt-section-desc"},`${A.topic.name} \xB7 ${A.questions.length} \u4E2A\u7814\u7A76\u95EE\u9898`)),(0,t.createElement)("div",{className:"pt-network-block"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h3",{className:"pt-result-group-title"},"\u8BBA\u6587\u5173\u7CFB\u7F51"),(0,t.createElement)("p",{className:"pt-section-desc"},"\u628A\u5DF2\u786E\u8BA4\u7684\u8BBA\u6587\u5173\u7CFB\u3001\u5171\u540C\u7814\u7A76\u95EE\u9898\u548C\u6587\u672C\u76F8\u8FD1\u7EBF\u7D22\u653E\u5728\u4E00\u5F20\u56FE\u91CC\u3002")),(0,t.createElement)(Ba,{network:A.network,papers:A.papers,onOpen:U}),(0,t.createElement)("details",{className:"pt-tree-details"},(0,t.createElement)("summary",null,`\u6587\u5B57\u7248\u5173\u7CFB\u6811${A.relations?.length?` \xB7 ${A.relations.length} \u6761\u5DF2\u786E\u8BA4\u5173\u7CFB`:""}`),(0,t.createElement)("div",{className:"pt-relation-tree-block"},Ut.length?(0,t.createElement)("ul",{className:"pt-tree-root"},...Ut.map((i,l)=>te(i,String(l)))):(0,t.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u8BBA\u6587\u5173\u8054\u3002\u6253\u5F00\u8BBA\u6587\u9605\u8BFB\u9875\uFF0C\u53EF\u4EE5\u628A\u8FD9\u7BC7\u8BBA\u6587\u548C\u5DF2\u6709\u6587\u732E\u5173\u8054\u8D77\u6765\u3002")))),(0,t.createElement)("hr",{className:"pt-divider"}),A.questions.length?(0,t.createElement)("div",{className:"pt-question-list"},...A.questions.map(i=>(0,t.createElement)("article",{className:"pt-question",key:i.id},(0,t.createElement)("div",{className:"pt-question-head"},(0,t.createElement)("h3",{className:"pt-question-title"},i.title),(0,t.createElement)("span",{className:"pt-chip"},Ia[i.status]||i.status)),i.detail?(0,t.createElement)("p",{className:"pt-question-detail"},i.detail):null,i.papers.length?(0,t.createElement)("div",{className:"pt-question-links"},...i.papers.map(l=>(0,t.createElement)("a",{key:l.id,href:l.url||void 0,target:"_blank",rel:"noreferrer"},`${l.title} \xB7 ${l.relation||"evidence"}`))):(0,t.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u5173\u8054\u8BBA\u6587\u3002")))):(0,t.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u7814\u7A76\u95EE\u9898\u3002\u53EF\u5728\u4E0B\u65B9\u6DFB\u52A0\u3002"),A.papers.length?(0,t.createElement)("div",{className:"pt-map-papers"},(0,t.createElement)("div",{className:"pt-section-head pt-map-papers-head"},(0,t.createElement)("h3",{className:"pt-result-group-title"},"\u6587\u732E\u4E0E\u7B14\u8BB0")),...A.papers.map(i=>(0,t.createElement)("article",{className:"pt-map-paper",key:i.id},(0,t.createElement)("div",{className:"pt-map-paper-head"},(0,t.createElement)("a",{className:"pt-library-title",href:i.url||void 0,target:"_blank",rel:"noreferrer"},i.title),(0,t.createElement)("span",{className:"pt-chip"},X[i.status]||i.status)),(0,t.createElement)("p",{className:"pt-library-meta"},[et(i.authors),i.year||"\u2014"].join(" \xB7 ")),(0,t.createElement)("div",{className:"pt-library-tags"},...(i.tags||[]).map(l=>(0,t.createElement)("span",{className:"pt-tag",key:l},l))),i.notes.length?(0,t.createElement)("ul",{className:"pt-note-list"},...i.notes.map(l=>(0,t.createElement)("li",{key:l.id},(0,t.createElement)("span",{className:"pt-note-kind"},be[l.kind]||l.kind),l.body))):null))):(0,t.createElement)("p",{className:"pt-hint"},"\u5F53\u524D\u8BFE\u9898\u8FD8\u6CA1\u6709\u6587\u732E\u7B14\u8BB0\u3002")):null,Je=at&&at.length?(0,t.createElement)("div",{className:"pt-history-list"},...at.map(i=>(0,t.createElement)("article",{className:"pt-history-row",key:i.id},(0,t.createElement)("div",{className:"pt-history-main"},(0,t.createElement)("div",{className:"pt-history-start"},(0,t.createElement)("span",{className:"pt-history-time"},Ct(i.created_at)),i.reconstructed?(0,t.createElement)("span",{className:"pt-chip"},"\u4ECE\u672C\u5730\u5386\u53F2\u6062\u590D"):null),(0,t.createElement)("p",{className:"pt-history-summary"},`${i.total} \u7BC7 \xB7 ${i.groups.map(l=>`${ye[l.source]||l.source} ${l.count}`).join(" / ")}`),i.query?(0,t.createElement)("p",{className:"pt-hint"},`${i.mode==="seed"?"\u79CD\u5B50\u8BBA\u6587":"\u7814\u7A76\u63CF\u8FF0"}\uFF1A${i.query}`):null),E("\u67E5\u770B\u5168\u90E8",()=>Re(i.id),!1,!0)))):null,We=(0,t.createElement)("section",{className:"pt-card"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u63A8\u8350\u5386\u53F2"),(0,t.createElement)("p",{className:"pt-section-desc"},s.trim()?`\u5F53\u524D\u8BFE\u9898\u300C${s.trim()}\u300D\u7684\u6BCF\u6B21\u63A8\u8350\u3002\u70B9\u300C\u67E5\u770B\u5168\u90E8\u300D\u53EF\u67E5\u770B\u90A3\u4E00\u6B21\u7684\u5B8C\u6574\u7ED3\u679C\u3002`:"\u8BF7\u5148\u9009\u62E9\u5F53\u524D\u8BFE\u9898\u3002")),c?at===null?(0,t.createElement)("p",{className:"pt-hint"},"\u6B63\u5728\u8BFB\u53D6\u63A8\u8350\u5386\u53F2\u2026"):at.length===0?(0,t.createElement)("p",{className:"pt-hint"},"\u5F53\u524D\u8BFE\u9898\u8FD8\u6CA1\u6709\u63A8\u8350\u5386\u53F2\u3002"):Je:(0,t.createElement)("p",{className:"pt-hint"},"\u5148\u5728\u9876\u90E8\u9009\u62E9\u6216\u521B\u5EFA\u8BFE\u9898\u3002")),ee=null;if(S){let i=Oa(S.abstract)||S.reason||"\u6682\u65E0\u6458\u8981\u3002",l=S.notes.map(_=>(0,t.createElement)("article",{className:"pt-reader-note",key:_.id},(0,t.createElement)("div",{className:"pt-reader-note-head"},(0,t.createElement)("span",{className:"pt-note-kind"},be[_.kind]||_.kind),(0,t.createElement)("span",{className:"pt-hint"},Ct(_.created_at))),(0,t.createElement)("p",{className:"pt-reader-note-body"},_.body),_.quote?(0,t.createElement)("blockquote",{className:"pt-recall-quote"},_.quote):null,_.page?(0,t.createElement)("p",{className:"pt-hint"},`p. ${_.page}`):null)),w=S.relations.map(_=>(0,t.createElement)("div",{className:"pt-reader-relation",key:`${_.from_paper_id}->${_.to_paper_id}`},(0,t.createElement)("div",{className:"pt-reader-relation-text"},(0,t.createElement)("span",{className:"pt-relation-tag"},Pt[_.relation]||_.relation),(0,t.createElement)("span",null,`${_.from_title} \u2192 ${_.to_title}`)),E("\u79FB\u9664",()=>Fe(_),!1,!0))),M=Bt.map(_=>(0,t.createElement)("option",{key:_.id,value:_.id},`${_.title}${_.year?` \xB7 ${_.year}`:""}`));ee=(0,t.createElement)("div",{className:"pt-column"},(0,t.createElement)("div",{className:"pt-reader-topbar"},E("\u2190 \u8FD4\u56DE",Ee,!1,!0),(0,t.createElement)("span",{className:"pt-hint"},s.trim()?`\u5F53\u524D\u8BFE\u9898\uFF1A${s.trim()}`:"")),(0,t.createElement)("article",{className:"pt-card pt-reader-card"},(0,t.createElement)("div",{className:"pt-reader-kicker"},"\u8BBA\u6587\u9605\u8BFB"),(0,t.createElement)("h1",{className:"pt-reader-title"},S.title),(0,t.createElement)("p",{className:"pt-reader-meta"},[et(S.authors),S.year||"\u2014",Ft(S.source)].join(" \xB7 ")),(0,t.createElement)("div",{className:"pt-reader-tools"},(0,t.createElement)("span",{className:"pt-chip"},X[S.status]||S.status),(0,t.createElement)("a",{className:"pt-paper-open",href:S.url||void 0,target:"_blank",rel:"noreferrer"},"\u6253\u5F00\u539F\u6587")),S.reason?(0,t.createElement)("p",{className:"pt-hint"},`\u63A8\u8350\u539F\u56E0\uFF1A${S.reason}`):null,(0,t.createElement)("div",{className:"pt-reader-section"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u4E00\u53E5\u8BDD\u7B80\u4ECB"),(0,t.createElement)("p",{className:"pt-reader-intro"},i),S.abstract?(0,t.createElement)("details",{className:"pt-reader-abstract"},(0,t.createElement)("summary",null,"\u67E5\u770B\u5B8C\u6574\u6458\u8981"),(0,t.createElement)("p",null,S.abstract)):null),(0,t.createElement)("div",{className:"pt-reader-section"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u9605\u8BFB\u72B6\u6001"),(0,t.createElement)("div",{className:"pt-actions"},...xe.map(_=>E(X[_],()=>Ie(_),S.status===_,!0)))),(0,t.createElement)("div",{className:"pt-reader-section"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u6211\u7684\u6536\u83B7\u8BB0\u5F55"),(0,t.createElement)("textarea",{className:"pt-textarea",value:Lt,onChange:_=>gt(_.target.value),rows:4,placeholder:"\u5199\u4E0B\u4F60\u6700\u60F3\u4FDD\u7559\u7684\u4E00\u53E5\u8BDD\u3001\u4E00\u4E2A\u6536\u83B7\u6216\u4E00\u4E2A\u7591\u95EE\u2026"}),(0,t.createElement)("div",{className:"pt-actions"},E("\u4FDD\u5B58\u5230\u6211\u7684\u6587\u732E",De,!0)),(0,t.createElement)("p",{className:"pt-hint"},"\u4FDD\u5B58\u540E\u4F1A\u81EA\u52A8\u628A\u8FD9\u7BC7\u6807\u8BB0\u4E3A\u300C\u5DF2\u8BFB\u300D\uFF0C\u5E76\u51FA\u73B0\u5728\u300C\u6211\u7684\u6587\u732E\u300D\u4E2D\u3002"),S.notes.length?(0,t.createElement)("div",{className:"pt-reader-notes"},...l):(0,t.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u6536\u83B7\u8BB0\u5F55\u3002")),(0,t.createElement)("div",{className:"pt-reader-section"},(0,t.createElement)("h2",{className:"pt-section-title"},`\u4E0E\u5DF2\u6709\u6587\u732E\u7684\u5173\u8054\uFF08${S.relations.length}\uFF09`),(0,t.createElement)("p",{className:"pt-hint"},"\u9009\u4E00\u7BC7\u4E4B\u524D\u8BFB\u8FC7\u7684\u6587\u732E\uFF0C\u6807\u51FA\u5B83\u548C\u672C\u6587\u7684\u5173\u7CFB\uFF1B\u7814\u7A76\u8109\u7EDC\u4F1A\u628A\u5B83\u4EEC\u663E\u793A\u4E3A\u5173\u7CFB\u6811\u3002"),S.relations.length?(0,t.createElement)("div",{className:"pt-reader-relations"},...w):(0,t.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u5173\u8054\u7684\u6587\u732E\u3002"),Bt.length?(0,t.createElement)("div",{className:"pt-row"},(0,t.createElement)("label",{className:"pt-field"},(0,t.createElement)("span",{className:"pt-field-label"},"\u5173\u8054\u5DF2\u6709\u6587\u732E"),(0,t.createElement)("select",{className:"pt-select",value:xt,"aria-label":"\u5173\u8054\u5DF2\u6709\u6587\u732E",onChange:_=>yt(_.target.value)},(0,t.createElement)("option",{value:""},"\u9009\u62E9\u4E00\u7BC7\u5DF2\u6709\u6587\u732E\u2026"),...M)),(0,t.createElement)("label",{className:"pt-field"},(0,t.createElement)("span",{className:"pt-field-label"},"\u5173\u7CFB"),(0,t.createElement)("select",{className:"pt-select",value:Rt,"aria-label":"\u6587\u732E\u5173\u7CFB",onChange:_=>bt(_.target.value)},...Object.entries(Pt).map(([_,K])=>(0,t.createElement)("option",{key:_,value:_},K)))),E("\u52A0\u5165\u5173\u7CFB",Pe)):(0,t.createElement)("p",{className:"pt-hint"},"\u5F53\u524D\u8BFE\u9898\u6CA1\u6709\u5176\u4ED6\u6587\u732E\u53EF\u4F9B\u5173\u8054\u3002"))))}let dt;return r===0?dt=(0,t.createElement)("div",{className:"pt-column"},(0,t.createElement)("section",{className:"pt-card"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u53D1\u73B0\u8BBA\u6587"),(0,t.createElement)("p",{className:"pt-section-desc"},"\u6309\u8BFE\u9898\u76F8\u5173\u3001\u793E\u533A\u70ED\u95E8\u4E0E\u63A2\u7D22\u4E09\u4E2A\u65B9\u5411\u63A8\u8350\uFF0C\u7ED3\u679C\u4F1A\u76F4\u63A5\u663E\u793A\u5728\u4E0B\u65B9\u3002")),Nt("\u7814\u7A76\u63CF\u8FF0 / \u79CD\u5B50\u8BBA\u6587",u,o,"\u5199\u7814\u7A76\u76EE\u6807\u3001\u5173\u952E\u8BCD\uFF1B\u6216\u7C98\u8D34 1\u20133 \u7BC7\u79CD\u5B50\u8BBA\u6587\uFF0C\u6BCF\u884C\u4E00\u6761\uFF08arXiv \u94FE\u63A5\u3001ID \u6216\u5B8C\u6574\u6807\u9898\uFF09",!0),(0,t.createElement)("p",{className:"pt-hint"},"\u666E\u901A\u4E09\u8DEF\u53D1\u73B0\u53EF\u7559\u7A7A\u3002\u627E\u79CD\u5B50\u76F8\u8FD1\u65F6\uFF0C\u5728\u8F93\u5165\u6846\u91CC\u653E 1\u20133 \u7BC7\u8BBA\u6587\uFF0C\u6BCF\u884C\u4E00\u7BC7\u3002"),(0,t.createElement)("div",{className:"pt-ratio"},(0,t.createElement)("div",{className:"pt-ratio-head"},(0,t.createElement)("label",{htmlFor:"pt-mix",className:"pt-field-label"},"\u63A8\u8350\u914D\u6BD4"),(0,t.createElement)("span",{className:"pt-ratio-order"},"\u8BFE\u9898\u76F8\u5173 : \u793E\u533A\u70ED\u95E8 : \u63A2\u7D22")),(0,t.createElement)("div",{className:"pt-ratio-controls"},(0,t.createElement)("select",{id:"pt-mix",className:"pt-select",value:x,onChange:i=>{let l=i.target.value;k(l),l!=="custom"&&m([...Z[l].weights])}},...Object.entries(Z).map(([i,l])=>(0,t.createElement)("option",{key:i,value:i},`${l.label} \xB7 ${l.weights.join(" : ")}`)),(0,t.createElement)("option",{value:"custom"},"\u81EA\u5B9A\u4E49\u914D\u6BD4")),(0,t.createElement)("div",{className:"pt-ratio-legend"},...ge.map((i,l)=>(0,t.createElement)("span",{key:i,className:"pt-legend-item"},(0,t.createElement)("span",{className:`pt-legend-dot${l===0?"":` pt-legend-dot-${l}`}`,"aria-hidden":!0}),`${i} ${ze[l]}`)))),x==="custom"?(0,t.createElement)("div",{className:"pt-weights"},...ge.map((i,l)=>(0,t.createElement)("label",{key:i,className:"pt-weight"},(0,t.createElement)("span",null,i),(0,t.createElement)("input",{className:"pt-input",type:"number",min:0,max:10,value:b[l],onChange:w=>m(b.map((M,_)=>_===l?Number(w.target.value):M))})))):null),(0,t.createElement)("div",{className:"pt-actions"},E("\u4E09\u8DEF\u53D1\u73B0 10 \u7BC7",()=>ct("all"),!0),E("\u79CD\u5B50\u76F8\u8FD1 2 \u7BC7",qe),E("\u53EA\u770B\u8BFE\u9898\u76F8\u5173",()=>ct("topic")),E("\u793E\u533A\u70ED\u95E8",()=>ct("trending")),E("\u610F\u5916\u63A2\u7D22",()=>ct("explore")))),He,We):r===1?dt=(0,t.createElement)("div",{className:"pt-column"},(0,t.createElement)("section",{className:"pt-card"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u6A21\u7CCA\u627E\u56DE"),(0,t.createElement)("p",{className:"pt-section-desc"},"\u7528\u5173\u952E\u8BCD\u6216\u4E00\u53E5\u6A21\u7CCA\u63CF\u8FF0\uFF0C\u53EA\u5728\u6211\u7684\u4E2A\u4EBA\u6587\u732E\u5E93\u91CC\u67E5\u627E\u3002")),(0,t.createElement)("div",{className:"pt-row"},Nt("\u627E\u56DE\u63CF\u8FF0",$,h,"\u4F8B\u5982\u201C\u90A3\u7BC7\u7528\u8FC7\u7A0B\u76D1\u7763\u8BC4\u4F30 agent \u7684\u8BBA\u6587\u201D"),E("\u5728\u4E2A\u4EBA\u6587\u732E\u4E2D\u627E",Ce,!0))),Zt,Ve):dt=(0,t.createElement)("div",{className:"pt-column"},(0,t.createElement)("section",{className:"pt-card"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u7814\u7A76\u8109\u7EDC"),(0,t.createElement)("p",{className:"pt-section-desc"},"\u56F4\u7ED5\u5F53\u524D\u8BFE\u9898\u7684\u7814\u7A76\u95EE\u9898\uFF0C\u67E5\u770B\u5173\u8054\u8BBA\u6587\u3001\u6807\u7B7E\u548C\u9605\u8BFB\u7B14\u8BB0\u3002")),(0,t.createElement)("div",{className:"pt-actions"},E("\u5237\u65B0\u7814\u7A76\u8109\u7EDC",Qt,!0),E("\u5BFC\u51FA Markdown",Le))),Ke,(0,t.createElement)("section",{className:"pt-card"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u7814\u7A76\u95EE\u9898"),(0,t.createElement)("p",{className:"pt-section-desc"},"\u628A\u5C1A\u672A\u89E3\u51B3\u7684\u95EE\u9898\u52A0\u5165\u95EE\u9898\u6846\u67B6\uFF1B\u672A\u89E3\u51B3\u7684\u95EE\u9898\u4E5F\u4F1A\u6210\u4E3A\u4E4B\u540E\u8BBA\u6587\u53D1\u73B0\u7684\u68C0\u7D22\u7EBF\u7D22\u3002")),(0,t.createElement)("div",{className:"pt-row"},Nt("\u65B0\u589E\u672A\u89E3\u51B3\u95EE\u9898",f,y,"\u4F8B\u5982\u201C\u7F3A\u5C11\u53EF\u9760\u7684\u4E2D\u95F4\u8FC7\u7A0B\u8BC4\u4EF7\u6307\u6807\u201D"),E("\u52A0\u5165\u95EE\u9898\u6846\u67B6",Oe,!0)),(0,t.createElement)("div",{className:"pt-actions pt-actions-spaced"},E("\u5217\u51FA\u7814\u7A76\u95EE\u9898",Qt))),lt?(0,t.createElement)("section",{className:"pt-card"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"Markdown \u5BFC\u51FA"),(0,t.createElement)("p",{className:"pt-section-desc"},"\u5BFC\u51FA\u5F53\u524D\u8BFE\u9898\u7684\u6587\u732E\u3001\u72B6\u6001\u3001\u7B14\u8BB0\u3001\u6807\u7B7E\u548C\u7814\u7A76\u95EE\u9898\u3002")),E("\u4E0B\u8F7D Markdown",Be,!0),(0,t.createElement)("textarea",{className:"pt-textarea pt-export",readOnly:!0,value:lt,rows:10})):null),(0,t.createElement)("div",{className:"pt-scroll"},(0,t.createElement)("main",{className:"pt-page"},(0,t.createElement)("style",null,ae),(0,t.createElement)("header",{className:"pt-head"},(0,t.createElement)("div",null,(0,t.createElement)("h1",{className:"pt-title"},"PaperTrail"),(0,t.createElement)("p",{className:"pt-tagline"},"Discover \xB7 Remember \xB7 Connect")),(0,t.createElement)("div",{className:"pt-meta"},(0,t.createElement)("span",{className:"pt-meta-dot"+(Q?" is-busy":""),"aria-hidden":!0}),(0,t.createElement)("span",null,Q?$e||"\u6B63\u5728\u5904\u7406\u2026":"\u672C\u5730\u6587\u732E\u5DE5\u4F5C\u53F0"))),(0,t.createElement)("nav",{className:"pt-tabs","aria-label":"PaperTrail \u5DE5\u4F5C\u533A"},...Da.map((i,l)=>(0,t.createElement)("button",{key:i,type:"button",className:"pt-tab","aria-current":r===l?"page":void 0,onClick:()=>{n(l),F(""),R(""),W(null),wt()}},i))),(0,t.createElement)("div",{className:"pt-stack"},S?null:(0,t.createElement)("section",{className:"pt-card pt-topic"},(0,t.createElement)("div",{className:"pt-section-head"},(0,t.createElement)("h2",{className:"pt-section-title"},"\u5F53\u524D\u8BFE\u9898"),(0,t.createElement)("p",{className:"pt-section-desc"},"\u70B9\u300C\u5207\u6362\u8BFE\u9898\u300D\u53EF\u4EE5\u76F4\u63A5\u4ECE\u5217\u8868\u4E2D\u9009\u62E9\uFF1B\u4E5F\u53EF\u4EE5\u586B\u5199\u540D\u79F0\u540E\u70B9\u300C\u521B\u5EFA\u8BFE\u9898\u300D\u3002")),(0,t.createElement)("div",{className:"pt-row pt-topic-row"},(0,t.createElement)("input",{className:"pt-input",value:s,onChange:i=>Se(i.target.value),placeholder:"\u8F93\u5165\u8BFE\u9898\u540D\uFF0C\u6216\u70B9\u51FB\u300C\u5207\u6362\u8BFE\u9898\u300D","aria-label":"\u5F53\u524D\u8BFE\u9898\u540D\u79F0"}),E(N?"\u6536\u8D77\u8BFE\u9898":"\u5207\u6362\u8BFE\u9898",Te),E("\u521B\u5EFA\u8BFE\u9898",Ae)),N?(0,t.createElement)("div",{className:"pt-topic-picker"},(0,t.createElement)("div",{className:"pt-topic-picker-head"},(0,t.createElement)("span",{className:"pt-field-label"},`\u5168\u90E8\u8BFE\u9898 \xB7 ${v.length}`),(0,t.createElement)("span",{className:"pt-hint"},"\u9009\u62E9\u540E\u7ACB\u5373\u8BBE\u4E3A\u5F53\u524D\u8BFE\u9898")),v.length?(0,t.createElement)("div",{className:"pt-topic-options"},...v.map(i=>(0,t.createElement)("button",{key:i.id,type:"button",className:"pt-topic-option"+(i.id===c?" is-selected":""),onClick:()=>Me(i)},(0,t.createElement)("span",{className:"pt-topic-option-name"},i.name),i.description?(0,t.createElement)("span",{className:"pt-topic-option-desc"},i.description):null,(0,t.createElement)("span",{className:"pt-topic-option-meta"},i.id===c?"\u5F53\u524D\u8BFE\u9898":"\u70B9\u51FB\u8BBE\u4E3A\u5F53\u524D\u8BFE\u9898")))):(0,t.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u8BFE\u9898\u3002\u5148\u5728\u4E0A\u65B9\u8F93\u5165\u540D\u79F0\u5E76\u70B9\u51FB\u300C\u521B\u5EFA\u8BFE\u9898\u300D\u3002")):null),Vt?(0,t.createElement)("div",{className:"pt-notice is-error",role:"alert"},Vt):null,Kt?(0,t.createElement)("div",{className:"pt-notice",role:"status"},Kt):null,S?ee:dt),(0,t.createElement)("p",{className:"pt-foot"},"\u6240\u6709\u64CD\u4F5C\u90FD\u5728\u672C\u9875\u76F4\u63A5\u5B8C\u6210\uFF1B\u6587\u732E\u6570\u636E\u4FDD\u5B58\u5728\u672C\u673A PaperTrail \u6570\u636E\u5E93\u3002")))}function Xa(){return(0,t.createElement)("span",{"aria-hidden":!0},"\u{1F4DA}")}function Ya(){return null}function Ha(e){let a=async r=>{let n=e.sessions.list.getSnapshot(),s=Object.values(n.byId).find(u=>(u.retainedBy.mainView??0)>0);if(!s)throw new Error("\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A\u804A\u5929\u4F1A\u8BDD\uFF0C\u518D\u4F7F\u7528 PaperTrail\u3002");let p=await e.remote.commands.execute(s.id,`/paper-trail ${JSON.stringify(r)}`,[]);if(!p.ok)throw new Error(`PaperTrail \u8C03\u7528\u5931\u8D25\uFF1A${p.error.message}`);if(!p.value)throw new Error("PaperTrail \u5DE5\u4F5C\u53F0\u63A5\u53E3\u5C1A\u672A\u5C31\u7EEA\u3002");let c=p.value.result;if(c.kind!=="success")throw new Error(c.text||"PaperTrail \u64CD\u4F5C\u5931\u8D25\u3002");let d;try{d=JSON.parse(c.text||"")}catch{throw new Error("PaperTrail \u8FD4\u56DE\u4E86\u65E0\u6CD5\u89E3\u6790\u7684\u7ED3\u679C\u3002")}if(!d?.ok)throw new Error(d?.error||"PaperTrail \u64CD\u4F5C\u5931\u8D25\u3002");return d.value};e.slots.inject("main",()=>e.slots.register({name:"main",key:"papertrail",inject:()=>({callUi:a})},Ra)),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:"papertrail",order:35,label:"PaperTrail"},Xa)),e.slots.inject("conversation.chat.commandview",()=>e.slots.register({name:"conversation.chat.commandview",key:"paper-trail"},Ya))};return module.exports}});
