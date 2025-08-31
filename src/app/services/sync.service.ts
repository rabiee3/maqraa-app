import { Injectable } from '@angular/core';
import { LocalDbService } from './local-db.service';
import { NetworkService } from './network.service';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class SyncService {
  constructor(
    private localDb: LocalDbService,
    private network: NetworkService,
    private firestore: Firestore
  ) {
    this.network.getOnlineStatus().subscribe(isOnline => {
      if (isOnline) {
        this.syncToFirebase();
      }
    });
  }

  async syncToFirebase() {
    const queue = this.localDb.getSyncQueue();
    if (queue.length === 0) return;

    // Sync attendance records to Firestore
    const attendanceCollection = collection(this.firestore, 'attendance');
    for (const record of queue) {
      await addDoc(attendanceCollection, record);
    }

    // After successful sync:
    this.localDb.clearSyncQueue();
  }
}
