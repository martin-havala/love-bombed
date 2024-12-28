import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/checklist/checklist.component').then(
        (m) => m.ChecklistComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
