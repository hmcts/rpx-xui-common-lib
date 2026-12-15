import { Component, Input, SecurityContext, ChangeDetectionStrategy } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { TCDocument } from '../../models';

@Component({
  selector: 'xuilib-terms-and-conditions',
  templateUrl: './terms-and-conditions.component.html',
  styleUrls: ['./terms-and-conditions.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TermsAndConditionsComponent {
  @Input() public document: TCDocument;

  constructor() { }
}
