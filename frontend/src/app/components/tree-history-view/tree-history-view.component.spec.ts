import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeHistoryViewComponent } from './tree-history-view.component';

describe('TreeHistoryViewComponent', () => {
  let component: TreeHistoryViewComponent;
  let fixture: ComponentFixture<TreeHistoryViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreeHistoryViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TreeHistoryViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
