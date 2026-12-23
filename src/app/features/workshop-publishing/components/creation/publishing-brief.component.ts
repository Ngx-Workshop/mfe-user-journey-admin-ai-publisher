import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { PublishingForm } from '../../forms/publishing-form';

@Component({
  selector: 'ngx-publishing-brief',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form
      class="brief"
      [formGroup]="form()"
      (ngSubmit)="generate.emit()"
    >
      <div class="brief__fields">
        <mat-form-field class="brief__field" appearance="outline">
          <mat-label>Workshop section</mat-label>
          <select
            matNativeControl
            formControlName="sectionId"
            required
            [attr.disabled]="locked() || initializing() ? '' : null"
          >
            <option value="">
              {{
                initializing()
                  ? 'Loading sections…'
                  : 'Choose a section'
              }}
            </option>
            @for (section of sections(); track section.id) {
              <option [value]="section.id">{{ section.name }}</option>
            }
          </select>
          @if (!initializing() && !sections().length) {
            <mat-hint>No sections available.</mat-hint>
          }
        </mat-form-field>
        <mat-form-field class="brief__field" appearance="outline">
          <mat-label>Level</mat-label>
          <input
            matInput
            type="number"
            formControlName="level"
            min="1"
            max="20"
            required
            [readonly]="locked()"
          />
        </mat-form-field>
      </div>
      <mat-form-field
        class="brief__field brief__prompt"
        appearance="outline"
        subscriptSizing="dynamic"
      >
        <mat-label>Workshop brief</mat-label>
        <textarea
          matInput
          formControlName="brief"
          rows="6"
          required
          [readonly]="locked()"
          placeholder="Example: Teach Angular signals to TypeScript developers. Build a counter, explain computed values and effects, and include a hands-on lab."
        ></textarea>
        <mat-hint
          >Include the audience, prerequisites and a practical
          learning outcome.</mat-hint
        >
      </mat-form-field>
    </form>
  `,
  styles: [
    `
      .brief__field {
        width: 100%;
      }
      .brief__prompt {
        margin-bottom: 0.75rem;
      }
      .brief__fields {
        display: grid;
        grid-template-columns: minmax(0, 2fr) minmax(92px, 1fr);
        gap: 1rem;
      }
      @media (max-width: 365px) {
        .brief__fields {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class PublishingBriefComponent {
  readonly form = input.required<PublishingForm>();
  readonly sections =
    input.required<readonly { id: string; name: string }[]>();
  readonly locked = input(false);
  readonly initializing = input(false);
  readonly generate = output<void>();
}
