import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FileText, Search, Download, Eye, Clock } from 'lucide-react';

export default function PatientRecords() {
    const records = [
        { id: 'P-1001', name: 'Ravi Kumar', age: 45, diagnosis: 'Acute Cardiac Arrest', lastVisit: '2024-01-20', status: 'Critical' },
        { id: 'P-1002', name: 'Sunita Sharma', age: 32, diagnosis: 'Migraine / Neurology', lastVisit: '2024-01-18', status: 'Stable' },
        { id: 'P-1003', name: 'Abdul Rahman', age: 58, diagnosis: 'Post-Op Knee Replacement', lastVisit: '2024-01-15', status: 'Stable' },
        { id: 'P-1004', name: 'John Doe', age: 28, diagnosis: 'Road Accident / Trauma', lastVisit: 'Today', status: 'Critical' },
    ];

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-fade-in">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Patient Records</h1>
                        <p className="text-muted-foreground">Digital health records and history</p>
                    </div>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by ID or Name..." className="pl-8" />
                    </div>
                </div>

                <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/50 text-muted-foreground font-medium">
                                <tr>
                                    <th className="p-4">Patient ID</th>
                                    <th className="p-4">Name / Age</th>
                                    <th className="p-4">Diagnosis</th>
                                    <th className="p-4">Last Visit</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {records.map((record) => (
                                    <tr key={record.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="p-4 font-medium font-mono text-primary">{record.id}</td>
                                        <td className="p-4">
                                            <div className="font-medium">{record.name}</div>
                                            <div className="text-xs text-muted-foreground">{record.age} Yrs</div>
                                        </td>
                                        <td className="p-4">{record.diagnosis}</td>
                                        <td className="p-4 text-muted-foreground flex items-center gap-2">
                                            <Clock className="w-3 h-3" /> {record.lastVisit}
                                        </td>
                                        <td className="p-4">
                                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${record.status === 'Critical'
                                                    ? 'bg-red-100 text-red-700 border-red-200'
                                                    : 'bg-green-100 text-green-700 border-green-200'
                                                }`}>
                                                {record.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right space-x-2">
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-600 hover:text-slate-700 hover:bg-slate-50">
                                                <Download className="w-4 h-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
