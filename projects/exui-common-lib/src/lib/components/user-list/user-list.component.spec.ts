import { CUSTOM_ELEMENTS_SCHEMA, Pipe, PipeTransform } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { NgxPaginationModule } from 'ngx-pagination';
import { HmctsPaginationComponent } from '../../gov-ui/components/hmcts-pagination/hmcts-pagination.component';
import { UserListComponent } from './user-list.component';

@Pipe({
    name: 'rpxTranslate',
    standalone: false
})
class RpxTranslateMockPipe implements PipeTransform {
  public transform(value: string): string {
    return value;
  }
}

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule, NgxPaginationModule],
      providers: [],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      declarations: [ UserListComponent, HmctsPaginationComponent, RpxTranslateMockPipe],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    component.users = [{ routerLink: '',
      fullName: 'Test Test',
      email: 'tst@email.com',
      status:  'Active',
      resendInvite: true
    }];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call onUserClick when the link clicked', waitForAsync(() => {
    spyOn(component, 'onUserClick');
    fixture.detectChanges();
    const links = fixture.debugElement.nativeElement.querySelector('.govuk-link');
    links.click();
    fixture.whenStable().then(() => {
      expect(component.onUserClick).toHaveBeenCalled();
    });
  }));

  it('renders the next page and emits its number with ngx-pagination 6', () => {
    component.users = Array.from({ length: 60 }, (_, index) => ({
      routerLink: '', fullName: `User ${index + 1}`, email: `user${index + 1}@example.com`,
      status: 'Active', resendInvite: false
    }));
    component.currentPageNumber = 1;
    component.pageTotalSize = 60;
    component.ngOnInit();
    fixture.detectChanges();

    const rows = () => fixture.nativeElement.querySelectorAll('[data-selector="table-row"]');
    expect(rows().length).toBe(50);
    expect(rows()[0].textContent).toContain('User 1');
    const emitted = spyOn(component.pageChange, 'emit');
    const next = fixture.nativeElement.querySelector('.hmcts-pagination__item--next a');
    expect(next).not.toBeNull();
    next.click();
    fixture.detectChanges();

    expect(emitted).toHaveBeenCalledOnceWith(2);
    expect(rows().length).toBe(10);
    expect(rows()[0].textContent).toContain('User 51');
    expect(rows()[9].textContent).toContain('User 60');
  });
});
