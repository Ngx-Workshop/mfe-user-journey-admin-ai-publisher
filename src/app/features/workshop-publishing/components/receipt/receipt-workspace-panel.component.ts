import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';
import {
  NgxPanel,
  NgxPanelBackground,
  NgxPanelShape,
} from '@tmdjr/ngx-workshop-design-system';

@Component({
  selector: 'ngx-receipt-workspace-panel',
  imports: [NgxPanel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ngx-panel
      [heading]="heading()"
      [shape]="shape()"
      [background]="background()"
    >
      <div ngxPanelHeader class="receipt-panel__tools">
        <ng-content select="[receiptPanelHeader]" />
      </div>
      <div
        class="receipt-panel__body"
        role="region"
        [attr.aria-label]="heading()"
      >
        <ng-content />
      </div>
      <div ngxPanelActions class="receipt-panel__footer">
        <ng-content select="[receiptPanelFooter]" />
      </div>
    </ngx-panel>
  `,
  styles: [
    `
      :host {
        display: block;
        min-width: 0;
      }
      ngx-panel {
        height: auto;
      }
      .receipt-panel__tools {
        display: flex;
        gap: 0.5rem;
        align-items: center;
      }
      .receipt-panel__body {
        position: relative;
      }
      .receipt-panel__footer {
        min-width: 0;
        font: var(--ngx-font-label);
        font-size: 0.86rem;
        color: var(--ngx-color-muted);
      }
    `,
  ],
})
export class ReceiptWorkspacePanelComponent {
  readonly heading = input.required<string>();
  readonly shape = input<NgxPanelShape>('stepped');
  readonly background = input<NgxPanelBackground>('solid');
}
