import { useState, useEffect } from 'react';
import { Appointment } from '../domain/entities/Appointment';
import { AppointmentRepository } from '../data/repositories/AppointmentRepository';

const repo = new AppointmentRepository();

export const useAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const update = () => {
      setAppointments(repo.getAll());
      setLoading(false);
    };

    repo.onChange(update);
    update();

    return () => {};
  }, []);

  const createAppointment = async (data: any) => {
    const result = await repo.create(data);
    return result;
  };

  return { 
  appointments: appointments ?? [],
  loading, 
  createAppointment,
  refetch: () => setAppointments(repo.getAll())
};
};