import { h } from 'jsx-dom/min';

import toastCSS from '../../static/styles/toast.css';
import { _ } from '../common/browser';
import { getOptions } from '../common/options';

export class ToastController {
  toastElement: HTMLElement | null = null;

  /**
   * Displays a toast notification with the changed selector.
   */
  async displayToast(selector: string) {
    const { displayToast } = await getOptions();
    this.toastElement?.remove();
    if (!displayToast) {
      return;
    }

    try {
      this.toastElement = document.body.appendChild(
        <justify-it-toast
          popover="manual"
          onAnimationEnd={() => {
            this.toastElement?.remove();
          }}
        >
          <style>{toastCSS}</style>
          <div inert>
            <strong>{_('toastTitle')}</strong>{' '}
            <span>
              {selector
                ? _('toastMessageOn', [selector])
                : _('toastMessageOff')}
            </span>
          </div>
        </justify-it-toast>,
      ) as HTMLElement;
      this.toastElement.showPopover();
    } catch (error) {
      console.error('Failed to display toast:', error);
    }
  }
}
