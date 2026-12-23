import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import type {
  HistoryFilter,
  HistoryRow,
} from '../../models/history.models';
import { PublishingFiltersComponent } from './publishing-filters.component';
import { PublishingRequestPanelComponent } from './publishing-request-panel.component';

@Component({
  selector: 'ngx-publishing-history',
  imports: [
    MatButtonModule,
    PublishingFiltersComponent,
    PublishingRequestPanelComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="history-layout">
      <ngx-publishing-filters
        [rows]="allRows()"
        [search]="search()"
        [status]="status()"
        (searchChanged)="
          selectedPane.set(null); searchChanged.emit($event)
        "
        (statusChanged)="changeStatus($event)"
        (clear)="selectedPane.set(null); clear.emit()"
      />
      <div
        class="request-workspace"
        [class.request-workspace--issues]="hasIssues()"
      >
        @if (hasIssues()) {
          <div
            class="request-workspace__switch"
            role="group"
            aria-label="Receipt panels"
          >
            <button
              mat-button
              type="button"
              [attr.aria-pressed]="activePane() === 'requests'"
              (click)="selectedPane.set('requests')"
            >
              Requests ({{ requests().length }})
            </button>
            <button
              mat-button
              type="button"
              [attr.aria-pressed]="activePane() === 'issues'"
              (click)="selectedPane.set('issues')"
            >
              Issues ({{ issues().length }})
            </button>
          </div>
        }
        <ngx-publishing-request-panel
          class="request-workspace__main"
          [class.request-workspace__panel--hidden]="
            hasIssues() && activePane() !== 'requests'
          "
          [rows]="requests()"
          [hasMoreDrafts]="hasMoreDrafts()"
          (loadMoreDrafts)="loadMoreDrafts.emit()"
          [busy]="busy()"
          [error]="error()"
          [emptyTitle]="emptyTitle()"
          [emptyDescription]="emptyDescription()"
          (refresh)="refresh.emit()"
          (inspect)="inspect.emit($event)"
          (resume)="resume.emit($event)"
        />
        @if (hasIssues()) {
          <ngx-publishing-request-panel
            class="request-workspace__issues"
            [issues]="true"
            [class.request-workspace__panel--hidden]="
              activePane() !== 'issues'
            "
            [rows]="issues()"
            [busy]="busy()"
            [error]="error()"
            emptyTitle="No matching issues"
            emptyDescription="No issues match your current filters."
            (refresh)="refresh.emit()"
            (inspect)="inspect.emit($event)"
            (resume)="resume.emit($event)"
          />
        }
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        min-width: 0;
      }
      .history-layout {
        display: grid;
        gap: 28px;
        grid-template-columns: minmax(0, 1fr);
      }
      .request-workspace {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        height: clamp(440px, calc(100dvh - 368px), 760px);
        min-width: 0;
        grid-template-rows: minmax(0, 1fr);
      }
      .request-workspace--issues {
        grid-template-columns: minmax(0, 1.55fr) minmax(380px, 1fr);
        gap: 24px;
      }
      .request-workspace__switch {
        display: none;
      }
      @media (max-width: 960px) {
        .history-layout {
          gap: 14px;
        }
        .request-workspace {
          height: max(490px, calc(100dvh - 400px));
        }
        .request-workspace--issues {
          grid-template-columns: minmax(0, 1fr);
          grid-template-rows: auto minmax(0, 1fr);
          gap: 14px;
        }
        .request-workspace__switch {
          display: flex;
          flex-wrap: wrap;
        }
        .request-workspace__switch button[aria-pressed='true'] {
          background: var(--ngx-color-surface-low);
          box-shadow: inset 0 -3px var(--ngx-color-primary);
        }
        .request-workspace__panel--hidden {
          display: none;
        }
      }
    `,
  ],
})
export class PublishingHistoryComponent {
  readonly rows = input.required<readonly HistoryRow[]>();
  readonly allRows = input.required<readonly HistoryRow[]>();
  readonly total = input(0);
  readonly search = input('');
  readonly status = input<HistoryFilter>('all');
  readonly busy = input(false);
  readonly error = input('');
  readonly searchChanged = output<string>();
  readonly statusChanged = output<HistoryFilter>();
  readonly clear = output<void>();
  readonly refresh = output<void>();
  readonly inspect = output<string>();
  readonly resume = output<string>();
  readonly hasMoreDrafts = input(false);
  readonly loadMoreDrafts = output<void>();
  readonly requests = computed(() =>
    this.rows().filter((row) => !this.isIssue(row))
  );
  readonly issues = computed(() =>
    this.rows().filter((row) => this.isIssue(row))
  );
  readonly hasIssues = computed(() =>
    this.allRows().some((row) => this.isIssue(row))
  );
  readonly selectedPane = signal<'requests' | 'issues' | null>(null);
  readonly activePane = computed(
    () =>
      this.selectedPane() ??
      (this.status() === 'needs_recovery' ||
      this.status() === 'unconfirmed' ||
      (!this.requests().length && this.issues().length > 0)
        ? 'issues'
        : 'requests')
  );
  readonly emptyTitle = computed(() =>
    !this.total()
      ? 'No publishing requests yet'
      : this.issues().length
        ? 'No drafts, completed or running requests'
        : 'No matching requests'
  );
  readonly emptyDescription = computed(() =>
    !this.total()
      ? 'Start a new workshop to create learning materials with AI.'
      : this.issues().length
        ? 'Requests needing attention are in the Needs attention panel.'
        : 'Try another search or clear your filters.'
  );
  private isIssue(row: HistoryRow): boolean {
    return (
      row.status === 'needs_recovery' || row.status === 'unconfirmed'
    );
  }
  changeStatus(status: HistoryFilter): void {
    this.selectedPane.set(null);
    this.statusChanged.emit(status);
  }
}
