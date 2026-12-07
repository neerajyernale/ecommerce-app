import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path:'',
        loadComponent:()=>
            import ('./layout/main-layout/main-layout')
        .then(m=>m.MainLayout),
        children:[{
        path:'',
        loadComponent:()=>
             import('./features/dashboard/pages/dashboard/dashboard')
        .then(m=>m.Dashboard),
        title:'Furnivo | Furniture & Home Living '
    }

        ]

    }
    
];
