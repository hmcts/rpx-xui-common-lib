import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SafeHtmlDirective } from './safe-html.directive';

@Component({
  standalone: false,
  template: '<div [xuilibSafeHtml]="content"></div>'
})
class TestHostComponent {
  public content = '';
}

describe('SafeHtmlDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let hostComponent: TestHostComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SafeHtmlDirective, TestHostComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    hostComponent = fixture.componentInstance;
  });

  it('should render allowed html', () => {
    hostComponent.content = '<p>Read the <a href="/privacy-policy">privacy policy</a></p>';

    fixture.detectChanges();

    const link = fixture.debugElement.query(By.css('a[href="/privacy-policy"]'));
    expect(link.nativeElement.textContent).toBe('privacy policy');
  });

  it('preserves continued list numbering and explicit clause numbers', () => {
    hostComponent.content = `
      <ol><li>Clause one</li><li>Clause two</li><li>Clause three</li></ol>
      <h2>Further terms</h2>
      <ol start="4"><li>Clause four</li><li value="7">Clause seven</li></ol>
    `;

    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;
    const continuedList = host.querySelector<HTMLOListElement>('h2 + ol');
    expect(continuedList?.start).toBe(4);
    expect(continuedList?.querySelectorAll('li')[1]?.value).toBe(7);
  });

  it('drops malformed and misplaced list numbering attributes', () => {
    hostComponent.content = '<ol start="4.5" value="4"><li start="7" value="7abc">Clause</li></ol>';

    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;
    const list = host.querySelector('ol');
    const item = host.querySelector('li');
    expect(list).not.toBeNull();
    expect(item).not.toBeNull();
    expect(list?.getAttribute('start')).toBeNull();
    expect(list?.getAttribute('value')).toBeNull();
    expect(item?.getAttribute('start')).toBeNull();
    expect(item?.getAttribute('value')).toBeNull();
  });

  it('should remove unsafe html', () => {
    hostComponent.content = '<img src=x onerror=alert(1)><p>Safe</p><script>alert(1)</script>';

    fixture.detectChanges();

    const container = fixture.nativeElement.querySelector('div');
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('script')).toBeNull();
    expect(container.textContent).toContain('Safe');
  });
});
