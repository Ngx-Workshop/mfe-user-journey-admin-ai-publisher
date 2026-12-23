import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PublishingModelCatalog } from '../../models/publishing.models';

@Component({
  selector: 'ngx-publishing-model',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="model" aria-label="Workshop model options">
      <mat-form-field class="model__field" appearance="outline">
        <mat-label>AI model</mat-label>
        <select
          matNativeControl
          [formControl]="model()"
          required
          [attr.disabled]="locked() ? '' : null"
        >
          <option value="">Choose an AI model</option>
          @for (option of catalog()?.models ?? []; track option.id) {
            <option [value]="option.id">
              {{ option.id }}
            </option>
          }
        </select>
      </mat-form-field>
      <div class="model__rates" aria-live="polite">
        @for (option of catalog()?.models ?? []; track option.id) {
          @if (option.id === model().value) {
            @if (
              option.inputUsdPerMillion === null &&
              option.outputUsdPerMillion === null
            ) {
              Pricing unavailable for this model.
            } @else {
              {{ price(option.inputUsdPerMillion, 'input') }} /
              {{ price(option.outputUsdPerMillion, 'output') }} per 1M
              tokens
            }
          }
        }
      </div>
      <p>
        AI review may revise the draft once. Total cost depends on
        token usage.
        <a
          href="https://developers.openai.com/api/docs/pricing"
          target="_blank"
          rel="noopener"
          >Current pricing</a
        >
      </p>
      @for (error of errors(); track $index) {
        <p class="model__error" role="alert">{{ error }}</p>
      }
    </section>
  `,
  styles: [
    `
      .model__field {
        width: 100%;
      }
      .model__rates {
        font: 500 0.9rem/1.5 var(--ngx-font-mono);
        overflow-wrap: anywhere;
      }
      p {
        font-size: 0.92rem;
        color: var(--ngx-color-muted);
        margin: 0.6rem 0 0;
      }
      .model__error {
        color: var(--ngx-color-error);
      }
    `,
  ],
})
export class PublishingModelComponent {
  readonly model = input.required<FormControl<string>>();
  readonly catalog = input<PublishingModelCatalog | null>(null);
  readonly errors = input<readonly string[]>([]);
  readonly locked = input(false);

  price(value: number | null, direction: 'input' | 'output'): string {
    return value === null
      ? direction + ' price unavailable'
      : '$' + value.toFixed(2) + ' ' + direction;
  }
}
