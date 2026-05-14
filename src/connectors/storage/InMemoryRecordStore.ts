export interface RecordStore<T> {
  get(id: string): Promise<T | null>;
  set(id: string, record: T): Promise<void>;
  list(): Promise<T[]>;
  delete(id: string): Promise<void>;
}

export class InMemoryRecordStore<T> implements RecordStore<T> {
  private store: Map<string, T> = new Map();

  public async get(id: string): Promise<T | null> {
    return this.store.get(id) || null;
  }

  public async set(id: string, record: T): Promise<void> {
    this.store.set(id, record);
  }

  public async list(): Promise<T[]> {
    return Array.from(this.store.values());
  }

  public async delete(id: string): Promise<void> {
    this.store.delete(id);
  }
}
