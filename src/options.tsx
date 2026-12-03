import { h } from 'jsx-dom/min';

import { _ } from './common/browser';
import { ALL_HOST_PERMISSION } from './common/host-permission';
import { getOptions, setOptions } from './common/options';

import type { Browser } from 'webextension-polyfill';

declare const browser: Browser;

async function init() {
  // Permissions should have been granted by the user on installation, but in
  // case they weren't, show the request here!
  const hasPermission = await browser.permissions.contains(ALL_HOST_PERMISSION);
  const { displayToast } = await getOptions();

  const grantPermissionsContainer = (
    <div
      id="grantPermissionsContainer"
      class="panel-section panel-section-formElements"
    >
      <div class="panel-formElements-item">
        <label htmlFor="grant">{_('welcomeDescription')}</label>
      </div>
      <div class="panel-formElements-item">
        <button
          id="grant"
          type="button"
          onClick={async () => {
            if (await browser.permissions.request(ALL_HOST_PERMISSION)) {
              grantPermissionsContainer.remove();
            }
          }}
        >
          {_('welcomeActionButton')}
        </button>
      </div>
    </div>
  ) as HTMLDivElement;

  document.body.replaceChildren(
    hasPermission ? '' : grantPermissionsContainer,
    <div class="panel-section panel-section-formElements">
      <div class="panel-formElements-item">
        <input
          id="displayToast"
          type="checkbox"
          checked={displayToast}
          onInput={async (event) => {
            const target = event.target as HTMLInputElement;
            await setOptions({ displayToast: target.checked });
          }}
        />
        <label htmlFor="displayToast">{_('optionsDisplayToastLabel')}</label>
      </div>
    </div>,
  );
}

void init();
