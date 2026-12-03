import { h } from 'jsx-dom/min';

import { _ } from './common/browser';
import { ALL_HOST_PERMISSION } from './common/host-permission';

import type { Browser } from 'webextension-polyfill';

declare const browser: Browser;

document.title = _('welcomeTitle');
document.body.replaceChildren(
  <header class="panel-section panel-section-header">
    <h1 class="text-section-header">{_('welcomeTitle')}</h1>
  </header>,
  <div class="panel-section panel-section-formElements">
    <div class="panel-formElements-item">
      <label htmlFor="grant">{_('welcomeDescription')}</label>
    </div>
    <div class="panel-formElements-item">
      <button
        id="grant"
        type="button"
        onClick={async () => {
          if (await browser.permissions.request(ALL_HOST_PERMISSION)) {
            window.close();
          }
        }}
      >
        {_('welcomeActionButton')}
      </button>
    </div>
  </div>,
);
