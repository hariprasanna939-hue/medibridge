import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Progress } from '@/components/ui/progress';
import { Star, ThumbsUp, MessageSquare, AlertTriangle } from 'lucide-react';

export default function Feedback() {
    const reviews = [
        { id: 1, name: 'Anonymous Patient', rating: 5, comment: 'Excellent emergency service. The doctors were very quick to respond.', date: '2h ago', sentiment: 'positive' },
        { id: 2, name: 'Karthik S.', rating: 4, comment: 'Facilities are good but waiting time for pharmacy was long.', date: '5h ago', sentiment: 'neutral' },
        { id: 3, name: 'Priya M.', rating: 2, comment: 'Staff at reception was rude. Needs improvement.', date: '1d ago', sentiment: 'negative' },
    ];

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-fade-in">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Patient Feedback</h1>
                    <p className="text-muted-foreground">Reviews and satisfaction metrics</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="card-medical p-6 flex items-center justify-between bg-primary/5 border-primary/20">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Overall Satisfaction</p>
                            <h3 className="text-4xl font-bold text-primary mt-2">4.2<span className="text-lg text-muted-foreground">/5</span></h3>
                        </div>
                        <div className="p-4 bg-white rounded-full shadow-sm">
                            <ThumbsUp className="w-8 h-8 text-primary" />
                        </div>
                    </div>

                    <div className="card-medical p-6">
                        <h4 className="font-semibold mb-4">Rating Distribution</h4>
                        <div className="space-y-2">
                            {[5, 4, 3, 2, 1].map((apiScore) => (
                                <div key={apiScore} className="flex items-center gap-3 text-sm">
                                    <span className="w-3">{apiScore}</span>
                                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                    <Progress value={apiScore * 15} className="h-2" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card-medical p-6 flex flex-col justify-center">
                        <div className="flex items-center gap-2 text-amber-600 mb-2">
                            <AlertTriangle className="w-5 h-5" />
                            <span className="font-semibold">Attention Needed</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            3 recent reports complain about <strong>Pharmacy Waiting Time</strong>. Consider opening an extra counter.
                        </p>
                    </div>
                </div>

                {/* Reviews */}
                <div className="space-y-4">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                        <MessageSquare className="w-5 h-5" /> Recent Reviews
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                        {reviews.map((review) => (
                            <div key={review.id} className="card-medical p-4">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold">{review.name}</span>
                                        <span className="text-xs text-muted-foreground">• {review.date}</span>
                                    </div>
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-4 h-4 ${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-sm text-foreground/80 leading-relaxed">"{review.comment}"</p>
                                <div className={`mt-3 inline-flex px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ${review.sentiment === 'positive' ? 'bg-green-100 text-green-700' :
                                        review.sentiment === 'negative' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                                    }`}>
                                    {review.sentiment}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
