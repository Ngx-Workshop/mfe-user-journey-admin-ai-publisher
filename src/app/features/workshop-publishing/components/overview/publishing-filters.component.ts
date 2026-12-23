import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import type {
  HistoryFilter,
  HistoryRow,
} from '../../models/history.models';
@Component({
  selector: 'ngx-publishing-filters',
  imports: [MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      role="search"
      class="filters"
      aria-label="Filter publishing requests"
    >
      <label
        >Search requests
        <input
          type="search"
          [value]="search()"
          (input)="searchChanged.emit(searchValue($event))"
          placeholder="Workshop name, ID or message"
        />
      </label>
      <label
        >Request status
        <select [value]="status()" (change)="changeStatus($event)">
          <option value="all">All statuses</option>
          <option value="draft">Drafts</option>
          <option value="complete">Completed</option>
          <option value="running">Running</option>
          <option value="needs_recovery">Needs attention</option>
          <option value="unconfirmed">Unconfirmed</option>
        </select>
      </label>
      <button
        type="button"
        mat-button
        [disabled]="!activeCount()"
        (click)="clear.emit()"
      >
        Clear filters
      </button>
      <div
        class="filters__summary"
        aria-label="Publishing request summary"
      >
        @for (item of summary(); track item.label) {
          <span
            ><strong>{{ item.count }}</strong> {{ item.label }}</span
          >
        }
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
        min-width: 0;
      }
      .filters {
        display: grid;
        grid-template-columns:
          minmax(250px, 2fr) minmax(212px, 1fr)
          auto minmax(320px, auto);
        gap: 20px;
        align-items: end;
      }
      label {
        display: grid;
        gap: 8px;
        min-width: 0;
        font-size: 0.95rem;
        font-weight: 600;
      }
      input,
      select {
        width: 100%;
        min-width: 0;
        height: 52px;
        font: 400 1rem var(--ngx-font-body);
        padding-inline: 15px;
        color: var(--ngx-color-text);
        background: var(--ngx-color-surface);
        border: 1px solid var(--publisher-edge);
        border-radius: var(--ngx-radius);
      }
      input::placeholder {
        color: var(--ngx-color-muted);
      }
      .filters__summary {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px 18px;
        min-height: 52px;
        font-size: 0.9rem;
        color: var(--ngx-color-muted);
      }
      strong {
        color: var(--ngx-color-text);
      }
      @media (max-width: 1050px) {
        .filters {
          grid-template-columns:
            minmax(0, 1fr) minmax(190px, 1fr)
            auto;
          gap: 14px;
        }
        .filters__summary {
          justify-content: flex-start;
          min-height: 28px;
          grid-column: 1/-1;
        }
      }
      @media (max-width: 680px) {
        .filters {
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 12px 6px;
        }
        label:first-child {
          grid-column: 1/-1;
        }
        .filters__summary {
          font-size: 0.825rem;
          column-gap: 12px;
        }
        select {
          padding-inline: 8px;
        }
      }
      @media (max-width: 365px) {
        .filters {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    `,
  ],
})
export class PublishingFiltersComponent {
  readonly rows = input.required<readonly HistoryRow[]>();
  readonly search = input('');
  readonly status = input<HistoryFilter>('all');
  readonly searchChanged = output<string>();
  readonly statusChanged = output<HistoryFilter>();
  readonly clear = output<void>();
  readonly activeCount = computed(
    () =>
      Number(!!this.search().trim()) + Number(this.status() !== 'all')
  );
  readonly summary = computed(() => [
    {
      label: 'Completed',
      count: this.rows().filter((row) => row.status === 'complete')
        .length,
    },
    {
      label: 'Issues',
      count: this.rows().filter(
        (row) => row.status === 'needs_recovery'
      ).length,
    },
    {
      label: 'Unconfirmed',
      count: this.rows().filter((row) => row.status === 'unconfirmed')
        .length,
    },
  ]);
  searchValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }
  changeStatus(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (
      value === 'all' ||
      value === 'draft' ||
      value === 'complete' ||
      value === 'running' ||
      value === 'needs_recovery' ||
      value === 'unconfirmed'
    ) {
      this.statusChanged.emit(value);
    }
  }
}
