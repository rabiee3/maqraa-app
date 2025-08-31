import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NetworkService {
  private online$ = new BehaviorSubject<boolean>(navigator.onLine);

  constructor(private ngZone: NgZone) {
    window.addEventListener('online', () => {
      this.ngZone.run(() => this.online$.next(true));
    });
    window.addEventListener('offline', () => {
      this.ngZone.run(() => this.online$.next(false));
    });
  }

  isOnline() {
    return this.online$.value;
  }

  getOnlineStatus() {
    return this.online$.asObservable();
  }
}
