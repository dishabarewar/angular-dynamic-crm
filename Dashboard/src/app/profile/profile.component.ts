import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  Inject,
  OnInit,
  PLATFORM_ID
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';

interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  address: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, MatSlideToggleModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {

  isEditing = false;
  showMessage = false;
  preferenceMessage = false;

  preferences = {
    darkMode: false,
    notifications: true,
    emailAlerts: false,
    language: 'English'
  };

  translations = {
    English: {
      myProfile: 'My Profile',
      personalInfo: 'Personal Information',
      preferences: 'Preferences',
      language: 'Language',
      darkMode: 'Dark Mode',
      notification: 'Notification',
      save: 'Save Preferences'
    },

    Hindi: {
      myProfile: 'मेरी प्रोफ़ाइल',
      personalInfo: 'व्यक्तिगत जानकारी',
      preferences: 'प्राथमिकताएँ',
      language: 'भाषा',
      darkMode: 'डार्क मोड',
      notification: 'सूचना',
      save: 'प्राथमिकताएँ सहेजें'
    },

    Marathi: {
      myProfile: 'माझी प्रोफाइल',
      personalInfo: 'वैयक्तिक माहिती',
      preferences: 'प्राधान्ये',
      language: 'भाषा',
      darkMode: 'डार्क मोड',
      notification: 'सूचना',
      save: 'प्राधान्ये जतन करा'
    }
  };

  get t() {
    const lang = this.preferences.language as
      keyof typeof this.translations;

    return this.translations[lang]
      || this.translations.English;
  }

  profile: UserProfile = {
    fullName: '',
    email: '',
    phone: '',
    department: '',
    role: '',
    address: ''
  };

  backupProfile: UserProfile = {
    ...this.profile
  };

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {

    this.loadProfile();

    this.loadPreferences();

  }

  loadPreferences() {

    if (isPlatformBrowser(this.platformId)) {

      const savedPreferences =
        localStorage.getItem('userPreferences');

      if (savedPreferences) {

        this.preferences =
          JSON.parse(savedPreferences);

      }

      this.applyTheme();

    }

  }
  applyTheme(isDark: boolean = this.preferences.darkMode) {

    this.preferences.darkMode = isDark;

    console.log('Dark Mode:', isDark);

    if (isPlatformBrowser(this.platformId)) {

      document.body.classList.toggle(
        'dark-theme',
        isDark
      );

    }

  }

  changeLanguage(language: string) {

    this.preferences.language = language;

    console.log('Selected Language:', language);

  }

  savePreferences() {

    if (isPlatformBrowser(this.platformId)) {

      localStorage.setItem(
        'userPreferences',
        JSON.stringify(this.preferences)
      );

      this.preferenceMessage = true;

      setTimeout(() => {

        this.preferenceMessage = false;

      }, 3000);

    }

  }


  resetPreferences() {

    this.preferences = {
      darkMode: false,
      notifications: true,
      emailAlerts: false,
      language: 'English'
    };

    this.applyTheme();

    this.savePreferences();

  }

  loadProfile() {
    if (isPlatformBrowser(this.platformId)) {

      const savedProfile =
        localStorage.getItem('userProfile');

      if (savedProfile) {
        this.profile = JSON.parse(savedProfile);
      }
    }
  }

  editProfile() {

    this.backupProfile = {
      ...this.profile
    };

    this.isEditing = true;
  }

  saveProfile(form: NgForm) {

    if (form.invalid) {
      alert('Please fill all required fields');
      return;
    }

    if (isPlatformBrowser(this.platformId)) {

      localStorage.setItem(
        'userProfile',
        JSON.stringify(this.profile)
      );

      this.isEditing = false;
      this.showMessage = true;

      setTimeout(() => {
        this.showMessage = false;
      }, 3000);
    }
  }

  cancelEdit() {

    this.profile = {
      ...this.backupProfile
    };

    this.isEditing = false;
  }
}
