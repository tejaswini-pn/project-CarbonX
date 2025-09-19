class OfflineStorageService {
  constructor() {
    this.dbName = 'CarbonXDB';
    this.version = 1;
    this.db = null;
  }

  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };
      
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        
        // Create object stores
        if (!db.objectStoreNames.contains('fieldData')) {
          const fieldDataStore = db.createObjectStore('fieldData', { keyPath: 'id', autoIncrement: true });
          fieldDataStore.createIndex('projectId', 'projectId', { unique: false });
          fieldDataStore.createIndex('timestamp', 'timestamp', { unique: false });
          fieldDataStore.createIndex('synced', 'synced', { unique: false });
        }
        
        if (!db.objectStoreNames.contains('photos')) {
          const photosStore = db.createObjectStore('photos', { keyPath: 'id', autoIncrement: true });
          photosStore.createIndex('fieldDataId', 'fieldDataId', { unique: false });
        }
      };
    });
  }

  async saveFieldData(fieldData) {
    const transaction = this.db.transaction(['fieldData'], 'readwrite');
    const store = transaction.objectStore('fieldData');
    
    const dataToSave = {
      ...fieldData,
      timestamp: new Date().toISOString(),
      synced: false
    };
    
    return store.add(dataToSave);
  }

  async getUnsyncedData() {
    const transaction = this.db.transaction(['fieldData'], 'readonly');
    const store = transaction.objectStore('fieldData');
    const index = store.index('synced');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(false);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async markAsSynced(id) {
    const transaction = this.db.transaction(['fieldData'], 'readwrite');
    const store = transaction.objectStore('fieldData');
    
    const request = store.get(id);
    request.onsuccess = () => {
      const data = request.result;
      data.synced = true;
      store.put(data);
    };
  }

  async syncToServer() {
    if (!navigator.onLine) {
      console.log('Offline - sync will happen when online');
      return;
    }

    const unsyncedData = await this.getUnsyncedData();
    
    for (const data of unsyncedData) {
      try {
        // Sync to backend API
        const response = await fetch('/api/field-data', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify(data)
        });

        if (response.ok) {
          await this.markAsSynced(data.id);
          console.log('Synced data:', data.id);
        }
      } catch (error) {
        console.error('Sync failed for:', data.id, error);
      }
    }
  }
}

export const offlineStorage = new OfflineStorageService();
