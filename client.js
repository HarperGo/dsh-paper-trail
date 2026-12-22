window.__ModuleLoader__.load({id:'dsh-paper-trail',factory:require=>{var module={exports:{}};var exports=module.exports;var re=Object.defineProperty;var pt=Object.getOwnPropertyDescriptor;var nt=Object.getOwnPropertyNames;var lt=Object.prototype.hasOwnProperty;var ot=(i,s)=>{for(var d in s)re(i,d,{get:s[d],enumerable:!0})},dt=(i,s,d,u)=>{if(s&&typeof s=="object"||typeof s=="function")for(let m of nt(s))!lt.call(i,m)&&m!==d&&re(i,m,{get:()=>s[m],enumerable:!(u=pt(s,m))||u.enumerable});return i};var ct=i=>dt(re({},"__esModule",{value:!0}),i);var $t={};ot($t,{apply:()=>_t,inject:()=>mt,name:()=>ut});module.exports=ct($t);var e=require("react");var qe=`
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
`;var mt=["slots","layout","sessions","remote","remote.commands"],ut="dsh-paper-trail",gt=["\u8BBA\u6587\u53D1\u73B0","\u6211\u7684\u6587\u732E","\u7814\u7A76\u8109\u7EDC"],Se=["\u8BFE\u9898\u76F8\u5173","\u793E\u533A\u70ED\u95E8","\u63A2\u7D22"],T={focused:{label:"\u4E13\u6CE8",weights:[8,1,1]},balanced:{label:"\u5747\u8861",weights:[6,3,1]},explore:{label:"\u63A2\u7D22",weights:[4,3,3]}},k={suggested:"\u5F85\u9009\u62E9",reading:"\u5728\u8BFB",read:"\u5DF2\u8BFB",seed:"\u79CD\u5B50",saved:"\u5DF2\u6536\u85CF",skipped:"\u8DF3\u8FC7"},Te=["reading","read","seed","skipped"],je={topic:"\u8BFE\u9898\u76F8\u5173",trending:"\u793E\u533A\u70ED\u95E8",explore:"\u610F\u5916\u63A2\u7D22"},xt={open:"\u5F85\u89E3\u51B3",in_progress:"\u8FDB\u884C\u4E2D",resolved:"\u5DF2\u89E3\u51B3"},Ee={thought:"\u60F3\u6CD5",question:"\u95EE\u9898",summary:"\u603B\u7ED3",limitation:"\u5C40\u9650"},se={related:"\u76F8\u5173",builds_on:"\u57FA\u4E8E",extends:"\u6269\u5C55",compares:"\u5BF9\u6BD4",applies:"\u5E94\u7528",background:"\u80CC\u666F"},le="dsh-paper-trail.current-topic";function ht(){try{if(typeof localStorage>"u")return null;let i=localStorage.getItem(le);if(!i)return null;let s=JSON.parse(i);return s&&typeof s.id=="string"&&typeof s.name=="string"?s:null}catch{return null}}function Le(i){try{typeof localStorage<"u"&&localStorage.setItem(le,JSON.stringify({id:i.id,name:i.name}))}catch{}}function ft(){try{typeof localStorage<"u"&&localStorage.removeItem(le)}catch{}}function bt(i){let s=i;if(typeof s=="string")try{s=JSON.parse(s)}catch{}return typeof s=="string"?T[s]?{preset:s,weights:[...T[s].weights]}:null:!s||typeof s!="object"?null:s.preset==="custom"&&Array.isArray(s.weights)&&s.weights.length===3?{preset:"custom",weights:s.weights.map(Number)}:T[s.preset]?{preset:s.preset,weights:Array.isArray(s.weights)?s.weights.map(Number):[...T[s.preset].weights]}:null}function D(i){let s=(Array.isArray(i)?i:String(i||"").split(";")).map(d=>String(d).trim()).filter(Boolean);return s.length?s.length>5?`${s.slice(0,5).join("\u3001")} \u7B49`:s.join("\u3001"):"\u4F5C\u8005\u4FE1\u606F\u6682\u65E0"}function pe(i){return i==="huggingface-daily"?"Hugging Face Daily":i==="arxiv"?"arXiv":i||"\u672A\u77E5\u6765\u6E90"}function ne(i){let s=new Date(i);if(Number.isNaN(s.getTime()))return String(i);let d=u=>String(u).padStart(2,"0");return`${s.getFullYear()}-${d(s.getMonth()+1)}-${d(s.getDate())} ${d(s.getHours())}:${d(s.getMinutes())}`}function yt(i){let s=String(i||"").replace(/\s+/g," ").trim();if(!s)return"";let d=s.match(/^.*?[.!?。！？](?:\s|$)/),u=(d?d[0]:s).trim();return u.length>220?`${u.slice(0,217).trimEnd()}\u2026`:u}function wt(i,s){let d=new Map((i||[]).map(o=>[o.id,o])),u=new Map,m=new Set,f=new Set;for(let o of s||[])!d.has(o.from_paper_id)||!d.has(o.to_paper_id)||(f.add(o.from_paper_id),f.add(o.to_paper_id),m.add(o.to_paper_id),u.has(o.from_paper_id)||u.set(o.from_paper_id,[]),u.get(o.from_paper_id).push({id:o.to_paper_id,relation:o.relation}));let c=new Set,y=(o,_,P)=>{c.add(o);let $=d.get(o)?.title||o;if(P.has(o))return{id:o,title:$,relation:_,children:[],loop:!0};let j=new Set(P);return j.add(o),{id:o,title:$,relation:_,children:(u.get(o)||[]).map(A=>y(A.id,A.relation,j))}},N=[];for(let o of f)m.has(o)||N.push(y(o,null,new Set));for(let o of f)c.has(o)||N.push(y(o,null,new Set));return N}function vt({callUi:i}){let s=ht(),[d,u]=(0,e.useState)(0),[m,f]=(0,e.useState)(s?.name??""),[c,y]=(0,e.useState)(s?.id??""),[N,o]=(0,e.useState)(""),[_,P]=(0,e.useState)("balanced"),[$,j]=(0,e.useState)([6,3,1]),[A,Pe]=(0,e.useState)(""),[oe,de]=(0,e.useState)(""),[J,K]=(0,e.useState)([]),[Q,W]=(0,e.useState)(!1),[O,C]=(0,e.useState)(null),[I,E]=(0,e.useState)(null),[X,ce]=(0,e.useState)(null),[b,R]=(0,e.useState)(null),[F,L]=(0,e.useState)(null),[n,z]=(0,e.useState)(null),[me,Y]=(0,e.useState)(""),[ue,Ae]=(0,e.useState)([]),[G,Z]=(0,e.useState)(""),[ge,U]=(0,e.useState)("related"),[Ce,Re]=(0,e.useState)(0),[B,xe]=(0,e.useState)(""),[q,he]=(0,e.useState)(!1),[Fe,fe]=(0,e.useState)(""),[be,w]=(0,e.useState)(""),[ye,x]=(0,e.useState)(""),Me=_==="custom"?$:T[_].weights;(0,e.useEffect)(()=>{if(!c)return;let t=!1;return(async()=>{try{let a=await i({op:"history.latest",topic_id:c});if(t)return;a?.run?.result&&(C(a.run.result),ee())}catch{}})(),()=>{t=!0}},[c]),(0,e.useEffect)(()=>{if(!c){L(null);return}let t=!1;return L(null),(async()=>{try{let a=await i({op:"history.list",topic_id:c});t||L(a.runs||[])}catch(a){t||(L([]),w(a?.message||String(a)))}})(),()=>{t=!0}},[c]),(0,e.useEffect)(()=>{if(d!==1||!c)return;let t=!1;return(async()=>{try{let a=await i({op:"library",topic_id:c});t||E(a)}catch(a){t||w(a?.message||String(a))}})(),()=>{t=!0}},[d,c]);async function h(t,a){if(!q){he(!0),fe(t),w(""),x("");try{await a()}catch(r){w(r?.message||String(r))}finally{he(!1),fe("")}}}function we(){C(null),E(null),ce(null),R(null),L(null),xe("")}function ve(t,a=!0){let r=t.id===c;if(f(t.name),y(t.id),W(!1),r||we(),Le({id:t.id,name:t.name}),a){let l=bt(t.interests);l&&(P(l.preset),j([...l.weights]))}}function De(t){ve(t),w(""),x(`\u5DF2\u9009\u62E9\u5F53\u524D\u8BFE\u9898\u300C${t.name}\u300D\u3002`)}function Oe(t){f(t),y(""),ft(),we()}function ee(){typeof document>"u"||typeof requestAnimationFrame>"u"||requestAnimationFrame(()=>requestAnimationFrame(()=>{let t=document.querySelector(".pt-results");t&&t.scrollIntoView({block:"start"})}))}function te(){typeof document>"u"||typeof requestAnimationFrame>"u"||requestAnimationFrame(()=>{let t=document.querySelector(".pt-scroll");t&&(t.scrollTop=0)})}function Ie(){if(!q){if(Q){W(!1);return}h("\u6B63\u5728\u8BFB\u53D6\u8BFE\u9898\u2026",async()=>{let t=await i({op:"topics.list"});K(t.topics||[]),W(!0)})}}function Be(){let t=m.trim();if(!t){w("\u8BF7\u5148\u586B\u5199\u8BFE\u9898\u540D\u79F0\uFF0C\u518D\u70B9\u51FB\u300C\u521B\u5EFA\u8BFE\u9898\u300D\u3002");return}h("\u6B63\u5728\u521B\u5EFA\u8BFE\u9898\u2026",async()=>{let a=await i({op:"topic.create",name:t,description:N.trim()});K(r=>[...r.filter(l=>l.id!==a.id),a]),ve(a,!1),x(`\u5DF2\u521B\u5EFA\u8BFE\u9898\u300C${a.name}\u300D\uFF0C\u73B0\u5728\u5B83\u662F\u5F53\u524D\u8BFE\u9898\u3002`)})}async function v(){if(c)return{id:c,name:m};let t=m.trim();if(!t)throw new Error("\u8BF7\u5148\u5728\u9875\u9762\u9876\u90E8\u9009\u62E9\u6216\u586B\u5199\u5F53\u524D\u8BFE\u9898\u3002");let a=await i({op:"topics.list"}),r=(a.topics||[]).find(l=>l.name===t);if(!r)throw new Error(`\u6CA1\u6709\u540D\u4E3A\u300C${t}\u300D\u7684\u8BFE\u9898\u3002\u8BF7\u70B9\u300C\u5207\u6362\u8BFE\u9898\u300D\u9009\u62E9\uFF0C\u6216\u70B9\u300C\u521B\u5EFA\u8BFE\u9898\u300D\u3002`);return K(a.topics||[]),f(r.name),y(r.id),Le({id:r.id,name:r.name}),{id:r.id,name:r.name}}function V(t){h("\u6B63\u5728\u83B7\u53D6\u8BBA\u6587\u63A8\u8350\u2026",async()=>{let a=await v(),r=await i({op:"discover",topic_id:a.id,mode:t,limit:10,mix:_,..._==="custom"?{weights:$}:{},...N.trim()?{query:N.trim()}:{}});C(r),u(0);let l=r.groups.reduce((p,S)=>p+(S.papers?.length||0),0);try{let p=await i({op:"history.list",topic_id:a.id});L(p.runs||[])}catch{}x(`\u5DF2\u5237\u65B0\uFF1A\u672C\u6B21\u8FD4\u56DE ${l} \u7BC7\u8BBA\u6587\u3002`),ee()})}function ae(t,a){C(r=>r&&{...r,groups:r.groups.map(l=>({...l,papers:(l.papers||[]).map(p=>p.id===t?{...p,status:a,already_in_library:!0}:p)}))}),E(r=>r&&{...r,papers:r.papers.map(l=>l.id===t?{...l,status:a}:l)})}function Ve(t,a){h(`\u6B63\u5728\u6807\u8BB0\u4E3A${k[a]||a}\u2026`,async()=>{let r=await v();await i({op:"feedback",topic_id:r.id,paper_id:t.id,status:a,reason:t.reason||""}),ae(t.id,a),x(`\u5DF2\u5C06\u300C${t.title}\u300D\u6807\u8BB0\u4E3A${k[a]||a}\u3002`)})}function M(t){!t||q||h("\u6B63\u5728\u6253\u5F00\u8BBA\u6587\u2026",async()=>{let a=await v(),r=await i({op:"paper.detail",topic_id:a.id,paper_id:t.id});if(!r)throw new Error("\u672A\u627E\u5230\u8FD9\u7BC7\u8BBA\u6587\u3002");let l=await i({op:"library",topic_id:a.id});z(r),Y(""),Ae(l.papers.filter(p=>p.id!==r.id)),Z(""),U("related"),Re(d),te()})}function He(){z(null),u(Ce),te()}function Je(){if(!n)return;let t=me.trim();if(!t){w("\u8BF7\u5148\u5199\u4E0B\u4E00\u53E5\u8BDD\u6536\u83B7\u8BB0\u5F55\u3002");return}h("\u6B63\u5728\u4FDD\u5B58\u6536\u83B7\u8BB0\u5F55\u2026",async()=>{let a=await v();await i({op:"note",topic_id:a.id,paper_id:n.id,body:t}),Y("");let r=await i({op:"paper.detail",topic_id:a.id,paper_id:n.id});z(r);let l=await i({op:"library",topic_id:a.id});E(l),ae(n.id,"read"),x("\u5DF2\u4FDD\u5B58\u5230\u300C\u6211\u7684\u6587\u732E\u300D\uFF0C\u5E76\u6807\u8BB0\u4E3A\u5DF2\u8BFB\u3002")})}function Ke(t){n&&h(`\u6B63\u5728\u6807\u8BB0\u4E3A${k[t]||t}\u2026`,async()=>{let a=await v();await i({op:"feedback",topic_id:a.id,paper_id:n.id,status:t,reason:n.reason||""});let r=await i({op:"paper.detail",topic_id:a.id,paper_id:n.id});z(r);let l=await i({op:"library",topic_id:a.id});E(l),ae(n.id,t),x(`\u5DF2\u5C06\u300C${n.title}\u300D\u6807\u8BB0\u4E3A${k[t]||t}\u3002`)})}function Qe(){if(n){if(!G){w("\u8BF7\u9009\u62E9\u8981\u5173\u8054\u7684\u5DF2\u6709\u6587\u732E\u3002");return}h("\u6B63\u5728\u5EFA\u7ACB\u6587\u732E\u5173\u8054\u2026",async()=>{let t=await v();await i({op:"relation.create",topic_id:t.id,from_paper_id:G,to_paper_id:n.id,relation:ge});let a=await i({op:"paper.detail",topic_id:t.id,paper_id:n.id});if(z(a),Z(""),U("related"),b){let r=await i({op:"map",topic_id:t.id});R(r)}x("\u5DF2\u52A0\u5165\u6587\u732E\u5173\u8054\u3002")})}}function We(t){n&&h("\u6B63\u5728\u79FB\u9664\u6587\u732E\u5173\u8054\u2026",async()=>{let a=await v();await i({op:"relation.delete",topic_id:a.id,from_paper_id:t.from_paper_id,to_paper_id:t.to_paper_id});let r=await i({op:"paper.detail",topic_id:a.id,paper_id:n.id});if(z(r),b){let l=await i({op:"map",topic_id:a.id});R(l)}x("\u5DF2\u79FB\u9664\u6587\u732E\u5173\u8054\u3002")})}function zt(){h("\u6B63\u5728\u8BFB\u53D6\u6587\u732E\u5E93\u2026",async()=>{let t=await v(),a=await i({op:"library",topic_id:t.id});E(a),x(`\u5F53\u524D\u8BFE\u9898\u300C${t.name}\u300D\u6709 ${a.papers.length} \u7BC7\u6587\u732E\u3002`)})}function Xe(){let t=A.trim();if(!t){w("\u8BF7\u8F93\u5165\u4E00\u53E5\u6A21\u7CCA\u63CF\u8FF0\u6216\u5173\u952E\u8BCD\u3002");return}h("\u6B63\u5728\u68C0\u7D22\u4E2A\u4EBA\u6587\u732E\u2026",async()=>{let a=await i({op:"recall",query:t,limit:5});ce(a),x(a.matches.length?`\u627E\u5230 ${a.matches.length} \u7BC7\u5019\u9009\u3002`:"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u6587\u732E\uFF0C\u53EF\u4EE5\u6362\u4E00\u79CD\u8BF4\u6CD5\u518D\u8BD5\u3002")})}function Ne(){h("\u6B63\u5728\u5237\u65B0\u7814\u7A76\u8109\u7EDC\u2026",async()=>{let t=await v(),a=await i({op:"map",topic_id:t.id});R(a),x(`\u5DF2\u5237\u65B0\u7814\u7A76\u8109\u7EDC\uFF1A${a.questions.length} \u4E2A\u95EE\u9898\uFF0C${a.papers.length} \u7BC7\u6587\u732E\u3002`)})}function Ye(){let t=oe.trim();if(!t){w("\u8BF7\u5148\u5199\u4E0B\u8981\u52A0\u5165\u7684\u95EE\u9898\u3002");return}h("\u6B63\u5728\u52A0\u5165\u7814\u7A76\u95EE\u9898\u2026",async()=>{let a=await v();await i({op:"question.create",topic_id:a.id,title:t}),de("");let r=await i({op:"map",topic_id:a.id});R(r),x(`\u5DF2\u52A0\u5165\u7814\u7A76\u95EE\u9898\u300C${t}\u300D\u3002`)})}function Ge(){h("\u6B63\u5728\u751F\u6210 Markdown\u2026",async()=>{let t=await v(),a=await i({op:"library",topic_id:t.id,export_markdown:!0});xe(a.markdown||""),x("Markdown \u5DF2\u751F\u6210\uFF0C\u53EF\u5728\u4E0B\u65B9\u67E5\u770B\u548C\u4E0B\u8F7D\u3002")})}function Ze(){if(B)try{let t=new Blob([B],{type:"text/markdown;charset=utf-8"}),a=URL.createObjectURL(t),r=document.createElement("a");r.href=a,r.download=`${(m.trim()||"papertrail").replace(/[\\/:*?"<>|]/g,"_")}.md`,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(a),2e3)}catch(t){w(t?.message||String(t))}}function Ue(t){h("\u6B63\u5728\u8BFB\u53D6\u63A8\u8350\u8BE6\u60C5\u2026",async()=>{let a=await i({op:"history.get",id:t});if(!a.run)throw new Error("\u672A\u627E\u5230\u8FD9\u6761\u63A8\u8350\u8BB0\u5F55\u3002");C(a.run.result),u(0),x(`\u6B63\u5728\u67E5\u770B ${ne(a.run.created_at)} \u7684\u63A8\u8350\u8BB0\u5F55\u3002`),ee()})}let g=(t,a,r=!1,l=!1,p="")=>(0,e.createElement)("button",{type:"button",disabled:q,className:`pt-btn${r?" pt-btn-primary":""}${l?" pt-btn-sm":""}${p?` ${p}`:""}`,onClick:a},t),ie=(t,a,r,l,p=!1)=>(0,e.createElement)("label",{className:"pt-field"},(0,e.createElement)("span",{className:"pt-field-label"},t),p?(0,e.createElement)("textarea",{className:"pt-textarea",value:a,onChange:S=>r(S.target.value),placeholder:l,rows:3}):(0,e.createElement)("input",{className:"pt-input",value:a,onChange:S=>r(S.target.value),placeholder:l})),et=t=>(0,e.createElement)("article",{className:"pt-paper",key:t.id},(0,e.createElement)("div",{className:"pt-paper-top"},(0,e.createElement)("button",{type:"button",className:"pt-paper-title pt-title-button",onClick:()=>M(t)},t.title),(0,e.createElement)("span",{className:"pt-paper-meta"},[t.year,pe(t.source)].filter(Boolean).join(" \xB7 "))),(0,e.createElement)("p",{className:"pt-paper-authors"},D(t.authors)),(0,e.createElement)("p",{className:"pt-paper-reason"},(0,e.createElement)("span",{className:"pt-paper-label"},"\u63A8\u8350\u539F\u56E0"),t.reason||"\u76F8\u5173\u63A8\u8350"),(0,e.createElement)("p",{className:"pt-paper-diff"},(0,e.createElement)("span",{className:"pt-paper-label"},"\u4E2A\u4EBA\u8BB0\u5F55"),t.already_in_library?`\u5DF2\u5728\u5F53\u524D\u8BFE\u9898\uFF1A${k[t.status]||t.status}${t.note_count?` \xB7 ${t.note_count} \u6761\u7B14\u8BB0`:""}`:"\u5C1A\u672A\u52A0\u5165\u4E2A\u4EBA\u6587\u732E\u5E93\uFF0C\u8FD9\u662F\u65B0\u53D1\u73B0"),(0,e.createElement)("div",{className:"pt-paper-actions"},(0,e.createElement)("span",{className:"pt-paper-action-label"},"\u6807\u8BB0\u4E3A"),...Te.map(a=>(0,e.createElement)("button",{key:a,type:"button",disabled:q,className:`pt-btn pt-btn-sm${t.status===a?" is-current":""}`,onClick:()=>Ve(t,a)},k[a])),g("\u9605\u8BFB\u4E0E\u7B14\u8BB0",()=>M(t),!1,!0),(0,e.createElement)("a",{className:"pt-paper-open",href:t.url||void 0,target:"_blank",rel:"noreferrer"},"\u6253\u5F00\u539F\u6587"))),tt=O?(0,e.createElement)("section",{className:"pt-card pt-results"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u53D1\u73B0\u7ED3\u679C"),(0,e.createElement)("p",{className:"pt-section-desc"},`${O.topic} \xB7 ${O.groups.reduce((t,a)=>t+(a.papers?.length||0),0)} \u7BC7\u8BBA\u6587`)),...O.groups.map(t=>(0,e.createElement)("section",{className:"pt-result-group",key:t.source},(0,e.createElement)("div",{className:"pt-result-group-head"},(0,e.createElement)("h3",{className:"pt-result-group-title"},je[t.source]||t.source),(0,e.createElement)("span",{className:"pt-count"},`${t.count} \u7BC7`)),t.error?(0,e.createElement)("div",{className:"pt-notice is-error"},t.error):null,!t.error&&!(t.papers||[]).length?(0,e.createElement)("p",{className:"pt-hint"},"\u8FD9\u4E2A\u6765\u6E90\u672C\u6B21\u6CA1\u6709\u8FD4\u56DE\u8BBA\u6587\u3002"):null,...(t.papers||[]).map(et))),(0,e.createElement)("p",{className:"pt-hint"},"\u300C\u63A8\u8350\u539F\u56E0\u300D\u6765\u81EA\u5F53\u524D\u6765\u6E90\u4E0E\u8BFE\u9898\u8BBE\u5B9A\uFF1B\u9605\u8BFB\u72B6\u6001\u4F1A\u76F4\u63A5\u5199\u56DE\u5F53\u524D\u8BFE\u9898\u3002")):(0,e.createElement)("div",{className:"pt-empty"},"\u70B9\u51FB\u4E0A\u65B9\u4EFB\u4E00\u53D1\u73B0\u6309\u94AE\u540E\uFF0C\u8BBA\u6587\u63A8\u8350\u4F1A\u76F4\u63A5\u663E\u793A\u5728\u8FD9\u91CC\u3002"),at=I?(0,e.createElement)("section",{className:"pt-card"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u5F53\u524D\u8BFE\u9898\u6587\u732E"),(0,e.createElement)("p",{className:"pt-section-desc"},`\u5171 ${I.papers.length} \u7BC7\u3002\u70B9\u51FB\u8BBA\u6587\u6807\u9898\u6216\u300C\u9605\u8BFB\u4E0E\u7B14\u8BB0\u300D\u8FDB\u5165\u9605\u8BFB\u9875\u3002`)),I.papers.length?(0,e.createElement)("div",{className:"pt-library-list"},...I.papers.map(t=>(0,e.createElement)("article",{className:"pt-library-row",key:t.id},(0,e.createElement)("div",{className:"pt-library-main"},(0,e.createElement)("button",{type:"button",className:"pt-library-title pt-title-button",onClick:()=>M(t)},t.title),(0,e.createElement)("p",{className:"pt-library-meta"},[D(t.authors),t.year||"\u2014"].join(" \xB7 ")),(0,e.createElement)("div",{className:"pt-library-tags"},...(t.tags||[]).map(a=>(0,e.createElement)("span",{className:"pt-tag",key:a},a)),(0,e.createElement)("span",{className:"pt-library-notes"},`${t.note_count||0} \u6761\u7B14\u8BB0`))),(0,e.createElement)("div",{className:"pt-library-side"},(0,e.createElement)("span",{className:"pt-chip"},k[t.status]||t.status),g("\u9605\u8BFB\u4E0E\u7B14\u8BB0",()=>M(t),!1,!0))))):(0,e.createElement)("p",{className:"pt-hint"},"\u5F53\u524D\u8BFE\u9898\u8FD8\u6CA1\u6709\u6587\u732E\u3002")):null,ke=null;if(X){let t=X.matches.map(a=>(0,e.createElement)("article",{className:"pt-library-row",key:a.id},(0,e.createElement)("div",{className:"pt-library-main"},(0,e.createElement)("a",{className:"pt-library-title",href:a.url||void 0,target:"_blank",rel:"noreferrer"},a.title),(0,e.createElement)("p",{className:"pt-library-meta"},[D(a.authors),a.year||"\u2014",pe(a.source)].join(" \xB7 ")),a.note?(0,e.createElement)("p",{className:"pt-recall-note"},(0,e.createElement)("span",{className:"pt-paper-label"},"\u7B14\u8BB0"),a.note):null,a.quote?(0,e.createElement)("blockquote",{className:"pt-recall-quote"},a.quote):null)));ke=(0,e.createElement)("section",{className:"pt-card"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u627E\u56DE\u7ED3\u679C"),(0,e.createElement)("p",{className:"pt-section-desc"},"\u6309\u5173\u952E\u8BCD\u4E0E\u4E09\u5B57\u8BCD\u7247\u6BB5\u5339\u914D\uFF0C\u672A\u4F7F\u7528\u5411\u91CF\u8BED\u4E49\u68C0\u7D22\u3002")),X.matches.length?(0,e.createElement)("div",{className:"pt-library-list"},...t):(0,e.createElement)("p",{className:"pt-hint"},"\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u6587\u732E\u3002"))}let _e=b?wt(b.papers,b.relations):[],$e=(t,a)=>{let r=b?.papers?.find(l=>l.id===t.id)||{id:t.id,title:t.title};return(0,e.createElement)("li",{className:"pt-tree-node",key:a},(0,e.createElement)("div",{className:"pt-tree-row"},t.relation?(0,e.createElement)("span",{className:"pt-relation-tag"},se[t.relation]||t.relation):null,(0,e.createElement)("button",{type:"button",className:"pt-tree-title pt-title-button",onClick:()=>M(r)},t.title),t.loop?(0,e.createElement)("span",{className:"pt-hint"},"\uFF08\u5FAA\u73AF\u5173\u8054\uFF09"):null),t.children.length?(0,e.createElement)("ul",{className:"pt-tree-children"},...t.children.map((l,p)=>$e(l,`${a}/${p}`))):null)},it=b?(0,e.createElement)("section",{className:"pt-card"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u7814\u7A76\u8109\u7EDC"),(0,e.createElement)("p",{className:"pt-section-desc"},`${b.topic.name} \xB7 ${b.questions.length} \u4E2A\u7814\u7A76\u95EE\u9898`)),(0,e.createElement)("div",{className:"pt-relation-tree-block"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h3",{className:"pt-result-group-title"},"\u8BBA\u6587\u5173\u7CFB\u6811"),(0,e.createElement)("p",{className:"pt-section-desc"},"\u6309\u300C\u5DF2\u6709\u6587\u732E \u2192 \u540E\u7EED\u6587\u732E\u300D\u663E\u793A\u9605\u8BFB\u65F6\u5EFA\u7ACB\u7684\u5173\u8054\u3002")),_e.length?(0,e.createElement)("ul",{className:"pt-tree-root"},..._e.map((t,a)=>$e(t,String(a)))):(0,e.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u8BBA\u6587\u5173\u8054\u3002\u6253\u5F00\u8BBA\u6587\u9605\u8BFB\u9875\uFF0C\u53EF\u4EE5\u628A\u8FD9\u7BC7\u8BBA\u6587\u548C\u5DF2\u6709\u6587\u732E\u5173\u8054\u8D77\u6765\u3002")),(0,e.createElement)("hr",{className:"pt-divider"}),b.questions.length?(0,e.createElement)("div",{className:"pt-question-list"},...b.questions.map(t=>(0,e.createElement)("article",{className:"pt-question",key:t.id},(0,e.createElement)("div",{className:"pt-question-head"},(0,e.createElement)("h3",{className:"pt-question-title"},t.title),(0,e.createElement)("span",{className:"pt-chip"},xt[t.status]||t.status)),t.detail?(0,e.createElement)("p",{className:"pt-question-detail"},t.detail):null,t.papers.length?(0,e.createElement)("div",{className:"pt-question-links"},...t.papers.map(a=>(0,e.createElement)("a",{key:a.id,href:a.url||void 0,target:"_blank",rel:"noreferrer"},`${a.title} \xB7 ${a.relation||"evidence"}`))):(0,e.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u5173\u8054\u8BBA\u6587\u3002")))):(0,e.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u7814\u7A76\u95EE\u9898\u3002\u53EF\u5728\u4E0B\u65B9\u6DFB\u52A0\u3002"),b.papers.length?(0,e.createElement)("div",{className:"pt-map-papers"},(0,e.createElement)("div",{className:"pt-section-head pt-map-papers-head"},(0,e.createElement)("h3",{className:"pt-result-group-title"},"\u6587\u732E\u4E0E\u7B14\u8BB0")),...b.papers.map(t=>(0,e.createElement)("article",{className:"pt-map-paper",key:t.id},(0,e.createElement)("div",{className:"pt-map-paper-head"},(0,e.createElement)("a",{className:"pt-library-title",href:t.url||void 0,target:"_blank",rel:"noreferrer"},t.title),(0,e.createElement)("span",{className:"pt-chip"},k[t.status]||t.status)),(0,e.createElement)("p",{className:"pt-library-meta"},[D(t.authors),t.year||"\u2014"].join(" \xB7 ")),(0,e.createElement)("div",{className:"pt-library-tags"},...(t.tags||[]).map(a=>(0,e.createElement)("span",{className:"pt-tag",key:a},a))),t.notes.length?(0,e.createElement)("ul",{className:"pt-note-list"},...t.notes.map(a=>(0,e.createElement)("li",{key:a.id},(0,e.createElement)("span",{className:"pt-note-kind"},Ee[a.kind]||a.kind),a.body))):null))):(0,e.createElement)("p",{className:"pt-hint"},"\u5F53\u524D\u8BFE\u9898\u8FD8\u6CA1\u6709\u6587\u732E\u7B14\u8BB0\u3002")):null,rt=F&&F.length?(0,e.createElement)("div",{className:"pt-history-list"},...F.map(t=>(0,e.createElement)("article",{className:"pt-history-row",key:t.id},(0,e.createElement)("div",{className:"pt-history-main"},(0,e.createElement)("div",{className:"pt-history-start"},(0,e.createElement)("span",{className:"pt-history-time"},ne(t.created_at)),t.reconstructed?(0,e.createElement)("span",{className:"pt-chip"},"\u4ECE\u672C\u5730\u5386\u53F2\u6062\u590D"):null),(0,e.createElement)("p",{className:"pt-history-summary"},`${t.total} \u7BC7 \xB7 ${t.groups.map(a=>`${je[a.source]||a.source} ${a.count}`).join(" / ")}`),t.query?(0,e.createElement)("p",{className:"pt-hint"},`\u7814\u7A76\u63CF\u8FF0\uFF1A${t.query}`):null),g("\u67E5\u770B\u5168\u90E8",()=>Ue(t.id),!1,!0)))):null,st=(0,e.createElement)("section",{className:"pt-card"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u63A8\u8350\u5386\u53F2"),(0,e.createElement)("p",{className:"pt-section-desc"},m.trim()?`\u5F53\u524D\u8BFE\u9898\u300C${m.trim()}\u300D\u7684\u6BCF\u6B21\u63A8\u8350\u3002\u70B9\u300C\u67E5\u770B\u5168\u90E8\u300D\u53EF\u67E5\u770B\u90A3\u4E00\u6B21\u7684\u5B8C\u6574\u7ED3\u679C\u3002`:"\u8BF7\u5148\u9009\u62E9\u5F53\u524D\u8BFE\u9898\u3002")),c?F===null?(0,e.createElement)("p",{className:"pt-hint"},"\u6B63\u5728\u8BFB\u53D6\u63A8\u8350\u5386\u53F2\u2026"):F.length===0?(0,e.createElement)("p",{className:"pt-hint"},"\u5F53\u524D\u8BFE\u9898\u8FD8\u6CA1\u6709\u63A8\u8350\u5386\u53F2\u3002"):rt:(0,e.createElement)("p",{className:"pt-hint"},"\u5148\u5728\u9876\u90E8\u9009\u62E9\u6216\u521B\u5EFA\u8BFE\u9898\u3002")),ze=null;if(n){let t=yt(n.abstract)||n.reason||"\u6682\u65E0\u6458\u8981\u3002",a=n.notes.map(p=>(0,e.createElement)("article",{className:"pt-reader-note",key:p.id},(0,e.createElement)("div",{className:"pt-reader-note-head"},(0,e.createElement)("span",{className:"pt-note-kind"},Ee[p.kind]||p.kind),(0,e.createElement)("span",{className:"pt-hint"},ne(p.created_at))),(0,e.createElement)("p",{className:"pt-reader-note-body"},p.body),p.quote?(0,e.createElement)("blockquote",{className:"pt-recall-quote"},p.quote):null,p.page?(0,e.createElement)("p",{className:"pt-hint"},`p. ${p.page}`):null)),r=n.relations.map(p=>(0,e.createElement)("div",{className:"pt-reader-relation",key:`${p.from_paper_id}->${p.to_paper_id}`},(0,e.createElement)("div",{className:"pt-reader-relation-text"},(0,e.createElement)("span",{className:"pt-relation-tag"},se[p.relation]||p.relation),(0,e.createElement)("span",null,`${p.from_title} \u2192 ${p.to_title}`)),g("\u79FB\u9664",()=>We(p),!1,!0))),l=ue.map(p=>(0,e.createElement)("option",{key:p.id,value:p.id},`${p.title}${p.year?` \xB7 ${p.year}`:""}`));ze=(0,e.createElement)("div",{className:"pt-column"},(0,e.createElement)("div",{className:"pt-reader-topbar"},g("\u2190 \u8FD4\u56DE",He,!1,!0),(0,e.createElement)("span",{className:"pt-hint"},m.trim()?`\u5F53\u524D\u8BFE\u9898\uFF1A${m.trim()}`:"")),(0,e.createElement)("article",{className:"pt-card pt-reader-card"},(0,e.createElement)("div",{className:"pt-reader-kicker"},"\u8BBA\u6587\u9605\u8BFB"),(0,e.createElement)("h1",{className:"pt-reader-title"},n.title),(0,e.createElement)("p",{className:"pt-reader-meta"},[D(n.authors),n.year||"\u2014",pe(n.source)].join(" \xB7 ")),(0,e.createElement)("div",{className:"pt-reader-tools"},(0,e.createElement)("span",{className:"pt-chip"},k[n.status]||n.status),(0,e.createElement)("a",{className:"pt-paper-open",href:n.url||void 0,target:"_blank",rel:"noreferrer"},"\u6253\u5F00\u539F\u6587")),n.reason?(0,e.createElement)("p",{className:"pt-hint"},`\u63A8\u8350\u539F\u56E0\uFF1A${n.reason}`):null,(0,e.createElement)("div",{className:"pt-reader-section"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u4E00\u53E5\u8BDD\u7B80\u4ECB"),(0,e.createElement)("p",{className:"pt-reader-intro"},t),n.abstract?(0,e.createElement)("details",{className:"pt-reader-abstract"},(0,e.createElement)("summary",null,"\u67E5\u770B\u5B8C\u6574\u6458\u8981"),(0,e.createElement)("p",null,n.abstract)):null),(0,e.createElement)("div",{className:"pt-reader-section"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u9605\u8BFB\u72B6\u6001"),(0,e.createElement)("div",{className:"pt-actions"},...Te.map(p=>g(k[p],()=>Ke(p),n.status===p,!0)))),(0,e.createElement)("div",{className:"pt-reader-section"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u6211\u7684\u6536\u83B7\u8BB0\u5F55"),(0,e.createElement)("textarea",{className:"pt-textarea",value:me,onChange:p=>Y(p.target.value),rows:4,placeholder:"\u5199\u4E0B\u4F60\u6700\u60F3\u4FDD\u7559\u7684\u4E00\u53E5\u8BDD\u3001\u4E00\u4E2A\u6536\u83B7\u6216\u4E00\u4E2A\u7591\u95EE\u2026"}),(0,e.createElement)("div",{className:"pt-actions"},g("\u4FDD\u5B58\u5230\u6211\u7684\u6587\u732E",Je,!0)),(0,e.createElement)("p",{className:"pt-hint"},"\u4FDD\u5B58\u540E\u4F1A\u81EA\u52A8\u628A\u8FD9\u7BC7\u6807\u8BB0\u4E3A\u300C\u5DF2\u8BFB\u300D\uFF0C\u5E76\u51FA\u73B0\u5728\u300C\u6211\u7684\u6587\u732E\u300D\u4E2D\u3002"),n.notes.length?(0,e.createElement)("div",{className:"pt-reader-notes"},...a):(0,e.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u4FDD\u5B58\u7684\u6536\u83B7\u8BB0\u5F55\u3002")),(0,e.createElement)("div",{className:"pt-reader-section"},(0,e.createElement)("h2",{className:"pt-section-title"},`\u4E0E\u5DF2\u6709\u6587\u732E\u7684\u5173\u8054\uFF08${n.relations.length}\uFF09`),(0,e.createElement)("p",{className:"pt-hint"},"\u9009\u4E00\u7BC7\u4E4B\u524D\u8BFB\u8FC7\u7684\u6587\u732E\uFF0C\u6807\u51FA\u5B83\u548C\u672C\u6587\u7684\u5173\u7CFB\uFF1B\u7814\u7A76\u8109\u7EDC\u4F1A\u628A\u5B83\u4EEC\u663E\u793A\u4E3A\u5173\u7CFB\u6811\u3002"),n.relations.length?(0,e.createElement)("div",{className:"pt-reader-relations"},...r):(0,e.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u5173\u8054\u7684\u6587\u732E\u3002"),ue.length?(0,e.createElement)("div",{className:"pt-row"},(0,e.createElement)("label",{className:"pt-field"},(0,e.createElement)("span",{className:"pt-field-label"},"\u5173\u8054\u5DF2\u6709\u6587\u732E"),(0,e.createElement)("select",{className:"pt-select",value:G,"aria-label":"\u5173\u8054\u5DF2\u6709\u6587\u732E",onChange:p=>Z(p.target.value)},(0,e.createElement)("option",{value:""},"\u9009\u62E9\u4E00\u7BC7\u5DF2\u6709\u6587\u732E\u2026"),...l)),(0,e.createElement)("label",{className:"pt-field"},(0,e.createElement)("span",{className:"pt-field-label"},"\u5173\u7CFB"),(0,e.createElement)("select",{className:"pt-select",value:ge,"aria-label":"\u6587\u732E\u5173\u7CFB",onChange:p=>U(p.target.value)},...Object.entries(se).map(([p,S])=>(0,e.createElement)("option",{key:p,value:p},S)))),g("\u52A0\u5165\u5173\u7CFB",Qe)):(0,e.createElement)("p",{className:"pt-hint"},"\u5F53\u524D\u8BFE\u9898\u6CA1\u6709\u5176\u4ED6\u6587\u732E\u53EF\u4F9B\u5173\u8054\u3002"))))}let H;return d===0?H=(0,e.createElement)("div",{className:"pt-column"},(0,e.createElement)("section",{className:"pt-card"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u53D1\u73B0\u8BBA\u6587"),(0,e.createElement)("p",{className:"pt-section-desc"},"\u6309\u8BFE\u9898\u76F8\u5173\u3001\u793E\u533A\u70ED\u95E8\u4E0E\u63A2\u7D22\u4E09\u4E2A\u65B9\u5411\u63A8\u8350\uFF0C\u7ED3\u679C\u4F1A\u76F4\u63A5\u663E\u793A\u5728\u4E0B\u65B9\u3002")),ie("\u7814\u7A76\u63CF\u8FF0\u6216\u79CD\u5B50\u8BBA\u6587",N,o,"\u5199\u7814\u7A76\u76EE\u6807\u3001\u5173\u952E\u8BCD\uFF0C\u6216\u7C98\u8D34\u8BBA\u6587\u6807\u9898 / arXiv ID",!0),(0,e.createElement)("p",{className:"pt-hint"},"\u53EF\u7559\u7A7A\uFF0C\u76F4\u63A5\u6309\u5F53\u524D\u8BFE\u9898\u7684\u8BBE\u5B9A\u8FDB\u884C\u53D1\u73B0\u3002"),(0,e.createElement)("div",{className:"pt-ratio"},(0,e.createElement)("div",{className:"pt-ratio-head"},(0,e.createElement)("label",{htmlFor:"pt-mix",className:"pt-field-label"},"\u63A8\u8350\u914D\u6BD4"),(0,e.createElement)("span",{className:"pt-ratio-order"},"\u8BFE\u9898\u76F8\u5173 : \u793E\u533A\u70ED\u95E8 : \u63A2\u7D22")),(0,e.createElement)("div",{className:"pt-ratio-controls"},(0,e.createElement)("select",{id:"pt-mix",className:"pt-select",value:_,onChange:t=>{let a=t.target.value;P(a),a!=="custom"&&j([...T[a].weights])}},...Object.entries(T).map(([t,a])=>(0,e.createElement)("option",{key:t,value:t},`${a.label} \xB7 ${a.weights.join(" : ")}`)),(0,e.createElement)("option",{value:"custom"},"\u81EA\u5B9A\u4E49\u914D\u6BD4")),(0,e.createElement)("div",{className:"pt-ratio-legend"},...Se.map((t,a)=>(0,e.createElement)("span",{key:t,className:"pt-legend-item"},(0,e.createElement)("span",{className:`pt-legend-dot${a===0?"":` pt-legend-dot-${a}`}`,"aria-hidden":!0}),`${t} ${Me[a]}`)))),_==="custom"?(0,e.createElement)("div",{className:"pt-weights"},...Se.map((t,a)=>(0,e.createElement)("label",{key:t,className:"pt-weight"},(0,e.createElement)("span",null,t),(0,e.createElement)("input",{className:"pt-input",type:"number",min:0,max:10,value:$[a],onChange:r=>j($.map((l,p)=>p===a?Number(r.target.value):l))})))):null),(0,e.createElement)("div",{className:"pt-actions"},g("\u4E09\u8DEF\u53D1\u73B0 10 \u7BC7",()=>V("all"),!0),g("\u53EA\u770B\u8BFE\u9898\u76F8\u5173",()=>V("topic")),g("\u793E\u533A\u70ED\u95E8",()=>V("trending")),g("\u610F\u5916\u63A2\u7D22",()=>V("explore")))),tt,st):d===1?H=(0,e.createElement)("div",{className:"pt-column"},(0,e.createElement)("section",{className:"pt-card"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u6A21\u7CCA\u627E\u56DE"),(0,e.createElement)("p",{className:"pt-section-desc"},"\u7528\u5173\u952E\u8BCD\u6216\u4E00\u53E5\u6A21\u7CCA\u63CF\u8FF0\uFF0C\u53EA\u5728\u6211\u7684\u4E2A\u4EBA\u6587\u732E\u5E93\u91CC\u67E5\u627E\u3002")),(0,e.createElement)("div",{className:"pt-row"},ie("\u627E\u56DE\u63CF\u8FF0",A,Pe,"\u4F8B\u5982\u201C\u90A3\u7BC7\u7528\u8FC7\u7A0B\u76D1\u7763\u8BC4\u4F30 agent \u7684\u8BBA\u6587\u201D"),g("\u5728\u4E2A\u4EBA\u6587\u732E\u4E2D\u627E",Xe,!0))),ke,at):H=(0,e.createElement)("div",{className:"pt-column"},(0,e.createElement)("section",{className:"pt-card"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u7814\u7A76\u8109\u7EDC"),(0,e.createElement)("p",{className:"pt-section-desc"},"\u56F4\u7ED5\u5F53\u524D\u8BFE\u9898\u7684\u7814\u7A76\u95EE\u9898\uFF0C\u67E5\u770B\u5173\u8054\u8BBA\u6587\u3001\u6807\u7B7E\u548C\u9605\u8BFB\u7B14\u8BB0\u3002")),(0,e.createElement)("div",{className:"pt-actions"},g("\u5237\u65B0\u7814\u7A76\u8109\u7EDC",Ne,!0),g("\u5BFC\u51FA Markdown",Ge))),it,(0,e.createElement)("section",{className:"pt-card"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u7814\u7A76\u95EE\u9898"),(0,e.createElement)("p",{className:"pt-section-desc"},"\u628A\u5C1A\u672A\u89E3\u51B3\u7684\u95EE\u9898\u52A0\u5165\u95EE\u9898\u6846\u67B6\uFF1B\u672A\u89E3\u51B3\u7684\u95EE\u9898\u4E5F\u4F1A\u6210\u4E3A\u4E4B\u540E\u8BBA\u6587\u53D1\u73B0\u7684\u68C0\u7D22\u7EBF\u7D22\u3002")),(0,e.createElement)("div",{className:"pt-row"},ie("\u65B0\u589E\u672A\u89E3\u51B3\u95EE\u9898",oe,de,"\u4F8B\u5982\u201C\u7F3A\u5C11\u53EF\u9760\u7684\u4E2D\u95F4\u8FC7\u7A0B\u8BC4\u4EF7\u6307\u6807\u201D"),g("\u52A0\u5165\u95EE\u9898\u6846\u67B6",Ye,!0)),(0,e.createElement)("div",{className:"pt-actions pt-actions-spaced"},g("\u5217\u51FA\u7814\u7A76\u95EE\u9898",Ne))),B?(0,e.createElement)("section",{className:"pt-card"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"Markdown \u5BFC\u51FA"),(0,e.createElement)("p",{className:"pt-section-desc"},"\u5BFC\u51FA\u5F53\u524D\u8BFE\u9898\u7684\u6587\u732E\u3001\u72B6\u6001\u3001\u7B14\u8BB0\u3001\u6807\u7B7E\u548C\u7814\u7A76\u95EE\u9898\u3002")),g("\u4E0B\u8F7D Markdown",Ze,!0),(0,e.createElement)("textarea",{className:"pt-textarea pt-export",readOnly:!0,value:B,rows:10})):null),(0,e.createElement)("div",{className:"pt-scroll"},(0,e.createElement)("main",{className:"pt-page"},(0,e.createElement)("style",null,qe),(0,e.createElement)("header",{className:"pt-head"},(0,e.createElement)("div",null,(0,e.createElement)("h1",{className:"pt-title"},"PaperTrail"),(0,e.createElement)("p",{className:"pt-tagline"},"Discover \xB7 Remember \xB7 Connect")),(0,e.createElement)("div",{className:"pt-meta"},(0,e.createElement)("span",{className:"pt-meta-dot"+(q?" is-busy":""),"aria-hidden":!0}),(0,e.createElement)("span",null,q?Fe||"\u6B63\u5728\u5904\u7406\u2026":"\u672C\u5730\u6587\u732E\u5DE5\u4F5C\u53F0"))),(0,e.createElement)("nav",{className:"pt-tabs","aria-label":"PaperTrail \u5DE5\u4F5C\u533A"},...gt.map((t,a)=>(0,e.createElement)("button",{key:t,type:"button",className:"pt-tab","aria-current":d===a?"page":void 0,onClick:()=>{u(a),x(""),w(""),z(null),te()}},t))),(0,e.createElement)("div",{className:"pt-stack"},n?null:(0,e.createElement)("section",{className:"pt-card pt-topic"},(0,e.createElement)("div",{className:"pt-section-head"},(0,e.createElement)("h2",{className:"pt-section-title"},"\u5F53\u524D\u8BFE\u9898"),(0,e.createElement)("p",{className:"pt-section-desc"},"\u70B9\u300C\u5207\u6362\u8BFE\u9898\u300D\u53EF\u4EE5\u76F4\u63A5\u4ECE\u5217\u8868\u4E2D\u9009\u62E9\uFF1B\u4E5F\u53EF\u4EE5\u586B\u5199\u540D\u79F0\u540E\u70B9\u300C\u521B\u5EFA\u8BFE\u9898\u300D\u3002")),(0,e.createElement)("div",{className:"pt-row pt-topic-row"},(0,e.createElement)("input",{className:"pt-input",value:m,onChange:t=>Oe(t.target.value),placeholder:"\u8F93\u5165\u8BFE\u9898\u540D\uFF0C\u6216\u70B9\u51FB\u300C\u5207\u6362\u8BFE\u9898\u300D","aria-label":"\u5F53\u524D\u8BFE\u9898\u540D\u79F0"}),g(Q?"\u6536\u8D77\u8BFE\u9898":"\u5207\u6362\u8BFE\u9898",Ie),g("\u521B\u5EFA\u8BFE\u9898",Be)),Q?(0,e.createElement)("div",{className:"pt-topic-picker"},(0,e.createElement)("div",{className:"pt-topic-picker-head"},(0,e.createElement)("span",{className:"pt-field-label"},`\u5168\u90E8\u8BFE\u9898 \xB7 ${J.length}`),(0,e.createElement)("span",{className:"pt-hint"},"\u9009\u62E9\u540E\u7ACB\u5373\u8BBE\u4E3A\u5F53\u524D\u8BFE\u9898")),J.length?(0,e.createElement)("div",{className:"pt-topic-options"},...J.map(t=>(0,e.createElement)("button",{key:t.id,type:"button",className:"pt-topic-option"+(t.id===c?" is-selected":""),onClick:()=>De(t)},(0,e.createElement)("span",{className:"pt-topic-option-name"},t.name),t.description?(0,e.createElement)("span",{className:"pt-topic-option-desc"},t.description):null,(0,e.createElement)("span",{className:"pt-topic-option-meta"},t.id===c?"\u5F53\u524D\u8BFE\u9898":"\u70B9\u51FB\u8BBE\u4E3A\u5F53\u524D\u8BFE\u9898")))):(0,e.createElement)("p",{className:"pt-hint"},"\u8FD8\u6CA1\u6709\u8BFE\u9898\u3002\u5148\u5728\u4E0A\u65B9\u8F93\u5165\u540D\u79F0\u5E76\u70B9\u51FB\u300C\u521B\u5EFA\u8BFE\u9898\u300D\u3002")):null),be?(0,e.createElement)("div",{className:"pt-notice is-error",role:"alert"},be):null,ye?(0,e.createElement)("div",{className:"pt-notice",role:"status"},ye):null,n?ze:H),(0,e.createElement)("p",{className:"pt-foot"},"\u6240\u6709\u64CD\u4F5C\u90FD\u5728\u672C\u9875\u76F4\u63A5\u5B8C\u6210\uFF1B\u6587\u732E\u6570\u636E\u4FDD\u5B58\u5728\u672C\u673A PaperTrail \u6570\u636E\u5E93\u3002")))}function Nt(){return(0,e.createElement)("span",{"aria-hidden":!0},"\u{1F4DA}")}function kt(){return null}function _t(i){let s=async d=>{let u=i.sessions.list.getSnapshot(),m=Object.values(u.byId).find(N=>(N.retainedBy.mainView??0)>0);if(!m)throw new Error("\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A\u804A\u5929\u4F1A\u8BDD\uFF0C\u518D\u4F7F\u7528 PaperTrail\u3002");let f=await i.remote.commands.execute(m.id,`/paper-trail ${JSON.stringify(d)}`,[]);if(!f.ok)throw new Error(`PaperTrail \u8C03\u7528\u5931\u8D25\uFF1A${f.error.message}`);if(!f.value)throw new Error("PaperTrail \u5DE5\u4F5C\u53F0\u63A5\u53E3\u5C1A\u672A\u5C31\u7EEA\u3002");let c=f.value.result;if(c.kind!=="success")throw new Error(c.text||"PaperTrail \u64CD\u4F5C\u5931\u8D25\u3002");let y;try{y=JSON.parse(c.text||"")}catch{throw new Error("PaperTrail \u8FD4\u56DE\u4E86\u65E0\u6CD5\u89E3\u6790\u7684\u7ED3\u679C\u3002")}if(!y?.ok)throw new Error(y?.error||"PaperTrail \u64CD\u4F5C\u5931\u8D25\u3002");return y.value};i.slots.inject("main",()=>i.slots.register({name:"main",key:"papertrail",inject:()=>({callUi:s})},vt)),i.slots.inject("sidebar.panellist",()=>i.slots.register({name:"sidebar.panellist",id:"papertrail",order:35,label:"PaperTrail"},Nt)),i.slots.inject("conversation.chat.commandview",()=>i.slots.register({name:"conversation.chat.commandview",key:"paper-trail"},kt))};return module.exports}});
