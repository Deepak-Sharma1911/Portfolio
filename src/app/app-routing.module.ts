import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/portfolio-page/portfolio-page.component').then(m => m.PortfolioPageComponent) },
  { path: 'project/:id', loadComponent: () => import('./pages/project-details-page/project-details-page.component').then(m => m.ProjectDetailsPageComponent) },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
