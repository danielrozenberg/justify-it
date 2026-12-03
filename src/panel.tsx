import { h } from 'jsx-dom/min';

import { _ } from './common/browser';
import {
  getSelectorForHostname,
  removeSelectorForHostname,
  setSelectorForHostname,
} from './common/options';

import type { Browser } from 'webextension-polyfill';
import type { ChangeSelectorMessage } from './common/messages';

declare const browser: Browser;

async function init() {
  const tabs = await browser.tabs.query({
    currentWindow: true,
    active: true,
  });
  if (tabs.length === 0) {
    console.error(
      '[init] popup failed to retrieve the current active tab or its URL',
    );
    return;
  }

  const { url: tabUrl, id: tabId } = tabs[0];
  if (!tabUrl || !tabId) {
    return;
  }

  const { hostname } = new URL(tabUrl);
  let oldSelector = (await getSelectorForHostname(hostname)) ?? '';

  document.body.replaceChildren(
    <header class="panel-section panel-section-header">
      <div class="text-section-header">{_('extensionName')}</div>
    </header>,
    <div class="panel-section panel-section-formElements">
      <div class="panel-formElements-item">
        <label htmlFor="selector">{_('panelSelectorLabel')}</label>
        <input
          type="text"
          id="selector"
          placeholder="p, article, …"
          value={oldSelector}
          onInput={async (event) => {
            const target = event.target as HTMLInputElement;
            const newSelector = target.value.trim();

            await Promise.all([
              setSelectorForHostname(hostname, newSelector),
              browser.runtime.sendMessage<ChangeSelectorMessage>({
                action: 'changeSelector',
                oldSelector,
                newSelector,
                tabId,
              }),
            ]);

            oldSelector = newSelector;
          }}
          onKeyUp={(event) => {
            if (event.key === 'Enter') {
              window.close();
            }
          }}
        />
      </div>

      <div class="panel-formElements-item">
        <button
          id="clear"
          type="button"
          onClick={async () => {
            await Promise.all([
              removeSelectorForHostname(hostname),
              browser.runtime.sendMessage<ChangeSelectorMessage>({
                action: 'changeSelector',
                oldSelector,
                newSelector: '',
                tabId,
              }),
            ]);
            window.close();
          }}
        >
          {_('panelClearButton')}
        </button>
      </div>
    </div>,
  );
  document.getElementById('selector')?.focus();
}

void init();
