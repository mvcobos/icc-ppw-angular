import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  templateUrl: './profile-page.html',
})
export class ProfilePage {
  readonly firstName = signal('Veronica');
  readonly lastName = signal('Cobos');
  readonly age = signal(19);
  readonly skills = signal(['Angular', 'TypeScript', 'HTML']);

  readonly fullName = computed(() => `${this.firstName()} ${this.lastName()}`);

  readonly ageCategory = computed(() => {
    const value = this.age();
    if (value < 18) return 'minor';
    if (value < 30) return 'young';
    if (value < 60) return 'adult';
    return 'senior';
  });

  changeData() {
    this.firstName.set('Ana');
    this.lastName.set('González');
    this.age.set(22);
  }
}