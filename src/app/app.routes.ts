import { Routes } from '@angular/router';
import { RegistrationComponent } from './components/registration/registration.component';
import { ChartComponent } from './components/chart/chart.component';

export const routes: Routes = [
    { path: '', redirectTo: 'register', pathMatch: 'full' },
    { path: 'register', component: RegistrationComponent },
    { path: 'chart', component: ChartComponent },

];