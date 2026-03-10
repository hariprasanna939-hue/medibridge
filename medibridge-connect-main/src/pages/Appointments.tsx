import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, User, Plus } from 'lucide-react';

export default function Appointments() {
    const [appointments, setAppointments] = useState([
        { id: 1, patient: 'Ravi Kumar', doctor: 'Dr. Arun Kumar', dept: 'Emergency', date: '2024-02-02', time: '10:00 AM', status: 'Confirmed' },
        { id: 2, patient: 'Anita Singh', doctor: 'Dr. Priya Singh', dept: 'Cardiology', date: '2024-02-02', time: '11:30 AM', status: 'Pending' },
    ]);

    const [showForm, setShowForm] = useState(false);

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Pre-Register Appointment</h1>
                        <p className="text-muted-foreground">Manage and schedule patient visits</p>
                    </div>
                    <Button onClick={() => setShowForm(!showForm)} className="gap-2">
                        <Plus className="w-4 h-4" /> New Appointment
                    </Button>
                </div>

                {showForm && (
                    <div className="card-medical p-6 animate-in slide-in-from-top-4">
                        <h3 className="font-semibold mb-4">New Appointment Request</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Patient Name</Label>
                                <Input placeholder="Enter patient name" />
                            </div>
                            <div className="space-y-2">
                                <Label>Department</Label>
                                <Select>
                                    <SelectTrigger><SelectValue placeholder="Select Department" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="cardio">Cardiology</SelectItem>
                                        <SelectItem value="ortho">Orthopedics</SelectItem>
                                        <SelectItem value="general">General Medicine</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Date</Label>
                                <Input type="date" />
                            </div>
                            <div className="space-y-2">
                                <Label>Time slot</Label>
                                <Select>
                                    <SelectTrigger><SelectValue placeholder="Select Time" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="1000">10:00 AM</SelectItem>
                                        <SelectItem value="1100">11:00 AM</SelectItem>
                                        <SelectItem value="1200">12:00 PM</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="mt-4 flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                            <Button onClick={() => setShowForm(false)}>Confirm Booking</Button>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {appointments.map((apt) => (
                        <div key={apt.id} className="card-medical p-4 flex flex-col gap-3 border-l-4 border-l-primary hover:shadow-lg transition-shadow">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                        <User className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">{apt.patient}</h4>
                                        <p className="text-xs text-muted-foreground">{apt.dept}</p>
                                    </div>
                                </div>
                                <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${apt.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                    }`}>
                                    {apt.status}
                                </span>
                            </div>

                            <div className="space-y-1 pt-2 border-t mt-1">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <User className="w-3 h-3" />
                                    <span>{apt.doctor}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Calendar className="w-3 h-3" />
                                    <span>{apt.date}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Clock className="w-3 h-3" />
                                    <span>{apt.time}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
