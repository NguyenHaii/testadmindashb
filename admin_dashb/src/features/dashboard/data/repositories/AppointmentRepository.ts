import { Appointment } from '../../domain/entities/Appointment';

declare global {
  interface Window {
    dataSdk: any;
    elementSdk: any;
  }
}

export class AppointmentRepository {
  private appointments: Appointment[] = [];

  constructor() {
    window.dataSdk?.init?.({
      onDataChanged: (data: Appointment[]) => {
        this.appointments = data;
        this.notifyListeners();
      },
    });
  }

  private listeners: (() => void)[] = [];

  onChange(callback: () => void) {
    this.listeners.push(callback);
  }

  private notifyListeners() {
    this.listeners.forEach(cb => cb());
  }

  getAll(): Appointment[] {
    return this.appointments;
  }

  async create(appointment: Omit<Appointment, 'id' | 'created_at'>) {
    return await window.dataSdk.create({
      ...appointment,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
    });
  }
}