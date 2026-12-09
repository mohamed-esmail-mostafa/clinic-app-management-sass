import React from 'react'
import { Card, CardContent } from '@/components/ui/card';
import useImport from '@/hooks/use-import';
import { Badge } from '@/components/ui/badge';
import { Users, CalendarCheck, Activity, Pill} from 'lucide-react';


interface Stats {
  total_patients: number;
        new_patients_this_month: number;
        todays_bookings: number;
        todays_confirmed_bookings: number;
        total_bookings: number;
        total_visits: number;
        visits_this_month: number;
        active_medications: number;
}
export default function ClinicStats({stats}:{stats:Stats}) {
  const {t}=useImport()
  return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 w-full min-w-0">
                    {/* Total Patients */}
                    <Card className="border-gray-200 dark:border-gray-800 shadow-xs hover:border-primary/40 transition-colors py-0 gap-0 overflow-hidden min-w-0 w-full">
                        <CardContent className="p-3 sm:p-4.5 md:p-5 flex items-start sm:items-center justify-between gap-1.5 sm:gap-2 min-w-0">
                            <div className="space-y-0.5 sm:space-y-1 min-w-0 flex-1">
                                <p className="text-[10px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 truncate">
                                    {t('overview.total_patients', 'Total Patients')}
                                </p>
                                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                                    {stats.total_patients}
                                </p>
                                <div className="flex items-center gap-1 pt-0.5">
                                    <Badge
                                        variant="secondary"
                                        className="text-[9px] sm:text-[10px] font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-0 px-1 sm:px-1.5 py-0 max-w-full truncate"
                                    >
                                        +{stats.new_patients_this_month} {t('overview.new_patients_this_month', 'this month')}
                                    </Badge>
                                </div>
                            </div>
                            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl md:rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                <Users className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Today's Bookings */}
                    <Card className="border-gray-200 dark:border-gray-800 shadow-xs hover:border-blue-400/40 transition-colors py-0 gap-0 overflow-hidden min-w-0 w-full">
                        <CardContent className="p-3 sm:p-4.5 md:p-5 flex items-start sm:items-center justify-between gap-1.5 sm:gap-2 min-w-0">
                            <div className="space-y-0.5 sm:space-y-1 min-w-0 flex-1">
                                <p className="text-[10px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 truncate">
                                    {t('overview.todays_bookings', "Today's Bookings")}
                                </p>
                                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400">
                                    {stats.todays_bookings}
                                </p>
                                <div className="flex items-center gap-1 pt-0.5">
                                    <Badge
                                        variant="secondary"
                                        className="text-[9px] sm:text-[10px] font-medium bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border-0 px-1 sm:px-1.5 py-0 max-w-full truncate"
                                    >
                                        {stats.todays_confirmed_bookings} {t('overview.todays_confirmed', 'confirmed today')}
                                    </Badge>
                                </div>
                            </div>
                            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl md:rounded-2xl bg-blue-100 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                                <CalendarCheck className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Total Visits */}
                    <Card className="border-gray-200 dark:border-gray-800 shadow-xs hover:border-emerald-400/40 transition-colors py-0 gap-0 overflow-hidden min-w-0 w-full">
                        <CardContent className="p-3 sm:p-4.5 md:p-5 flex items-start sm:items-center justify-between gap-1.5 sm:gap-2 min-w-0">
                            <div className="space-y-0.5 sm:space-y-1 min-w-0 flex-1">
                                <p className="text-[10px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 truncate">
                                    {t('overview.total_visits', 'Total Visits')}
                                </p>
                                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                                    {stats.total_visits}
                                </p>
                                <div className="flex items-center gap-1 pt-0.5">
                                    <Badge
                                        variant="secondary"
                                        className="text-[9px] sm:text-[10px] font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-0 px-1 sm:px-1.5 py-0 max-w-full truncate"
                                    >
                                        {stats.visits_this_month} {t('overview.visits_this_month', 'this month')}
                                    </Badge>
                                </div>
                            </div>
                            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl md:rounded-2xl bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                                <Activity className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Active Medications */}
                    <Card className="border-gray-200 dark:border-gray-800 shadow-xs hover:border-purple-400/40 transition-colors py-0 gap-0 overflow-hidden min-w-0 w-full">
                        <CardContent className="p-3 sm:p-4.5 md:p-5 flex items-start sm:items-center justify-between gap-1.5 sm:gap-2 min-w-0">
                            <div className="space-y-0.5 sm:space-y-1 min-w-0 flex-1">
                                <p className="text-[10px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 truncate">
                                    {t('overview.active_medications', 'Active Medications')}
                                </p>
                                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-purple-600 dark:text-purple-400">
                                    {stats.active_medications}
                                </p>
                                <div className="flex items-center gap-1 pt-0.5">
                                    <span className="text-[9px] sm:text-xs text-gray-400 truncate block">
                                        {t('medications.title', 'Pharmacy stock items')}
                                    </span>
                                </div>
                            </div>
                            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg sm:rounded-xl md:rounded-2xl bg-purple-100 dark:bg-purple-950/40 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                                <Pill className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                            </div>
                        </CardContent>
                    </Card>
                </div>
  )
}
