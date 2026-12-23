import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

@Component({
  selector: 'ngx-publishing-journey',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="journey" aria-label="Workshop creation phases">
      @for (phase of phases; track $index; let index = $index) {
        <button
          class="journey__phase"
          type="button"
          [class.journey__phase--active]="step() === index"
          [attr.aria-current]="step() === index ? 'step' : null"
          [disabled]="
            locked() ||
            (index === 1 && !hasSource()) ||
            (index === 2 && !reviewed())
          "
          (click)="navigate.emit(index)"
        >
          <span class="journey__number">{{
            index < step() ? '✓' : index + 1
          }}</span>
          <span
            ><strong>{{ phase.title }}</strong
            ><small>{{ phase.detail }}</small></span
          >
        </button>
      }
    </nav>
  `,
  styles: `
    .journey {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 4px;
    }
    .journey__phase {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 68px;
      padding: 10px;
      text-align: left;
      font: 1rem/1.3 var(--ngx-font-body);
      color: var(--ngx-color-muted);
      background: none;
      border: 0;
      border-bottom: 3px solid transparent;
      cursor: pointer;
      min-width: 0;
    }
    .journey__number {
      display: grid;
      place-items: center;
      min-width: 32px;
      height: 32px;
      background: var(--ngx-color-surface-low);
      border-radius: var(--ngx-radius);
      font: 0.875rem var(--ngx-font-mono);
    }
    .journey__phase--active {
      color: var(--ngx-color-primary);
      border-color: currentColor;
    }
    small {
      display: none;
    }
    .journey__phase:disabled {
      cursor: default;
    }
    button:focus-visible {
      outline-offset: -3px;
    }
    @media (max-width: 820px) {
      .journey__phase {
        flex-direction: column;
        text-align: center;
        font-size: 0.8rem;
        padding: 6px 2px;
        gap: 5px;
      }
      .journey__number {
        height: 25px;
      }
    }
  `,
})
export class PublishingJourneyComponent {
  readonly step = input(0);
  readonly hasSource = input(false);
  readonly reviewed = input(false);
  readonly locked = input(false);
  readonly navigate = output<number>();
  readonly phases = [
    { title: 'Workshop brief', detail: 'Set the direction' },
    { title: 'Draft review', detail: 'Explore and refine' },
    { title: 'Publication', detail: 'Approve and confirm' },
  ];
}
