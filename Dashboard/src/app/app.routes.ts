import { Routes } from '@angular/router';
import { SettingsComponent } from './Pages/settings/settings.component';
import { WorksspaceComponent } from './Pages/worksspace/worksspace.component';
import { AddnewuserComponent } from './Pages/addnewuser/addnewuser.component';
import { LayoutComponent } from './Layout/layout.component';
import { OverviewComponent } from './overview/overview.component';
import { DetailsComponent } from './details/details.component';
import { ProfileComponent } from './profile/profile.component';
import { ProjectComponent } from './project/project.component';
import { HelpSComponent } from './help-s/help-s.component';
import { AddFormComponent } from './add-form/add-form.component';
import { ProjectDetailsComponent } from './project-details/project-details.component';
import { DocumentsComponent } from './documents/documents.component';
import { SupportComponent } from './support/support.component';
import { TutorialComponent } from './tutorial/tutorial.component';
import { CardguideComponent } from './cardguide/cardguide.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './auth.guard';
import { ResistrationComponent } from './resistration/resistration.component';

export const routes: Routes = [

    {
        path: '', redirectTo: 'login', pathMatch: 'full'
    },
    {
        path: 'login', component: LoginComponent
    },
    {
        path: 'resistration', component: ResistrationComponent
    },

    {
        path: '', component: LayoutComponent,

        children: [

            //  { path: '', component: OverviewComponent },
            // { path: 'details', component: DetailsComponent },

            {
                path: 'settings', component: SettingsComponent
            },

            {
                path: 'worksspace', component: WorksspaceComponent
            },

            {
                path: 'addnewuser', component: AddnewuserComponent
            },
            {
                path: '', component: OverviewComponent
            },
            {
                path: 'details', component: DetailsComponent
            },
            {
                path: 'profile', component: ProfileComponent, canActivate: [authGuard]
            },
            {
                path: 'project', component: ProjectComponent, canActivate: [authGuard]
            },
            {
                path: 'help-s', component: HelpSComponent, canActivate: [authGuard]
            },
            {
                path: 'add-form', component: AddFormComponent
            },
            {
                path: 'project-details', component: ProjectDetailsComponent
            },
            {
                path: 'documents', component: DocumentsComponent
            },
            {
                path: 'support', component: SupportComponent
            },
            {
                path: 'tutorial', component: TutorialComponent
            },
            {
                path: 'cardguide', component: CardguideComponent
            },


        ]
    }
];

