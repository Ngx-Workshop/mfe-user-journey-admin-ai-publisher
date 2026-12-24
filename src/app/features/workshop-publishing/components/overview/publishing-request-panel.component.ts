import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { NgxPanel } from '@tmdjr/ngx-workshop-design-system';
import type { HistoryRow } from '../../models/history.models';
import { PublishingRequestRowComponent } from './publishing-request-row.component';

@Component({
  selector: 'ngx-publishing-request-panel',
  imports: [
    NgxPanel,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    PublishingRequestRowComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ngx-panel
      [heading]="issues() ? 'Needs attention' : 'Request history'"
      background="solid"
      [tone]="issues() ? 'secondary' : 'primary'"
      [attr.aria-label]="
        issues() ? 'Publishing issues' : 'Request history'
      "
      [attr.aria-busy]="busy()"
    >
      <div ngxPanelHeader class="request-panel__toolbar">
        <span role="status"
          >{{ rows().length }}
          {{
            issues()
              ? rows().length === 1
                ? 'issue'
                : 'issues'
              : rows().length === 1
                ? 'request'
                : 'requests'
          }}</span
        >
        @if (!issues()) {
          <button
            mat-icon-button
            type="button"
            [disabled]="busy()"
            aria-label="Refresh history"
            title="Refresh history"
            (click)="refresh.emit()"
          >
            <mat-icon>refresh</mat-icon>
          </button>
        }
      </div>
      <section class="request-panel__body">
        @if (busy()) {
          <mat-progress-bar
            mode="indeterminate"
            [attr.aria-label]="
              issues()
                ? 'Loading publishing issues'
                : 'Loading publishing requests'
            "
          />
        }
        @if (error()) {
          <div class="request-panel__error" role="alert">
            {{ error() }}
            <button
              mat-button
              type="button"
              [disabled]="busy()"
              (click)="refresh.emit()"
            >
              Retry
            </button>
          </div>
        }
        <div
          class="request-panel__rows"
          role="region"
          [attr.aria-label]="
            issues() ? 'Publishing issues' : 'Publishing requests'
          "
        >
          @for (row of rows(); track row.requestId) {
            <ngx-publishing-request-row
              [row]="row"
              [busy]="busy()"
              (inspect)="inspect.emit($event)"
              (resume)="resume.emit($event)"
            />
          } @empty {
            @if (!busy() && !error()) {
              <div class="request-panel__empty">
                <h3>{{ emptyTitle() }}</h3>
                <p>{{ emptyDescription() }}</p>
              </div>
            }
          }
          @if (hasMoreDrafts() && !issues()) {
            <button
              mat-button
              type="button"
              [disabled]="busy()"
              (click)="loadMoreDrafts.emit()"
            >
              Load more drafts
            </button>
          }
        </div>
      </section>
      <p ngxPanelActions class="request-panel__hint">
        {{
          issues()
            ? 'Inspect a receipt before retrying a publishing request.'
            : 'Continue a draft review or inspect a publishing receipt.'
        }}
      </p>
    </ngx-panel>
  `,
  styles: [
    `
      @use '@angular/material' as mat;
      :host {
        display: block;
        min-width: 0;
        @include mat.icon-button-density(-3);
      }
      ngx-panel {
        height: auto;
      }
      .request-panel__toolbar {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font: var(--ngx-font-label);
        font-size: 0.9rem;
      }
      .request-panel__error {
        overflow-wrap: anywhere;
        color: var(--ngx-color-error);
        font-size: 0.95rem;
      }
      .request-panel__empty {
        padding: 1rem;
        text-align: center;
        font-size: 0.95rem;
      }
      .request-panel__empty h3 {
        font-size: 0.85rem;
      }
      .request-panel__hint {
        margin: 0;
        font: var(--ngx-font-label);
        font-size: 0.875rem;
        color: var(--ngx-color-muted);
      }
    `,
  ],
})
export class PublishingRequestPanelComponent {
  readonly rows = input.required<readonly HistoryRow[]>();
  readonly issues = input(false);
  readonly busy = input(false);
  readonly error = input('');
  readonly emptyTitle = input('No matching requests');
  readonly emptyDescription = input(
    'Try another search or clear your filters.'
  );
  readonly refresh = output<void>();
  readonly inspect = output<string>();
  readonly resume = output<string>();
  readonly hasMoreDrafts = input(false);
  readonly loadMoreDrafts = output<void>();
}
