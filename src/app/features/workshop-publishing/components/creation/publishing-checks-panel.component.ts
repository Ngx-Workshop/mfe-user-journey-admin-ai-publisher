import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgxPanel } from '@tmdjr/ngx-workshop-design-system';
@Component({
  selector: 'ngx-publishing-checks-panel',
  imports: [NgxPanel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ngx-panel
      heading="Checks"
      shape="chamfered"
      background="solid"
      aria-label="Skills and checks"
    >
      <div
        class="checks-panel__body"
        role="region"
        aria-label="Skill and check activity"
      >
        <ng-content />
      </div>
      <div ngxPanelActions class="checks-panel__actions">
        <ng-content select="[publisherChecksActions]" />
      </div>
    </ngx-panel>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
    }
    ngx-panel {
      display: block;
      height: auto;
    }
    .checks-panel__actions {
      min-width: 0;
    }
  `,
})
export class PublishingChecksPanelComponent {}
