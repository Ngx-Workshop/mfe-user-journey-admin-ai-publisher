import { NgTemplateOutlet } from '@angular/common';
import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  output,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { NgxInlineStatus } from '@tmdjr/ngx-workshop-design-system';

@Component({
  selector: 'ngx-publishing-actions',
  encapsulation: ViewEncapsulation.None,
  imports: [NgTemplateOutlet, NgxInlineStatus, MatButton, MatIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (journeyHeading()) {
      <header
        #journeyBar
        class="publisher-actions__bar"
        aria-label="Workshop publishing actions"
      >
        <ng-content select="[publisherJourney]" />
        <ng-container [ngTemplateOutlet]="statusIndicator" />
        <div class="publisher-actions__buttons">
          <ng-container [ngTemplateOutlet]="buttons" />
        </div>
      </header>
    } @else {
      <header #journeyBar class="publisher-actions__heading">
        <div>
          <p>
            Publisher &nbsp; / &nbsp;
            {{ showCreate() ? 'Workshops' : 'AI Publisher' }}
          </p>
          <h1>{{ heading() }}</h1>
        </div>
        <ng-container [ngTemplateOutlet]="buttons" />
      </header>
    }
    <ng-template #statusIndicator>
      <ngx-inline-status
        [label]="
          status() ||
          (disabled() ? 'Loading publisher…' : 'Workshop publishing')
        "
        [tone]="disabled() ? 'info' : 'neutral'"
        [announce]="true"
      />
    </ng-template>
    <ng-template #buttons>
      @if (showBack()) {
        <button
          mat-button
          type="button"
          [disabled]="disabled()"
          (click)="back.emit()"
        >
          <mat-icon aria-hidden="true">arrow_back</mat-icon>Request
          history
        </button>
      }
      @if (showCreate()) {
        <button
          mat-flat-button
          type="button"
          [disabled]="disabled()"
          (click)="createWorkshop.emit()"
        >
          <mat-icon aria-hidden="true">add</mat-icon>New workshop
        </button>
      }
    </ng-template>
  `,
  styles: [
    `
      @use '../../styles/publisher';
    `,
    `
      ngx-publishing-actions {
        display: block;
        padding-block-start: 22px;
        width: var(--publisher-width);
        margin-inline: auto;
        &:has(.publisher-actions__bar) {
          position: sticky;
          top: var(--publisher-toolbar-top, 72px);
          z-index: 5;
          background: var(--ngx-color-canvas);
          padding-block: 12px;
        }
        .publisher-actions__heading,
        .publisher-actions__bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .publisher-actions__heading {
          padding: 10px 0 26px;
        }
        .publisher-actions__heading p {
          font: 500 0.8125rem/1.5 var(--ngx-font-mono);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--ngx-color-primary);
          margin: 0 0 10px;
        }
        .publisher-actions__heading h1 {
          font: 400 clamp(2rem, 3.3vw, 3rem) / 1.15
            var(--ngx-font-heading);
          margin: 0;
          letter-spacing: -0.025em;
        }
        .publisher-actions__bar {
          padding: 0 16px;
          border: 1px solid var(--ngx-color-border);
          border-radius: var(--ngx-radius);
          background: var(--ngx-color-surface);
        }
        ngx-publishing-journey {
          flex: 1 1 55%;
          min-width: 0;
        }
        ngx-inline-status {
          max-width: 215px;
        }
        @media (max-width: 1100px) {
          .publisher-actions__bar {
            gap: 6px;
          }
          ngx-inline-status {
            display: none;
          }
        }
        @media (max-width: 820px) {
          &:has(.publisher-actions__bar) {
            position: static;
          }
          .publisher-actions__bar {
            padding: 6px 4px;
            gap: 0;
          }
          ngx-publishing-journey {
            flex-basis: 100%;
          }
          .publisher-actions__buttons {
            margin-inline-start: auto;
          }
          .publisher-actions__heading {
            padding: 0 0 22px;
          }
        }
      }
    `,
  ],
})
export class PublishingActionsComponent {
  readonly heightChange = output<number>();
  readonly heading = input('AI Publisher');
  readonly journeyHeading = input(false);
  private readonly journeyBar =
    viewChild<ElementRef<HTMLElement>>('journeyBar');
  constructor() {
    afterRenderEffect((onCleanup) => {
      const bar = this.journeyBar()?.nativeElement;
      if (!bar) return;
      const measure = () =>
        this.heightChange.emit(
          Math.ceil(bar.getBoundingClientRect().height)
        );
      const observer = new ResizeObserver(measure);
      observer.observe(bar);
      measure();
      onCleanup(() => observer.disconnect());
    });
  }
  readonly disabled = input(false);
  readonly status = input('');
  readonly showCreate = input(true);
  readonly showBack = input(false);
  readonly createWorkshop = output<void>();
  readonly back = output<void>();
}
